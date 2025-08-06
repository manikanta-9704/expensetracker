import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import Button from '../../components/ui/Button';
import SummaryCard from './components/SummaryCard';
import RecentExpenseCard from './components/RecentExpenseCard';
import SpendingChart from './components/SpendingChart';
import CategoryChart from './components/CategoryChart';
import QuickFilters from './components/QuickFilters';
import BudgetProgress from './components/BudgetProgress';
import { useCurrency } from '../../contexts/CurrencyContext';

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [activeFilters, setActiveFilters] = useState(['month']);
  const { selectedCurrency, getCurrencySymbol } = useCurrency();

  // Enhanced mock data with USD base amounts
  const summaryData = {
    totalExpenses: 2850.50,  // USD base
    expenseCount: 23,
    avgDaily: 95.02,         // USD base
    monthlyBudget: 3000.00   // USD base
  };

  // Enhanced recent expenses with mixed currencies
  const recentExpenses = [
    {
      id: 1,
      title: "Grocery Shopping",
      amount: 85.50,
      currency: "USD",
      category: "Food & Dining",
      date: "2025-01-05",
      description: "Weekly groceries from supermarket"
    },
    {
      id: 2,
      title: "Uber Ride",
      amount: 24.75,
      currency: "USD",
      category: "Transportation",
      date: "2025-01-04",
      description: "Ride to office"
    },
    {
      id: 3,
      title: "Coffee & Breakfast",
      amount: 12.80,
      currency: "USD",
      category: "Food & Dining",
      date: "2025-01-04",
      description: "Morning coffee at café"
    },
    {
      id: 4,
      title: "Netflix Subscription",
      amount: 15.99,
      currency: "USD",
      category: "Entertainment",
      date: "2025-01-03",
      description: "Monthly streaming subscription"
    },
    {
      id: 5,
      title: "Petrol",
      amount: 45.20,
      currency: "USD",
      category: "Transportation",
      date: "2025-01-02",
      description: "Fuel for car"
    }
  ];

  // Enhanced monthly spending data in USD
  const monthlySpendingData = [
    { month: 'Jul', amount: 2150.00 },
    { month: 'Aug', amount: 2890.50 },
    { month: 'Sep', amount: 2460.75 },
    { month: 'Oct', amount: 3125.25 },
    { month: 'Nov', amount: 2678.90 },
    { month: 'Dec', amount: 3250.60 },
    { month: 'Jan', amount: 2850.50 }
  ];

  // Enhanced category data in USD
  const categoryData = [
    { name: 'Food & Dining', value: 857.30, percentage: 30.1 },
    { name: 'Transportation', value: 544.80, percentage: 19.1 },
    { name: 'Shopping', value: 425.60, percentage: 14.9 },
    { name: 'Entertainment', value: 313.45, percentage: 11.0 },
    { name: 'Bills & Utilities', value: 290.70, percentage: 10.2 },
    { name: 'Healthcare', value: 235.50, percentage: 8.2 },
    { name: 'Other', value: 188.15, percentage: 6.6 }
  ];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleFilterChange = (filterKey) => {
    if (filterKey === 'clear') {
      setActiveFilters([]);
    } else {
      setActiveFilters(prev => 
        prev?.includes(filterKey) 
          ? prev?.filter(f => f !== filterKey)
          : [...prev, filterKey]
      );
    }
  };

  const handleEditExpense = (expenseId) => {
    navigate(`/add-edit-expense?id=${expenseId}`);
  };

  const handleDeleteExpense = (expenseId) => {
    // Mock delete functionality
    console.log('Deleting expense:', expenseId);
    // In real app, this would update state and call API
  };

  const handleAddExpense = () => {
    navigate('/add-edit-expense');
  };

  const handleViewAllExpenses = () => {
    navigate('/expense-list');
  };

  const handleViewAnalytics = () => {
    navigate('/analytics');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="animate-pulse space-y-6">
              <div className="h-8 bg-muted rounded w-1/4"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(4)]?.map((_, i) => (
                  <div key={i} className="h-32 bg-muted rounded-lg"></div>
                ))}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="h-64 bg-muted rounded-lg"></div>
                <div className="h-64 bg-muted rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const getCurrencyEmoji = () => {
    switch (selectedCurrency) {
      case 'INR': return '🇮🇳';
      case 'EUR': return '🇪🇺';
      case 'GBP': return '🇬🇧';
      case 'JPY': return '🇯🇵';
      case 'CAD': return '🇨🇦';
      case 'AUD': return '🇦🇺';
      default: return '🇺🇸';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb />
          
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground mt-1">
                Welcome back! Here's your expense overview for January 2025. {getCurrencyEmoji()}
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <Button
                variant="default"
                iconName="Plus"
                iconPosition="left"
                onClick={handleAddExpense}
                className="w-full sm:w-auto"
              >
                Add Expense
              </Button>
            </div>
          </div>

          {/* Enhanced Summary Cards with currency conversion */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <SummaryCard
              title="Total Expenses"
              value={summaryData?.totalExpenses}
              currency="USD"
              change="+12.5%"
              changeType="increase"
              icon="DollarSign"
              color="primary"
            />
            <SummaryCard
              title="Transactions"
              value={summaryData?.expenseCount}
              change="+3"
              changeType="increase"
              icon="Receipt"
              color="success"
            />
            <SummaryCard
              title="Daily Average"
              value={summaryData?.avgDaily}
              currency="USD"
              change="-5.2%"
              changeType="decrease"
              icon="TrendingUp"
              color="warning"
            />
            <SummaryCard
              title="Budget Used"
              value={`${((summaryData?.totalExpenses / summaryData?.monthlyBudget) * 100)?.toFixed(1)}%`}
              change="95.2%"
              changeType="increase"
              icon="Target"
              color="error"
            />
          </div>

          {/* Budget Progress */}
          <div className="mb-8">
            <BudgetProgress
              budget={summaryData?.monthlyBudget}
              spent={summaryData?.totalExpenses}
              currency="USD"
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Recent Expenses */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-foreground">Recent Expenses</h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleViewAllExpenses}
                    iconName="ArrowRight"
                    iconPosition="right"
                  >
                    View All
                  </Button>
                </div>
                
                <div className="space-y-4 group">
                  {recentExpenses?.map((expense) => (
                    <RecentExpenseCard
                      key={expense?.id}
                      expense={expense}
                      onEdit={handleEditExpense}
                      onDelete={handleDeleteExpense}
                      baseCurrency="USD"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Filters */}
            <div>
              <QuickFilters
                activeFilters={activeFilters}
                onFilterChange={handleFilterChange}
              />
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <SpendingChart data={monthlySpendingData} baseCurrency="USD" />
            <CategoryChart data={categoryData} baseCurrency="USD" />
          </div>

          {/* Quick Actions */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button
                variant="outline"
                onClick={handleAddExpense}
                iconName="Plus"
                iconPosition="left"
                fullWidth
              >
                Add Expense
              </Button>
              <Button
                variant="outline"
                onClick={handleViewAllExpenses}
                iconName="List"
                iconPosition="left"
                fullWidth
              >
                View Expenses
              </Button>
              <Button
                variant="outline"
                onClick={handleViewAnalytics}
                iconName="BarChart3"
                iconPosition="left"
                fullWidth
              >
                Analytics
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/settings')}
                iconName="Settings"
                iconPosition="left"
                fullWidth
              >
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Floating Action Button (Mobile) */}
      <div className="fixed bottom-6 right-6 sm:hidden">
        <Button
          variant="default"
          size="lg"
          onClick={handleAddExpense}
          iconName="Plus"
          className="rounded-full w-14 h-14 shadow-lg"
        />
      </div>
    </div>
  );
};

export default Dashboard;