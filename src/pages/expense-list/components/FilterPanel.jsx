import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const FilterPanel = ({ 
  isOpen, 
  onClose, 
  filters, 
  onFilterChange, 
  onResetFilters,
  categories,
  currencies 
}) => {
  const dateRangeOptions = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'thisWeek', label: 'This Week' },
    { value: 'lastWeek', label: 'Last Week' },
    { value: 'thisMonth', label: 'This Month' },
    { value: 'lastMonth', label: 'Last Month' },
    { value: 'last3Months', label: 'Last 3 Months' },
    { value: 'last6Months', label: 'Last 6 Months' },
    { value: 'thisYear', label: 'This Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    ...categories?.map(cat => ({ value: cat, label: cat }))
  ];

  const currencyOptions = [
    { value: 'all', label: 'All Currencies' },
    ...currencies?.map(curr => ({ value: curr, label: curr }))
  ];

  const handleFilterChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters?.dateRange !== 'all') count++;
    if (filters?.category !== 'all') count++;
    if (filters?.currency !== 'all') count++;
    if (filters?.minAmount || filters?.maxAmount) count++;
    return count;
  };

  const activeFiltersCount = getActiveFiltersCount();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-25 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      {/* Filter Panel */}
      <div className={`
        fixed lg:relative inset-x-0 bottom-0 lg:inset-auto
        bg-card border border-border rounded-t-lg lg:rounded-lg
        transform transition-transform duration-300 ease-in-out
        z-50 lg:z-auto
        ${isOpen ? 'translate-y-0' : 'translate-y-full lg:translate-y-0'}
        lg:w-80 lg:h-fit
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Filter" size={20} />
            <h3 className="text-lg font-semibold text-foreground">Filters</h3>
            {activeFiltersCount > 0 && (
              <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                {activeFiltersCount}
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onResetFilters}
              disabled={activeFiltersCount === 0}
            >
              Reset
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              iconName="X"
              iconSize={20}
              className="lg:hidden"
            />
          </div>
        </div>

        {/* Filter Content */}
        <div className="p-4 space-y-6 max-h-96 lg:max-h-none overflow-y-auto">
          {/* Date Range */}
          <div>
            <Select
              label="Date Range"
              options={dateRangeOptions}
              value={filters?.dateRange}
              onChange={(value) => handleFilterChange('dateRange', value)}
            />
            
            {filters?.dateRange === 'custom' && (
              <div className="mt-3 grid grid-cols-2 gap-3">
                <Input
                  type="date"
                  label="From"
                  value={filters?.startDate}
                  onChange={(e) => handleFilterChange('startDate', e?.target?.value)}
                />
                <Input
                  type="date"
                  label="To"
                  value={filters?.endDate}
                  onChange={(e) => handleFilterChange('endDate', e?.target?.value)}
                />
              </div>
            )}
          </div>

          {/* Category */}
          <div>
            <Select
              label="Category"
              options={categoryOptions}
              value={filters?.category}
              onChange={(value) => handleFilterChange('category', value)}
              searchable
            />
          </div>

          {/* Currency */}
          <div>
            <Select
              label="Currency"
              options={currencyOptions}
              value={filters?.currency}
              onChange={(value) => handleFilterChange('currency', value)}
            />
          </div>

          {/* Amount Range */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Amount Range
            </label>
            <div className="grid grid-cols-2 gap-3">
              <Input
                type="number"
                placeholder="Min amount"
                value={filters?.minAmount}
                onChange={(e) => handleFilterChange('minAmount', e?.target?.value)}
                min="0"
                step="0.01"
              />
              <Input
                type="number"
                placeholder="Max amount"
                value={filters?.maxAmount}
                onChange={(e) => handleFilterChange('maxAmount', e?.target?.value)}
                min="0"
                step="0.01"
              />
            </div>
          </div>
        </div>

        {/* Mobile Apply Button */}
        <div className="p-4 border-t border-border lg:hidden">
          <Button
            variant="default"
            fullWidth
            onClick={onClose}
          >
            Apply Filters
          </Button>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;