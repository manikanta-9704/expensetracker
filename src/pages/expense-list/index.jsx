import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';

import Button from '../../components/ui/Button';

// Import components
import ExpenseCard from './components/ExpenseCard';
import ExpenseTable from './components/ExpenseTable';
import FilterPanel from './components/FilterPanel';
import BulkActions from './components/BulkActions';
import SearchBar from './components/SearchBar';
import ViewToggle from './components/ViewToggle';
import SortDropdown from './components/SortDropdown';
import EmptyState from './components/EmptyState';
import DeleteConfirmDialog from './components/DeleteConfirmDialog';

const ExpenseList = () => {
  const navigate = useNavigate();
  
  // Mock data
  const mockExpenses = [
    {
      id: 1,
      description: "Lunch at Italian Restaurant",
      amount: 45.50,
      currency: "USD",
      category: "Food & Dining",
      date: "2025-01-06",
      notes: "Business lunch with client - Project discussion"
    },
    {
      id: 2,
      description: "Uber ride to airport",
      amount: 28.75,
      currency: "USD",
      category: "Transportation",
      date: "2025-01-05",
      notes: "Trip to JFK Airport for business travel"
    },
    {
      id: 3,
      description: "Office supplies - Notebooks",
      amount: 15.99,
      currency: "USD",
      category: "Business",
      date: "2025-01-05",
      notes: "Moleskine notebooks for meeting notes"
    },
    {
      id: 4,
      description: "Coffee and pastry",
      amount: 8.50,
      currency: "USD",
      category: "Food & Dining",
      date: "2025-01-04",
      notes: "Morning coffee at local café"
    },
    {
      id: 5,
      description: "Movie tickets",
      amount: 24.00,
      currency: "USD",
      category: "Entertainment",
      date: "2025-01-03",
      notes: "Weekend movie with family"
    },
    {
      id: 6,
      description: "Grocery shopping",
      amount: 89.32,
      currency: "USD",
      category: "Shopping",
      date: "2025-01-02",
      notes: "Weekly grocery shopping at Whole Foods"
    },
    {
      id: 7,
      description: "Gas station fill-up",
      amount: 52.40,
      currency: "USD",
      category: "Transportation",
      date: "2025-01-01",
      notes: "Full tank for road trip"
    },
    {
      id: 8,
      description: "Electricity bill",
      amount: 125.67,
      currency: "USD",
      category: "Bills & Utilities",
      date: "2024-12-31",
      notes: "Monthly electricity bill payment"
    },
    {
      id: 9,
      description: "Doctor consultation",
      amount: 150.00,
      currency: "USD",
      category: "Healthcare",
      date: "2024-12-30",
      notes: "Annual health checkup"
    },
    {
      id: 10,
      description: "Flight to London",
      amount: 650.00,
      currency: "USD",
      category: "Travel",
      date: "2024-12-28",
      notes: "Business trip to London office"
    }
  ];

  const mockExchangeRates = {
    USD: 1,
    EUR: 0.85,
    GBP: 0.73,
    JPY: 110.50,
    CAD: 1.25,
    AUD: 1.35
  };

  const categories = [...new Set(mockExpenses.map(expense => expense.category))];
  const currencies = [...new Set(mockExpenses.map(expense => expense.currency))];

  // State
  const [expenses, setExpenses] = useState(mockExpenses);
  const [selectedExpenses, setSelectedExpenses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentView, setCurrentView] = useState('card');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState({ isOpen: false, expenseId: null, isBulk: false });
  const [baseCurrency] = useState('USD');
  
  const [filters, setFilters] = useState({
    dateRange: 'all',
    category: 'all',
    currency: 'all',
    minAmount: '',
    maxAmount: '',
    startDate: '',
    endDate: ''
  });

  const [sortConfig, setSortConfig] = useState({
    key: 'date',
    direction: 'desc'
  });

  // Filter and search logic
  const filteredExpenses = useMemo(() => {
    let filtered = expenses?.filter(expense => {
      // Search filter
      if (searchTerm) {
        const searchLower = searchTerm?.toLowerCase();
        if (!expense?.description?.toLowerCase()?.includes(searchLower) &&
            !expense?.notes?.toLowerCase()?.includes(searchLower)) {
          return false;
        }
      }

      // Category filter
      if (filters?.category !== 'all' && expense?.category !== filters?.category) {
        return false;
      }

      // Currency filter
      if (filters?.currency !== 'all' && expense?.currency !== filters?.currency) {
        return false;
      }

      // Amount filter
      if (filters?.minAmount && expense?.amount < parseFloat(filters?.minAmount)) {
        return false;
      }
      if (filters?.maxAmount && expense?.amount > parseFloat(filters?.maxAmount)) {
        return false;
      }

      // Date filter
      const expenseDate = new Date(expense.date);
      const today = new Date();
      const yesterday = new Date(today);
      yesterday?.setDate(yesterday?.getDate() - 1);

      switch (filters?.dateRange) {
        case 'today':
          return expenseDate?.toDateString() === today?.toDateString();
        case 'yesterday':
          return expenseDate?.toDateString() === yesterday?.toDateString();
        case 'thisWeek':
          const weekStart = new Date(today);
          weekStart?.setDate(today?.getDate() - today?.getDay());
          return expenseDate >= weekStart;
        case 'thisMonth':
          return expenseDate?.getMonth() === today?.getMonth() && 
                 expenseDate?.getFullYear() === today?.getFullYear();
        case 'custom':
          if (filters?.startDate && expenseDate < new Date(filters.startDate)) return false;
          if (filters?.endDate && expenseDate > new Date(filters.endDate)) return false;
          break;
        default:
          break;
      }

      return true;
    });

    // Sort
    filtered?.sort((a, b) => {
      let aValue = a?.[sortConfig?.key];
      let bValue = b?.[sortConfig?.key];

      if (sortConfig?.key === 'date') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      } else if (sortConfig?.key === 'amount') {
        aValue = parseFloat(aValue);
        bValue = parseFloat(bValue);
      } else if (typeof aValue === 'string') {
        aValue = aValue?.toLowerCase();
        bValue = bValue?.toLowerCase();
      }

      if (aValue < bValue) return sortConfig?.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig?.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [expenses, searchTerm, filters, sortConfig]);

  // Handlers
  const handleExpenseSelect = (expenseId) => {
    setSelectedExpenses(prev => 
      prev?.includes(expenseId)
        ? prev?.filter(id => id !== expenseId)
        : [...prev, expenseId]
    );
  };

  const handleSelectAll = () => {
    if (selectedExpenses?.length === filteredExpenses?.length) {
      setSelectedExpenses([]);
    } else {
      setSelectedExpenses(filteredExpenses?.map(expense => expense?.id));
    }
  };

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev?.key === key && prev?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleEdit = (expense) => {
    navigate('/add-edit-expense', { state: { expense } });
  };

  const handleDelete = (expenseId) => {
    setDeleteDialog({ isOpen: true, expenseId, isBulk: false });
  };

  const handleBulkDelete = () => {
    setDeleteDialog({ isOpen: true, expenseId: null, isBulk: true });
  };

  const confirmDelete = () => {
    if (deleteDialog?.isBulk) {
      setExpenses(prev => prev?.filter(expense => !selectedExpenses?.includes(expense?.id)));
      setSelectedExpenses([]);
    } else {
      setExpenses(prev => prev?.filter(expense => expense?.id !== deleteDialog?.expenseId));
    }
    setDeleteDialog({ isOpen: false, expenseId: null, isBulk: false });
  };

  const handleBulkExport = () => {
    const selectedExpenseData = expenses?.filter(expense => selectedExpenses?.includes(expense?.id));
    const csvContent = [
      ['Date', 'Description', 'Category', 'Amount', 'Currency', 'Notes'],
      ...selectedExpenseData?.map(expense => [
        expense?.date,
        expense?.description,
        expense?.category,
        expense?.amount,
        expense?.currency,
        expense?.notes || ''
      ])
    ]?.map(row => row?.join(','))?.join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expenses-${new Date()?.toISOString()?.split('T')?.[0]}.csv`;
    a?.click();
    window.URL?.revokeObjectURL(url);
  };

  const handleBulkCategoryChange = (newCategory) => {
    setExpenses(prev => prev?.map(expense => 
      selectedExpenses?.includes(expense?.id)
        ? { ...expense, category: newCategory }
        : expense
    ));
    setSelectedExpenses([]);
  };

  const resetFilters = () => {
    setFilters({
      dateRange: 'all',
      category: 'all',
      currency: 'all',
      minAmount: '',
      maxAmount: '',
      startDate: '',
      endDate: ''
    });
    setSearchTerm('');
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters?.dateRange !== 'all') count++;
    if (filters?.category !== 'all') count++;
    if (filters?.currency !== 'all') count++;
    if (filters?.minAmount || filters?.maxAmount) count++;
    return count;
  };

  const hasActiveFilters = getActiveFiltersCount() > 0 || searchTerm;

  // Responsive view handling
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setCurrentView('table');
      } else {
        setCurrentView('card');
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb />
          
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Expenses</h1>
              <p className="text-muted-foreground mt-1">
                Track and manage your expenses across multiple currencies
              </p>
            </div>
            <Link to="/add-edit-expense">
              <Button
                variant="default"
                iconName="Plus"
                iconSize={20}
                className="mt-4 sm:mt-0"
              >
                Add Expense
              </Button>
            </Link>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Filter Panel - Desktop Sidebar */}
            <div className="hidden lg:block lg:w-80 flex-shrink-0">
              <FilterPanel
                isOpen={true}
                onClose={() => {}}
                filters={filters}
                onFilterChange={setFilters}
                onResetFilters={resetFilters}
                categories={categories}
                currencies={currencies}
              />
            </div>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              {/* Search and Controls */}
              <SearchBar
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                onToggleFilter={() => setIsFilterOpen(!isFilterOpen)}
                isFilterOpen={isFilterOpen}
                activeFiltersCount={getActiveFiltersCount()}
              />

              {/* Bulk Actions */}
              <BulkActions
                selectedCount={selectedExpenses?.length}
                onBulkDelete={handleBulkDelete}
                onBulkExport={handleBulkExport}
                onBulkCategoryChange={handleBulkCategoryChange}
                onClearSelection={() => setSelectedExpenses([])}
                categories={categories}
              />

              {/* View Controls */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <ViewToggle
                    currentView={currentView}
                    onViewChange={setCurrentView}
                  />
                  <div className="text-sm text-muted-foreground">
                    {filteredExpenses?.length} expense{filteredExpenses?.length !== 1 ? 's' : ''}
                  </div>
                </div>
                <SortDropdown
                  sortConfig={sortConfig}
                  onSort={handleSort}
                />
              </div>

              {/* Expense List */}
              {filteredExpenses?.length === 0 ? (
                <EmptyState
                  hasFilters={hasActiveFilters}
                  onResetFilters={resetFilters}
                />
              ) : currentView === 'card' ? (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredExpenses?.map(expense => (
                    <ExpenseCard
                      key={expense?.id}
                      expense={expense}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                      onSelect={handleExpenseSelect}
                      isSelected={selectedExpenses?.includes(expense?.id)}
                      baseCurrency={baseCurrency}
                      exchangeRates={mockExchangeRates}
                    />
                  ))}
                </div>
              ) : (
                <ExpenseTable
                  expenses={filteredExpenses}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onSelect={handleExpenseSelect}
                  selectedExpenses={selectedExpenses}
                  onSelectAll={handleSelectAll}
                  baseCurrency={baseCurrency}
                  exchangeRates={mockExchangeRates}
                  sortConfig={sortConfig}
                  onSort={handleSort}
                />
              )}
            </div>
          </div>
        </div>
      </main>
      {/* Mobile Filter Panel */}
      <FilterPanel
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        filters={filters}
        onFilterChange={setFilters}
        onResetFilters={resetFilters}
        categories={categories}
        currencies={currencies}
      />
      {/* Delete Confirmation Dialog */}
      <DeleteConfirmDialog
        isOpen={deleteDialog?.isOpen}
        onClose={() => setDeleteDialog({ isOpen: false, expenseId: null, isBulk: false })}
        onConfirm={confirmDelete}
        expenseCount={selectedExpenses?.length}
        isBulk={deleteDialog?.isBulk}
      />
      {/* Floating Add Button - Mobile */}
      <Link to="/add-edit-expense">
        <Button
          variant="default"
          size="icon"
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg lg:hidden z-30"
          iconName="Plus"
          iconSize={24}
        />
      </Link>
    </div>
  );
};

export default ExpenseList;