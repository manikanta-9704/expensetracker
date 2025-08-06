import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ExpenseTable = ({ expenses, onEdit, onDelete, onSelect, selectedExpenses, onSelectAll, baseCurrency, exchangeRates, sortConfig, onSort }) => {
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
      'Food & Dining': 'text-orange-600',
      'Transportation': 'text-blue-600',
      'Shopping': 'text-purple-600',
      'Entertainment': 'text-pink-600',
      'Bills & Utilities': 'text-yellow-600',
      'Healthcare': 'text-red-600',
      'Travel': 'text-green-600',
      'Education': 'text-indigo-600',
      'Business': 'text-gray-600',
      'Other': 'text-slate-600'
    };
    return colorMap?.[category] || 'text-slate-600';
  };

  const getSortIcon = (column) => {
    if (sortConfig?.key !== column) return 'ArrowUpDown';
    return sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const handleSort = (column) => {
    onSort(column);
  };

  const isAllSelected = expenses?.length > 0 && selectedExpenses?.length === expenses?.length;
  const isIndeterminate = selectedExpenses?.length > 0 && selectedExpenses?.length < expenses?.length;

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="w-12 px-4 py-3 text-left">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  ref={(el) => {
                    if (el) el.indeterminate = isIndeterminate;
                  }}
                  onChange={onSelectAll}
                  className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
                />
              </th>
              <th 
                className="px-4 py-3 text-left text-sm font-medium text-foreground cursor-pointer hover:bg-muted/70 transition-colors"
                onClick={() => handleSort('date')}
              >
                <div className="flex items-center space-x-2">
                  <span>Date</span>
                  <Icon name={getSortIcon('date')} size={14} />
                </div>
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">
                Description
              </th>
              <th 
                className="px-4 py-3 text-left text-sm font-medium text-foreground cursor-pointer hover:bg-muted/70 transition-colors"
                onClick={() => handleSort('category')}
              >
                <div className="flex items-center space-x-2">
                  <span>Category</span>
                  <Icon name={getSortIcon('category')} size={14} />
                </div>
              </th>
              <th 
                className="px-4 py-3 text-left text-sm font-medium text-foreground cursor-pointer hover:bg-muted/70 transition-colors"
                onClick={() => handleSort('amount')}
              >
                <div className="flex items-center space-x-2">
                  <span>Amount</span>
                  <Icon name={getSortIcon('amount')} size={14} />
                </div>
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-foreground">
                Base Currency
              </th>
              <th className="px-4 py-3 text-right text-sm font-medium text-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {expenses?.map((expense) => {
              const convertedAmount = convertToBaseCurrency(expense?.amount, expense?.currency);
              const isSelected = selectedExpenses?.includes(expense?.id);

              return (
                <tr 
                  key={expense?.id} 
                  className={`hover:bg-muted/30 transition-colors ${isSelected ? 'bg-primary/5' : ''}`}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onSelect(expense?.id)}
                      className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div>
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
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-foreground">{expense?.description}</p>
                      {expense?.notes && (
                        <p className="text-xs text-muted-foreground truncate max-w-xs">{expense?.notes}</p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center space-x-2">
                      <Icon 
                        name={getCategoryIcon(expense?.category)} 
                        size={16} 
                        className={getCategoryColor(expense?.category)}
                      />
                      <span className="text-sm text-foreground">{expense?.category}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium text-foreground">
                      {formatCurrency(expense?.amount, expense?.currency)}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    {expense?.currency !== baseCurrency ? (
                      <p className="text-sm text-muted-foreground">
                        {formatCurrency(convertedAmount, baseCurrency)}
                      </p>
                    ) : (
                      <p className="text-sm text-muted-foreground">-</p>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end space-x-1">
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
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExpenseTable;