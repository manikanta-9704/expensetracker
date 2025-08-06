import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { useCurrency } from '../../../contexts/CurrencyContext';

const RecentExpenseCard = ({ expense, onEdit, onDelete }) => {
  const { formatInSelectedCurrency } = useCurrency();

  const getCategoryIcon = (category) => {
    const categoryIcons = {
      'Food & Dining': 'UtensilsCrossed',
      'Transportation': 'Car',
      'Shopping': 'ShoppingBag',
      'Entertainment': 'Film',
      'Bills & Utilities': 'Receipt',
      'Healthcare': 'Heart',
      'Other': 'MoreHorizontal'
    };
    return categoryIcons?.[category] || 'Receipt';
  };

  const getCategoryColor = (category) => {
    const categoryColors = {
      'Food & Dining': 'bg-orange-500/10 text-orange-600',
      'Transportation': 'bg-blue-500/10 text-blue-600',
      'Shopping': 'bg-purple-500/10 text-purple-600',
      'Entertainment': 'bg-pink-500/10 text-pink-600',
      'Bills & Utilities': 'bg-yellow-500/10 text-yellow-600',
      'Healthcare': 'bg-green-500/10 text-green-600',
      'Other': 'bg-gray-500/10 text-gray-600'
    };
    return categoryColors?.[category] || 'bg-gray-500/10 text-gray-600';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="flex items-center justify-between p-4 hover:bg-muted/50 rounded-lg transition-colors group">
      <div className="flex items-center space-x-4 flex-1">
        <div className={`p-2 rounded-lg ${getCategoryColor(expense?.category)}`}>
          <Icon name={getCategoryIcon(expense?.category)} size={20} />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-foreground truncate">{expense?.title}</h4>
            <span className="text-lg font-semibold text-foreground ml-4">
              {formatInSelectedCurrency(expense?.amount, expense?.currency)}
            </span>
          </div>
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-sm text-muted-foreground">{expense?.category}</span>
            <span className="text-muted-foreground">•</span>
            <span className="text-sm text-muted-foreground">{formatDate(expense?.date)}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onEdit?.(expense?.id)}
        >
          <Icon name="Edit" size={16} />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete?.(expense?.id)}
        >
          <Icon name="Trash2" size={16} />
        </Button>
      </div>
    </div>
  );
};

export default RecentExpenseCard;