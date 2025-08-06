import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { formatCurrency } from '../../../utils/currency';

const CurrencyBreakdownChart = ({ data, baseCurrency = 'INR' }) => {
  const formatCurrencyAmount = (value, currency = baseCurrency) => {
    return formatCurrency(value, currency, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center justify-between space-x-4">
              <div className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: entry?.color }}
                />
                <span className="text-sm text-muted-foreground">{entry?.dataKey}:</span>
              </div>
              <span className="text-sm font-medium text-foreground">
                {formatCurrencyAmount(entry?.value)}
              </span>
            </div>
          ))}
          {baseCurrency === 'INR' && (
            <div className="text-xs text-success mt-2 border-t border-border pt-2">
              🇮🇳 Amounts in Indian Rupees
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground mb-2">Currency Breakdown</h3>
        <p className="text-sm text-muted-foreground">
          Expenses by currency (converted to {baseCurrency})
          {baseCurrency === 'INR' && ' 🇮🇳'}
        </p>
      </div>
      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="currency" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              tickFormatter={(value) => formatCurrencyAmount(value)}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar 
              dataKey="originalAmount" 
              name="Original Amount"
              fill="var(--color-primary)" 
              radius={[4, 4, 0, 0]}
            />
            <Bar 
              dataKey="convertedAmount" 
              name={`Converted (${baseCurrency})`}
              fill="var(--color-success)" 
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data?.map((item, index) => (
          <div key={item?.currency} className="p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">
                {item?.currency}
                {item?.currency === 'INR' && ' 🇮🇳'}
              </span>
              <span className="text-xs text-muted-foreground">
                {item?.transactionCount} transactions
              </span>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Original:</p>
              <p className="text-sm font-medium text-foreground">
                {formatCurrencyAmount(item?.originalAmount, item?.currency)}
              </p>
              <p className="text-xs text-muted-foreground">Converted:</p>
              <p className="text-sm font-medium text-primary">
                {formatCurrencyAmount(item?.convertedAmount)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CurrencyBreakdownChart;