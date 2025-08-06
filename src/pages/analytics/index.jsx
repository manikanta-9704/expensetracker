import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import MetricsCard from './components/MetricsCard';
import DateRangePicker from './components/DateRangePicker';
import SpendingTrendsChart from './components/SpendingTrendsChart';
import CategoryDistributionChart from './components/CategoryDistributionChart';
import CurrencyBreakdownChart from './components/CurrencyBreakdownChart';
import FilterPanel from './components/FilterPanel';
import ExportPanel from './components/ExportPanel';
import EmptyState from './components/EmptyState';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const Analytics = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDateRange, setSelectedDateRange] = useState({
    preset: 'last30days',
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    endDate: new Date()
  });
  const [filters, setFilters] = useState({
    categories: [],
    currencies: [],
    amountRange: { min: '', max: '' },
    sortBy: 'date',
    sortOrder: 'desc'
  });
  const [isExporting, setIsExporting] = useState(false);
  const [viewMode, setViewMode] = useState('charts'); // 'charts' or 'table'

  // Mock data
  const mockMetrics = [
    {
      title: 'Total Expenses',
      value: 12450,
      change: '+8.2%',
      changeType: 'negative',
      icon: 'DollarSign',
      currency: 'USD'
    },
    {
      title: 'Average Daily Spending',
      value: 415,
      change: '+12.5%',
      changeType: 'negative',
      icon: 'TrendingUp',
      currency: 'USD'
    },
    {
      title: 'Highest Category',
      value: 'Food & Dining',
      change: '32.4%',
      changeType: 'neutral',
      icon: 'PieChart'
    },
    {
      title: 'Transactions',
      value: 156,
      change: '+15.3%',
      changeType: 'positive',
      icon: 'Receipt'
    }
  ];

  const mockSpendingTrends = [
    { month: 'Jan 2025', expenses: 8500, budget: 10000 },
    { month: 'Feb 2025', expenses: 9200, budget: 10000 },
    { month: 'Mar 2025', expenses: 7800, budget: 10000 },
    { month: 'Apr 2025', expenses: 10500, budget: 10000 },
    { month: 'May 2025', expenses: 9800, budget: 10000 },
    { month: 'Jun 2025', expenses: 11200, budget: 10000 },
    { month: 'Jul 2025', expenses: 8900, budget: 10000 },
    { month: 'Aug 2025', expenses: 12450, budget: 10000 }
  ];

  const mockCategoryData = [
    { category: 'Food & Dining', amount: 4035, count: 45 },
    { category: 'Transportation', amount: 2890, count: 28 },
    { category: 'Shopping', amount: 2145, count: 22 },
    { category: 'Entertainment', amount: 1680, count: 18 },
    { category: 'Utilities', amount: 1200, count: 12 },
    { category: 'Healthcare', amount: 500, count: 8 }
  ];

  const mockCurrencyData = [
    {
      currency: 'USD',
      originalAmount: 8500,
      convertedAmount: 8500,
      transactionCount: 89
    },
    {
      currency: 'EUR',
      originalAmount: 2800,
      convertedAmount: 3080,
      transactionCount: 34
    },
    {
      currency: 'GBP',
      originalAmount: 650,
      convertedAmount: 870,
      transactionCount: 18
    },
    {
      currency: 'JPY',
      originalAmount: 125000,
      convertedAmount: 950,
      transactionCount: 15
    }
  ];

  const availableCategories = [
    'Food & Dining', 'Transportation', 'Shopping', 'Entertainment', 
    'Utilities', 'Healthcare', 'Travel', 'Education', 'Bills', 'Other'
  ];

  const availableCurrencies = ['USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD'];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleDateRangeChange = (range) => {
    setSelectedDateRange(range);
    // In real app, this would trigger data refetch
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    // In real app, this would trigger data refetch
  };

  const handleExport = async (exportOptions) => {
    setIsExporting(true);
    
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // In real app, this would generate and download the file
    console.log('Exporting data with options:', exportOptions);
    
    setIsExporting(false);
  };

  const hasData = mockSpendingTrends?.length > 0;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Helmet>
          <title>Analytics - ExpenseTracker</title>
          <meta name="description" content="Analyze your spending patterns with detailed charts and insights" />
        </Helmet>
        <Header />
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <EmptyState type="loading" />
          </div>
        </main>
      </div>
    );
  }

  if (!hasData) {
    return (
      <div className="min-h-screen bg-background">
        <Helmet>
          <title>Analytics - ExpenseTracker</title>
          <meta name="description" content="Analyze your spending patterns with detailed charts and insights" />
        </Helmet>
        <Header />
        <main className="pt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Breadcrumb />
            <EmptyState type="noData" />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Analytics - ExpenseTracker</title>
        <meta name="description" content="Analyze your spending patterns with detailed charts and insights" />
      </Helmet>
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumb />
          
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Analytics</h1>
              <p className="text-muted-foreground">
                Comprehensive insights into your spending patterns and financial trends
              </p>
            </div>
            
            <div className="flex items-center space-x-2 mt-4 sm:mt-0">
              <Button
                variant={viewMode === 'charts' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('charts')}
                iconName="BarChart3"
                iconSize={16}
              >
                Charts
              </Button>
              <Button
                variant={viewMode === 'table' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('table')}
                iconName="Table"
                iconSize={16}
              >
                Table
              </Button>
            </div>
          </div>

          {/* Date Range Picker */}
          <div className="mb-8">
            <DateRangePicker
              onDateRangeChange={handleDateRangeChange}
              selectedRange={selectedDateRange}
            />
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {mockMetrics?.map((metric, index) => (
              <MetricsCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                change={metric?.change}
                changeType={metric?.changeType}
                icon={metric?.icon}
                currency={metric?.currency}
              />
            ))}
          </div>

          {/* Filter and Export Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <FilterPanel
              onFiltersChange={handleFiltersChange}
              availableCategories={availableCategories}
              availableCurrencies={availableCurrencies}
            />
            <ExportPanel
              onExport={handleExport}
              isExporting={isExporting}
            />
          </div>

          {/* Charts Section */}
          {viewMode === 'charts' && (
            <div className="space-y-8">
              {/* Spending Trends Chart */}
              <SpendingTrendsChart
                data={mockSpendingTrends}
                currency="USD"
              />

              {/* Category and Currency Charts */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <CategoryDistributionChart
                  data={mockCategoryData}
                  currency="USD"
                />
                <div className="xl:col-span-1">
                  <CurrencyBreakdownChart
                    data={mockCurrencyData}
                    baseCurrency="USD"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Table View */}
          {viewMode === 'table' && (
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-foreground">Detailed Analytics Table</h3>
                <Button variant="outline" size="sm" iconName="Download" iconSize={16}>
                  Export Table
                </Button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-medium text-foreground">Category</th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">Amount</th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">Transactions</th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">Percentage</th>
                      <th className="text-left py-3 px-4 font-medium text-foreground">Avg per Transaction</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockCategoryData?.map((item, index) => {
                      const total = mockCategoryData?.reduce((sum, cat) => sum + cat?.amount, 0);
                      const percentage = ((item?.amount / total) * 100)?.toFixed(1);
                      const avgPerTransaction = (item?.amount / item?.count)?.toFixed(0);
                      
                      return (
                        <tr key={index} className="border-b border-border hover:bg-muted/50 transition-colors">
                          <td className="py-3 px-4 text-foreground">{item?.category}</td>
                          <td className="py-3 px-4 text-foreground font-medium">
                            ${item?.amount?.toLocaleString()}
                          </td>
                          <td className="py-3 px-4 text-muted-foreground">{item?.count}</td>
                          <td className="py-3 px-4 text-muted-foreground">{percentage}%</td>
                          <td className="py-3 px-4 text-muted-foreground">${avgPerTransaction}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Insights Section */}
          <div className="mt-8 bg-card border border-border rounded-lg p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Icon name="Lightbulb" size={20} className="text-warning" />
              <h3 className="text-lg font-semibold text-foreground">Smart Insights</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="TrendingDown" size={16} className="text-success" />
                  <span className="text-sm font-medium text-success">Spending Decrease</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Your transportation expenses decreased by 15% compared to last month. Great job on saving!
                </p>
              </div>
              
              <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="AlertTriangle" size={16} className="text-warning" />
                  <span className="text-sm font-medium text-warning">Budget Alert</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  You've exceeded your monthly budget by $2,450. Consider reviewing your spending in Food & Dining.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Analytics;