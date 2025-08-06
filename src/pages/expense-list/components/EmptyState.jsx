import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ hasFilters, onResetFilters }) => {
  if (hasFilters) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Search" size={32} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No expenses found</h3>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          No expenses match your current filters. Try adjusting your search criteria or clear all filters.
        </p>
        <Button
          variant="outline"
          onClick={onResetFilters}
          iconName="RotateCcw"
          iconSize={16}
        >
          Clear Filters
        </Button>
      </div>
    );
  }

  return (
    <div className="text-center py-12">
      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
        <Icon name="Receipt" size={32} className="text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">No expenses yet</h3>
      <p className="text-muted-foreground mb-6 max-w-md mx-auto">
        Start tracking your expenses by adding your first expense entry. You can categorize, add notes, and track spending across multiple currencies.
      </p>
      <Link to="/add-edit-expense">
        <Button
          variant="default"
          iconName="Plus"
          iconSize={16}
        >
          Add Your First Expense
        </Button>
      </Link>
    </div>
  );
};

export default EmptyState;