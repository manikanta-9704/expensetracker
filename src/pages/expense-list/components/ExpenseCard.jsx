import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ExpenseCard = ({ expense, onEdit, onDelete, onSelect, isSelected, baseCurrency, exchangeRates }) => {
  const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2
    })?.format(amount);
  };

  const convertToBaseCurrency = (amount, fromCurrency) => {
    if (fromCurrency === baseCurrency) return amount;
    const rate = exchangeRates?.[fromCurrency] || 1;
    return amount / rate;
  };

  const getCategoryIcon = (category) => {
    const iconMap = {
      'Food & Dining': 'UtensilsCrossed',
      'Transportation': 'Car',
      'Shopping': 'ShoppingBag',
      'Entertainment': 'Gamepad2',
      'Bills & Utilities': 'Receipt',
      'Healthcare': 'Heart',
      'Travel': 'Plane',
      'Education': 'GraduationCap',
      'Business': 'Briefcase',
      'Other': 'MoreHorizontal'
    };
    return iconMap?.[category] || 'MoreHorizontal';
  };

  const getCategoryColor = (category) => {
    const colorMap = {
      'Food & Dining': 'text-orange-600 bg-orange-100',
      'Transportation': 'text-blue-600 bg-blue-100',
      'Shopping': 'text-purple-600 bg-purple-100',
      'Entertainment': 'text-pink-600 bg-pink-100',
      'Bills & Utilities': 'text-yellow-600 bg-yellow-100',
      'Healthcare': 'text-red-600 bg-red-100',
      'Travel': 'text-green-600 bg-green-100',
      'Education': 'text-indigo-600 bg-indigo-100',
      'Business': 'text-gray-600 bg-gray-100',
      'Other': 'text-slate-600 bg-slate-100'
    };
    return colorMap?.[category] || 'text-slate-600 bg-slate-100';
  };

  const convertedAmount = convertToBaseCurrency(expense?.amount, expense?.currency);

  return (
    <div className={`bg-card border border-border rounded-lg p-4 transition-all duration-200 hover:shadow-md ${isSelected ? 'ring-2 ring-primary' : ''}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => onSelect(expense?.id)}
              className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
            />
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getCategoryColor(expense?.category)}`}>
              <Icon name={getCategoryIcon(expense?.category)} size={20} />
            </div>
          </div>
          <div>
            <h3 className="font-medium text-foreground">{expense?.description}</h3>
            <p className="text-sm text-muted-foreground">{expense?.category}</p>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(expense)}
            iconName="Edit2"
            iconSize={16}
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(expense?.id)}
            iconName="Trash2"
            iconSize={16}
            className="text-error hover:text-error"
          />
        </div>
      </div>
      {/* Amount and Date */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-lg font-semibold text-foreground">
            {formatCurrency(expense?.amount, expense?.currency)}
          </span>
          {expense?.currency !== baseCurrency && (
            <span className="text-sm text-muted-foreground">
              ≈ {formatCurrency(convertedAmount, baseCurrency)}
            </span>
          )}
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-foreground">
            {new Date(expense.date)?.toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
          </p>
          <p className="text-xs text-muted-foreground">
            {new Date(expense.date)?.toLocaleDateString('en-US', { weekday: 'short' })}
          </p>
        </div>
      </div>
      {/* Notes */}
      {expense?.notes && (
        <div className="mt-3 pt-3 border-t border-border">
          <p className="text-sm text-muted-foreground">{expense?.notes}</p>
        </div>
      )}
    </div>
  );
};

export default ExpenseCard;