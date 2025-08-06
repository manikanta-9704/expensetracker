import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const CurrencyConverter = ({ amount, fromCurrency, toCurrency = 'USD' }) => {
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [exchangeRate, setExchangeRate] = useState(1);

  // Mock exchange rates (in a real app, this would come from an API)
  const exchangeRates = {
    USD: 1.00,
    EUR: 0.85,
    GBP: 0.73,
    JPY: 110.25,
    CAD: 1.25,
    AUD: 1.35,
    INR: 74.50,
    CHF: 0.92,
    CNY: 6.45
  };

  useEffect(() => {
    if (amount && fromCurrency && toCurrency) {
      const fromRate = exchangeRates?.[fromCurrency] || 1;
      const toRate = exchangeRates?.[toCurrency] || 1;
      const rate = toRate / fromRate;
      const converted = parseFloat(amount) * rate;
      
      setExchangeRate(rate);
      setConvertedAmount(converted);
    }
  }, [amount, fromCurrency, toCurrency]);

  const getCurrencySymbol = (currency) => {
    const symbols = {
      USD: '$', EUR: '€', GBP: '£', JPY: '¥', CAD: 'C$',
      AUD: 'A$', INR: '₹', CHF: 'Fr', CNY: '¥'
    };
    return symbols?.[currency] || currency;
  };

  const formatAmount = (amount, currency) => {
    const symbol = getCurrencySymbol(currency);
    if (currency === 'JPY') {
      return `${symbol}${Math.round(amount)?.toLocaleString()}`;
    }
    return `${symbol}${amount?.toFixed(2)}`;
  };

  if (!amount || fromCurrency === toCurrency) {
    return null;
  }

  return (
    <div className="bg-muted/50 border border-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-foreground">Currency Conversion</h3>
        <Icon name="ArrowRightLeft" size={16} className="text-muted-foreground" />
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            {formatAmount(parseFloat(amount), fromCurrency)} {fromCurrency}
          </span>
          <Icon name="ArrowDown" size={14} className="text-muted-foreground" />
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-foreground">
            {formatAmount(convertedAmount, toCurrency)} {toCurrency}
          </span>
        </div>
        
        <div className="pt-2 border-t border-border">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Exchange Rate:</span>
            <span>1 {fromCurrency} = {exchangeRate?.toFixed(4)} {toCurrency}</span>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
            <span>Last Updated:</span>
            <span>{new Date()?.toLocaleTimeString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;