import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const DateRangePicker = ({ onDateRangeChange, selectedRange }) => {
  const [isCustomRange, setIsCustomRange] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const presetOptions = [
    { value: 'last7days', label: 'Last 7 Days' },
    { value: 'last30days', label: 'Last 30 Days' },
    { value: 'last3months', label: 'Last 3 Months' },
    { value: 'last6months', label: 'Last 6 Months' },
    { value: 'lastyear', label: 'Last Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const handlePresetChange = (value) => {
    if (value === 'custom') {
      setIsCustomRange(true);
      return;
    }
    
    setIsCustomRange(false);
    const today = new Date();
    let startDate, endDate = today;

    switch (value) {
      case 'last7days':
        startDate = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'last30days':
        startDate = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case 'last3months':
        startDate = new Date(today.getFullYear(), today.getMonth() - 3, today.getDate());
        break;
      case 'last6months':
        startDate = new Date(today.getFullYear(), today.getMonth() - 6, today.getDate());
        break;
      case 'lastyear':
        startDate = new Date(today.getFullYear() - 1, today.getMonth(), today.getDate());
        break;
      default:
        startDate = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
    }

    onDateRangeChange({ startDate, endDate, preset: value });
  };

  const handleCustomRangeApply = () => {
    if (startDate && endDate) {
      onDateRangeChange({
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        preset: 'custom'
      });
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex items-center space-x-2">
          <Icon name="Calendar" size={20} className="text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">Date Range:</span>
        </div>
        
        <div className="flex-1 w-full sm:w-auto">
          <Select
            options={presetOptions}
            value={selectedRange?.preset || 'last30days'}
            onChange={handlePresetChange}
            placeholder="Select date range"
            className="w-full sm:w-48"
          />
        </div>

        {isCustomRange && (
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 w-full sm:w-auto">
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e?.target?.value)}
              className="px-3 py-2 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <span className="text-muted-foreground text-sm">to</span>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e?.target?.value)}
              className="px-3 py-2 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={handleCustomRangeApply}
              iconName="Check"
              iconSize={16}
            >
              Apply
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DateRangePicker;