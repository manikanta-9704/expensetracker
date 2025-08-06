import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SortDropdown = ({ sortConfig, onSort }) => {
  const [isOpen, setIsOpen] = useState(false);

  const sortOptions = [
    { key: 'date', label: 'Date', icon: 'Calendar' },
    { key: 'amount', label: 'Amount', icon: 'DollarSign' },
    { key: 'category', label: 'Category', icon: 'Tag' },
    { key: 'description', label: 'Description', icon: 'FileText' }
  ];

  const handleSort = (key) => {
    onSort(key);
    setIsOpen(false);
  };

  const getCurrentSortLabel = () => {
    const option = sortOptions?.find(opt => opt?.key === sortConfig?.key);
    return option ? `${option?.label} (${sortConfig?.direction === 'asc' ? 'A-Z' : 'Z-A'})` : 'Sort by';
  };

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="default"
        onClick={() => setIsOpen(!isOpen)}
        iconName="ArrowUpDown"
        iconSize={16}
      >
        <span className="hidden sm:inline">{getCurrentSortLabel()}</span>
        <Icon name="ChevronDown" size={16} className="ml-1" />
      </Button>
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-md shadow-modal z-50">
            <div className="py-1">
              {sortOptions?.map((option) => (
                <button
                  key={option?.key}
                  onClick={() => handleSort(option?.key)}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-muted transition-colors flex items-center justify-between ${
                    sortConfig?.key === option?.key ? 'bg-muted text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Icon name={option?.icon} size={16} />
                    <span>{option?.label}</span>
                  </div>
                  {sortConfig?.key === option?.key && (
                    <Icon 
                      name={sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown'} 
                      size={14} 
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default SortDropdown;