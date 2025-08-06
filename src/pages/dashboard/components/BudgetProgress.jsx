import React from 'react';
import Icon from '../../../components/AppIcon';
import { useCurrency } from '../../../contexts/CurrencyContext';

const BudgetProgress = ({ budget, spent, currency = 'USD' }) => {
  const { formatInSelectedCurrency, selectedCurrency } = useCurrency();

  const percentage = Math.min((spent / budget) * 100, 100);
  const remaining = Math.max(budget - spent, 0);
  
  const getProgressColor = () => {
    if (percentage >= 95) return 'bg-error';
    if (percentage >= 80) return 'bg-warning';
    if (percentage >= 60) return 'bg-primary';
    return 'bg-success';
  };

  const getStatusText = () => {
    if (percentage >= 100) return 'Budget exceeded';
    if (percentage >= 95) return 'Almost at limit';
    if (percentage >= 80) return 'Getting close';
    return 'On track';
  };

  const getStatusColor = () => {
    if (percentage >= 95) return 'text-error';
    if (percentage >= 80) return 'text-warning';
    return 'text-success';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Monthly Budget</h3>
        <div className={`text-sm font-medium ${getStatusColor()}`}>
          {getStatusText()}
        </div>
      </div>
      
      <div className="space-y-4">
        {/* Progress Bar */}
        <div className="relative">
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ease-out ${getProgressColor()}`}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
          </div>
          {percentage > 100 && (
            <div className="absolute -top-1 -right-1">
              <Icon name="AlertTriangle" size={16} className="text-error" />
            </div>
          )}
        </div>

        {/* Budget Details */}
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground mb-1">Spent</p>
            <p className="font-semibold text-foreground">
              {formatInSelectedCurrency(spent, currency)}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground mb-1">Budget</p>
            <p className="font-semibold text-foreground">
              {formatInSelectedCurrency(budget, currency)}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground mb-1">Remaining</p>
            <p className={`font-semibold ${remaining > 0 ? 'text-success' : 'text-error'}`}>
              {formatInSelectedCurrency(remaining, currency)}
            </p>
          </div>
        </div>

        {/* Percentage */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Progress</span>
          <span className="font-medium text-foreground">{percentage?.toFixed(1)}%</span>
        </div>

        {selectedCurrency === 'INR' && (
          <div className="text-xs text-success flex items-center space-x-1">
            <span>🇮🇳</span>
            <span>All amounts in Indian Rupees</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default BudgetProgress;