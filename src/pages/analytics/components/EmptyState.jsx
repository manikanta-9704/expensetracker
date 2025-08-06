import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Link } from 'react-router-dom';

const EmptyState = ({ type = 'noData' }) => {
  const getEmptyStateContent = () => {
    switch (type) {
      case 'noData':
        return {
          icon: 'BarChart3',
          title: 'No Data Available',
          description: 'Start adding expenses to see your analytics and spending insights.',
          actionText: 'Add Your First Expense',
          actionLink: '/add-edit-expense'
        };
      case 'noResults':
        return {
          icon: 'Search',
          title: 'No Results Found',
          description: 'Try adjusting your filters or date range to see more data.',
          actionText: 'Clear Filters',
          actionLink: null
        };
      case 'loading':
        return {
          icon: 'Loader2',
          title: 'Loading Analytics',
          description: 'Please wait while we process your expense data.',
          actionText: null,
          actionLink: null
        };
      default:
        return {
          icon: 'AlertCircle',
          title: 'Something went wrong',
          description: 'We encountered an error while loading your analytics.',
          actionText: 'Try Again',
          actionLink: null
        };
    }
  };

  const content = getEmptyStateContent();

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mb-6">
        <Icon 
          name={content?.icon} 
          size={32} 
          className={`text-muted-foreground ${type === 'loading' ? 'animate-spin' : ''}`} 
        />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2 text-center">
        {content?.title}
      </h3>
      <p className="text-muted-foreground text-center mb-6 max-w-md">
        {content?.description}
      </p>
      {content?.actionText && (
        <div className="flex flex-col sm:flex-row gap-3">
          {content?.actionLink ? (
            <Link to={content?.actionLink}>
              <Button variant="default" iconName="Plus" iconPosition="left">
                {content?.actionText}
              </Button>
            </Link>
          ) : (
            <Button 
              variant="outline" 
              onClick={() => window.location?.reload()}
              iconName="RefreshCw" 
              iconPosition="left"
            >
              {content?.actionText}
            </Button>
          )}
          
          {type === 'noData' && (
            <Link to="/expense-list">
              <Button variant="ghost">
                View All Expenses
              </Button>
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

export default EmptyState;