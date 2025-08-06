import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ onFiltersChange, availableCategories, availableCurrencies }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState({
    categories: [],
    currencies: [],
    amountRange: { min: '', max: '' },
    sortBy: 'date',
    sortOrder: 'desc'
  });

  const categoryOptions = availableCategories?.map(cat => ({
    value: cat,
    label: cat
  }));

  const currencyOptions = availableCurrencies?.map(curr => ({
    value: curr,
    label: curr
  }));

  const sortOptions = [
    { value: 'date', label: 'Date' },
    { value: 'amount', label: 'Amount' },
    { value: 'category', label: 'Category' }
  ];

  const sortOrderOptions = [
    { value: 'desc', label: 'Descending' },
    { value: 'asc', label: 'Ascending' }
  ];

  const handleCategoryChange = (category, checked) => {
    const updatedCategories = checked
      ? [...filters?.categories, category]
      : filters?.categories?.filter(c => c !== category);
    
    const updatedFilters = { ...filters, categories: updatedCategories };
    setFilters(updatedFilters);
    onFiltersChange(updatedFilters);
  };

  const handleCurrencyChange = (currency, checked) => {
    const updatedCurrencies = checked
      ? [...filters?.currencies, currency]
      : filters?.currencies?.filter(c => c !== currency);
    
    const updatedFilters = { ...filters, currencies: updatedCurrencies };
    setFilters(updatedFilters);
    onFiltersChange(updatedFilters);
  };

  const handleAmountRangeChange = (field, value) => {
    const updatedFilters = {
      ...filters,
      amountRange: { ...filters?.amountRange, [field]: value }
    };
    setFilters(updatedFilters);
    onFiltersChange(updatedFilters);
  };

  const handleSortChange = (field, value) => {
    const updatedFilters = { ...filters, [field]: value };
    setFilters(updatedFilters);
    onFiltersChange(updatedFilters);
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      categories: [],
      currencies: [],
      amountRange: { min: '', max: '' },
      sortBy: 'date',
      sortOrder: 'desc'
    };
    setFilters(clearedFilters);
    onFiltersChange(clearedFilters);
  };

  const hasActiveFilters = filters?.categories?.length > 0 || 
                          filters?.currencies?.length > 0 || 
                          filters?.amountRange?.min || 
                          filters?.amountRange?.max;

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Filter Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={20} className="text-muted-foreground" />
          <h3 className="text-sm font-medium text-foreground">Filters</h3>
          {hasActiveFilters && (
            <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
              Active
            </span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="text-xs"
            >
              Clear All
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconSize={16}
          >
            {isExpanded ? 'Collapse' : 'Expand'}
          </Button>
        </div>
      </div>
      {/* Filter Content */}
      {isExpanded && (
        <div className="p-4 space-y-6">
          {/* Categories Filter */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Categories</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {availableCategories?.map(category => (
                <Checkbox
                  key={category}
                  label={category}
                  checked={filters?.categories?.includes(category)}
                  onChange={(e) => handleCategoryChange(category, e?.target?.checked)}
                  size="sm"
                />
              ))}
            </div>
          </div>

          {/* Currencies Filter */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Currencies</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {availableCurrencies?.map(currency => (
                <Checkbox
                  key={currency}
                  label={currency}
                  checked={filters?.currencies?.includes(currency)}
                  onChange={(e) => handleCurrencyChange(currency, e?.target?.checked)}
                  size="sm"
                />
              ))}
            </div>
          </div>

          {/* Amount Range Filter */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Amount Range</h4>
            <div className="flex items-center space-x-2">
              <input
                type="number"
                placeholder="Min"
                value={filters?.amountRange?.min}
                onChange={(e) => handleAmountRangeChange('min', e?.target?.value)}
                className="flex-1 px-3 py-2 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <span className="text-muted-foreground">to</span>
              <input
                type="number"
                placeholder="Max"
                value={filters?.amountRange?.max}
                onChange={(e) => handleAmountRangeChange('max', e?.target?.value)}
                className="flex-1 px-3 py-2 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          {/* Sort Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Select
                label="Sort By"
                options={sortOptions}
                value={filters?.sortBy}
                onChange={(value) => handleSortChange('sortBy', value)}
              />
            </div>
            <div>
              <Select
                label="Sort Order"
                options={sortOrderOptions}
                value={filters?.sortOrder}
                onChange={(value) => handleSortChange('sortOrder', value)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;