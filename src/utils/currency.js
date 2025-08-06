// Enhanced currency utilities for comprehensive INR support
export const SUPPORTED_CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar', locale: 'en-US' },
  { code: 'EUR', symbol: '€', name: 'Euro', locale: 'en-US' },
  { code: 'GBP', symbol: '£', name: 'British Pound', locale: 'en-GB' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', locale: 'ja-JP' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', locale: 'en-CA' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', locale: 'en-AU' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', locale: 'en-IN' },
  { code: 'CHF', symbol: 'Fr', name: 'Swiss Franc', locale: 'de-CH' },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan', locale: 'zh-CN' }
];

// Enhanced exchange rates with better INR rates
export const EXCHANGE_RATES = {
  USD: 1.00,
  EUR: 0.85,
  GBP: 0.73,
  JPY: 110.25,
  CAD: 1.25,
  AUD: 1.35,
  INR: 83.12, // Updated to current realistic rate
  CHF: 0.92,
  CNY: 6.45
};

// Get currency symbol
export const getCurrencySymbol = (currencyCode) => {
  const currency = SUPPORTED_CURRENCIES?.find(c => c?.code === currencyCode);
  return currency?.symbol || currencyCode;
};

// Get currency name
export const getCurrencyName = (currencyCode) => {
  const currency = SUPPORTED_CURRENCIES?.find(c => c?.code === currencyCode);
  return currency?.name || currencyCode;
};

// Format currency amount with proper localization
export const formatCurrency = (amount, currencyCode = 'USD', options = {}) => {
  const {
    minimumFractionDigits = 2,
    maximumFractionDigits = 2,
    showCurrencyCode = false,
    locale
  } = options;

  const currency = SUPPORTED_CURRENCIES?.find(c => c?.code === currencyCode);
  const displayLocale = locale || currency?.locale || 'en-US';

  // Special formatting for INR - using Indian number system
  if (currencyCode === 'INR') {
    try {
      const formatted = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits,
        maximumFractionDigits,
      })?.format(amount);
      
      return showCurrencyCode ? `${formatted} ${currencyCode}` : formatted;
    } catch (error) {
      // Fallback formatting for INR
      const symbol = getCurrencySymbol(currencyCode);
      const formattedAmount = amount?.toLocaleString('en-IN', {
        minimumFractionDigits,
        maximumFractionDigits
      });
      return `${symbol}${formattedAmount}${showCurrencyCode ? ' ' + currencyCode : ''}`;
    }
  }

  // For other currencies
  try {
    const formatted = new Intl.NumberFormat(displayLocale, {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits,
      maximumFractionDigits,
    })?.format(amount);
    
    return showCurrencyCode ? `${formatted} ${currencyCode}` : formatted;
  } catch (error) {
    // Fallback formatting
    const symbol = getCurrencySymbol(currencyCode);
    const formattedAmount = amount?.toLocaleString(displayLocale, {
      minimumFractionDigits,
      maximumFractionDigits
    });
    return `${symbol}${formattedAmount}${showCurrencyCode ? ' ' + currencyCode : ''}`;
  }
};

// Convert currency amounts
export const convertCurrency = (amount, fromCurrency, toCurrency = 'USD') => {
  if (fromCurrency === toCurrency) return amount;
  
  const fromRate = EXCHANGE_RATES?.[fromCurrency] || 1;
  const toRate = EXCHANGE_RATES?.[toCurrency] || 1;
  
  // Convert to USD first, then to target currency
  const usdAmount = amount / fromRate;
  const convertedAmount = usdAmount * toRate;
  
  return convertedAmount;
};

// Get exchange rate between two currencies
export const getExchangeRate = (fromCurrency, toCurrency = 'USD') => {
  if (fromCurrency === toCurrency) return 1;
  
  const fromRate = EXCHANGE_RATES?.[fromCurrency] || 1;
  const toRate = EXCHANGE_RATES?.[toCurrency] || 1;
  
  return toRate / fromRate;
};

// Get currency options for dropdowns
export const getCurrencyOptions = () => {
  return SUPPORTED_CURRENCIES?.map(currency => ({
    value: currency?.code,
    label: `${currency?.code} (${currency?.symbol}) - ${currency?.name}`
  }));
};

// Check if currency is supported
export const isSupportedCurrency = (currencyCode) => {
  return SUPPORTED_CURRENCIES?.some(c => c?.code === currencyCode);
};

// Format amount for input fields (removes currency symbols)
export const formatAmountForInput = (amount) => {
  if (!amount) return '';
  return parseFloat(amount)?.toString();
};

// Parse amount from formatted currency string
export const parseAmountFromCurrency = (currencyString) => {
  if (!currencyString) return 0;
  
  // Remove currency symbols and spaces, keep only numbers and decimal points
  const cleanedString = currencyString?.replace(/[₹$€£¥C\$A\$Fr,\s]/g, '')?.replace(/[^\d.-]/g, '');
  
  return parseFloat(cleanedString) || 0;
};