import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import ExpenseForm from './components/ExpenseForm';
import CategoryGrid from './components/CategoryGrid';
import CurrencyConverter from './components/CurrencyConverter';

import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const AddEditExpense = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isEditing, setIsEditing] = useState(false);
  const [expenseData, setExpenseData] = useState(null);
  const [showCategoryGrid, setShowCategoryGrid] = useState(false);
  const [previewAmount, setPreviewAmount] = useState('');
  const [previewCurrency, setPreviewCurrency] = useState('USD');

  // Mock expense data for editing
  const mockExpenseData = {
    id: 1,
    title: "Lunch at Italian Restaurant",
    amount: 45.50,
    currency: "EUR",
    category: "food",
    date: "2025-01-05",
    notes: "Business lunch with client",
    receipt: null,
    createdAt: "2025-01-05T12:30:00Z"
  };

  useEffect(() => {
    // Check if we're in edit mode (you can pass data via location state)
    if (location.state?.expense) {
      setIsEditing(true);
      setExpenseData(location.state?.expense);
    } else if (location.pathname?.includes('edit')) {
      // Mock edit mode for demonstration
      setIsEditing(true);
      setExpenseData(mockExpenseData);
    }
  }, [location]);

  const handleFormSubmit = (formData) => {
    console.log('Expense saved:', formData);
    
    // Show success message (in a real app, this would be a toast notification)
    alert(isEditing ? 'Expense updated successfully!' : 'Expense added successfully!');
    
    // Navigate back to expense list
    navigate('/expense-list');
  };

  const handleCancel = () => {
    navigate('/expense-list');
  };

  const handleCategorySelect = (categoryId) => {
    setShowCategoryGrid(false);
    // This would update the form data in a real implementation
    console.log('Category selected:', categoryId);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb />
          
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-foreground">
                  {isEditing ? 'Edit Expense' : 'Add New Expense'}
                </h1>
                <p className="text-muted-foreground mt-1">
                  {isEditing 
                    ? 'Update your expense details below' :'Track your spending with multi-currency support'
                  }
                </p>
              </div>
              
              {/* Quick Actions */}
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowCategoryGrid(!showCategoryGrid)}
                >
                  <Icon name="Grid3X3" size={16} className="mr-2" />
                  Categories
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg p-6">
                <ExpenseForm
                  initialData={expenseData}
                  onSubmit={handleFormSubmit}
                  onCancel={handleCancel}
                  isEditing={isEditing}
                />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Category Grid */}
              {showCategoryGrid && (
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-lg font-medium text-foreground mb-4">
                    Quick Category Selection
                  </h3>
                  <CategoryGrid
                    selectedCategory={expenseData?.category}
                    onCategorySelect={handleCategorySelect}
                  />
                </div>
              )}

              {/* Currency Converter Preview */}
              {previewAmount && (
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-lg font-medium text-foreground mb-4">
                    Currency Preview
                  </h3>
                  <CurrencyConverter
                    amount={previewAmount}
                    fromCurrency={previewCurrency}
                    toCurrency="USD"
                  />
                </div>
              )}

              {/* Quick Tips */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-medium text-foreground mb-4">
                  <Icon name="Lightbulb" size={20} className="inline mr-2" />
                  Quick Tips
                </h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-start space-x-2">
                    <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                    <p>Use descriptive titles for easy searching later</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                    <p>Upload receipts for better expense tracking</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                    <p>Categories help with budget analysis</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                    <p>Exchange rates update in real-time</p>
                  </div>
                </div>
              </div>

              {/* Recent Expenses */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-medium text-foreground mb-4">
                  Recent Expenses
                </h3>
                <div className="space-y-3">
                  {[
                    { title: "Coffee Shop", amount: "$4.50", category: "food" },
                    { title: "Uber Ride", amount: "$12.30", category: "transport" },
                    { title: "Netflix", amount: "$15.99", category: "entertainment" }
                  ]?.map((expense, index) => (
                    <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
                      <div>
                        <p className="text-sm font-medium text-foreground">{expense?.title}</p>
                        <p className="text-xs text-muted-foreground capitalize">{expense?.category}</p>
                      </div>
                      <span className="text-sm font-medium text-foreground">{expense?.amount}</span>
                    </div>
                  ))}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/expense-list')}
                  className="w-full mt-3"
                >
                  View All Expenses
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AddEditExpense;