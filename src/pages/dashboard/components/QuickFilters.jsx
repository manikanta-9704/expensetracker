import React from 'react';
import Button from '../../../components/ui/Button';

const QuickFilters = ({ activeFilters, onFilterChange }) => {
  const dateFilters = [
    { key: 'today', label: 'Today' },
    { key: 'week', label: 'This Week' },
    { key: 'month', label: 'This Month' },
    { key: 'year', label: 'This Year' }
  ];

  const categoryFilters = [
    { key: 'food', label: 'Food & Dining' },
    { key: 'transport', label: 'Transportation' },
    { key: 'shopping', label: 'Shopping' },
    { key: 'entertainment', label: 'Entertainment' }
  ];

  const isActive = (filterKey) => {
    return activeFilters?.includes(filterKey);
  };

  const handleFilterClick = (filterKey) => {
    onFilterChange(filterKey);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <h4 className="text-sm font-medium text-foreground mb-3">Quick Filters</h4>
      <div className="space-y-4">
        {/* Date Filters */}
        <div>
          <p className="text-xs text-muted-foreground mb-2">Date Range</p>
          <div className="flex flex-wrap gap-2">
            {dateFilters?.map((filter) => (
              <Button
                key={filter?.key}
                variant={isActive(filter?.key) ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleFilterClick(filter?.key)}
                className="text-xs"
              >
                {filter?.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Category Filters */}
        <div>
          <p className="text-xs text-muted-foreground mb-2">Categories</p>
          <div className="flex flex-wrap gap-2">
            {categoryFilters?.map((filter) => (
              <Button
                key={filter?.key}
                variant={isActive(filter?.key) ? 'default' : 'outline'}
                size="sm"
                onClick={() => handleFilterClick(filter?.key)}
                className="text-xs"
              >
                {filter?.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Clear Filters */}
        {activeFilters?.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onFilterChange('clear')}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            Clear All Filters
          </Button>
        )}
      </div>
    </div>
  );
};

export default QuickFilters;