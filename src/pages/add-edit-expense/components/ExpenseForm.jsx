import React, { useState, useEffect } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import { getCurrencyOptions, convertCurrency, getExchangeRate } from '../../../utils/currency';

const ExpenseForm = ({ initialData, onSubmit, onCancel, isEditing = false }) => {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    currency: 'INR',
    category: '',
    date: new Date()?.toISOString()?.split('T')?.[0],
    notes: '',
    receipt: null
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [convertedAmount, setConvertedAmount] = useState(null);

  const currencyOptions = getCurrencyOptions();

  const categoryOptions = [
    { value: 'food', label: 'Food & Dining' },
    { value: 'transport', label: 'Transportation' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'shopping', label: 'Shopping' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'utilities', label: 'Utilities' },
    { value: 'education', label: 'Education' },
    { value: 'travel', label: 'Travel' },
    { value: 'business', label: 'Business' },
    { value: 'other', label: 'Other' }
  ];

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData?.title || '',
        amount: initialData?.amount?.toString() || '',
        currency: initialData?.currency || 'INR',
        category: initialData?.category || '',
        date: initialData?.date || new Date()?.toISOString()?.split('T')?.[0],
        notes: initialData?.notes || '',
        receipt: initialData?.receipt || null
      });
    }
  }, [initialData]);

  useEffect(() => {
    if (formData?.amount && formData?.currency) {
      const amount = parseFloat(formData?.amount);
      if (!isNaN(amount)) {
        const usdAmount = convertCurrency(amount, formData?.currency, 'USD');
        setConvertedAmount(usdAmount);
      }
    }
  }, [formData?.amount, formData?.currency]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleFileUpload = (event) => {
    const file = event.target?.files?.[0];
    if (file) {
      if (file?.size > 5 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          receipt: 'File size must be less than 5MB'
        }));
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({
          ...prev,
          receipt: {
            file: file,
            preview: e?.target?.result,
            name: file?.name
          }
        }));
      };
      reader?.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.title?.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData?.amount || parseFloat(formData?.amount) <= 0) {
      newErrors.amount = 'Amount must be greater than 0';
    }

    if (!formData?.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData?.date) {
      newErrors.date = 'Date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const expenseData = {
        ...formData,
        amount: parseFloat(formData?.amount),
        convertedAmount: convertedAmount,
        exchangeRate: getExchangeRate(formData?.currency, 'USD'),
        id: isEditing ? initialData?.id : Date.now(),
        createdAt: isEditing ? initialData?.createdAt : new Date()?.toISOString(),
        updatedAt: new Date()?.toISOString()
      };

      onSubmit(expenseData);
    } catch (error) {
      console.error('Error saving expense:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Expense Title"
        type="text"
        placeholder="Enter expense title"
        value={formData?.title}
        onChange={(e) => handleInputChange('title', e?.target?.value)}
        error={errors?.title}
        required
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Amount"
          type="number"
          placeholder="0.00"
          value={formData?.amount}
          onChange={(e) => handleInputChange('amount', e?.target?.value)}
          error={errors?.amount}
          required
          min="0"
          step="0.01"
        />

        <Select
          label="Currency"
          options={currencyOptions}
          value={formData?.currency}
          onChange={(value) => handleInputChange('currency', value)}
          required
        />
      </div>

      {convertedAmount && formData?.currency !== 'USD' && (
        <div className="bg-muted p-3 rounded-lg">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Converted to USD:</span>
            <span className="font-medium text-foreground">
              ${convertedAmount?.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
            <span>Exchange Rate:</span>
            <span>1 {formData?.currency} = ${getExchangeRate(formData?.currency, 'USD')?.toFixed(4)} USD</span>
          </div>
          {formData?.currency === 'INR' && (
            <div className="text-xs text-success mt-1">
              ✨ Indian Rupee formatting enabled
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Select
          label="Category"
          options={categoryOptions}
          value={formData?.category}
          onChange={(value) => handleInputChange('category', value)}
          error={errors?.category}
          placeholder="Select category"
          required
          searchable
        />

        <Input
          label="Date"
          type="date"
          value={formData?.date}
          onChange={(e) => handleInputChange('date', e?.target?.value)}
          error={errors?.date}
          required
          max={new Date()?.toISOString()?.split('T')?.[0]}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Notes (Optional)
        </label>
        <textarea
          className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
          rows={3}
          placeholder="Add any additional notes..."
          value={formData?.notes}
          onChange={(e) => handleInputChange('notes', e?.target?.value)}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Receipt (Optional)
        </label>
        <div className="border-2 border-dashed border-border rounded-lg p-4">
          {formData?.receipt ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                  <Icon name="FileImage" size={20} />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {formData?.receipt?.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Click to view receipt
                  </p>
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => handleInputChange('receipt', null)}
              >
                <Icon name="X" size={16} />
              </Button>
            </div>
          ) : (
            <div className="text-center">
              <Icon name="Upload" size={24} className="mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground mb-2">
                Upload receipt image
              </p>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                id="receipt-upload"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => document.getElementById('receipt-upload')?.click()}
              >
                Choose File
              </Button>
            </div>
          )}
        </div>
        {errors?.receipt && (
          <p className="text-sm text-error mt-1">{errors?.receipt}</p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-4">
        <Button
          type="submit"
          variant="default"
          loading={isLoading}
          iconName="Save"
          iconPosition="left"
          className="flex-1 sm:flex-none"
        >
          {isEditing ? 'Update Expense' : 'Save Expense'}
        </Button>
        
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
          className="flex-1 sm:flex-none"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default ExpenseForm;