import React, { createContext, useContext, useState, useEffect } from 'react';
import { convertCurrency, formatCurrency, SUPPORTED_CURRENCIES } from '../utils/currency';

const CurrencyContext = createContext();

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};

export const CurrencyProvider = ({ children }) => {
  const [selectedCurrency, setSelectedCurrency] = useState(() => {
    // Load from localStorage or default to USD
    return localStorage.getItem('selectedCurrency') || 'USD';
  });

  // Save to localStorage whenever currency changes
  useEffect(() => {
    localStorage.setItem('selectedCurrency', selectedCurrency);
  }, [selectedCurrency]);

  // Convert amount from one currency to selected currency
  const convertToSelectedCurrency = (amount, fromCurrency = 'USD') => {
    if (!amount || isNaN(amount)) return 0;
    return convertCurrency(amount, fromCurrency, selectedCurrency);
  };

  // Format amount in selected currency
  const formatInSelectedCurrency = (amount, fromCurrency = 'USD', options = {}) => {
    const convertedAmount = convertToSelectedCurrency(amount, fromCurrency);
    return formatCurrency(convertedAmount, selectedCurrency, options);
  };

  // Get currency symbol for selected currency
  const getCurrencySymbol = () => {
    const currency = SUPPORTED_CURRENCIES?.find(c => c?.code === selectedCurrency);
    return currency?.symbol || selectedCurrency;
  };

  // Get currency display format
  const getCurrencyDisplay = () => {
    const currency = SUPPORTED_CURRENCIES?.find(c => c?.code === selectedCurrency);
    return currency ? `${currency?.code} (${currency?.symbol})` : selectedCurrency;
  };

  const value = {
    selectedCurrency,
    setSelectedCurrency,
    convertToSelectedCurrency,
    formatInSelectedCurrency,
    getCurrencySymbol,
    getCurrencyDisplay,
    supportedCurrencies: SUPPORTED_CURRENCIES
  };

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
};

export default CurrencyProvider;