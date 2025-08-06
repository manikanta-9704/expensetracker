import React from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const SearchBar = ({ searchTerm, onSearchChange, onToggleFilter, isFilterOpen, activeFiltersCount }) => {
  return (
    <div className="flex items-center space-x-3 mb-6">
      {/* Search Input */}
      <div className="flex-1 relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon name="Search" size={20} className="text-muted-foreground" />
        </div>
        <Input
          type="text"
          placeholder="Search expenses by description or notes..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e?.target?.value)}
          className="pl-10"
        />
        {searchTerm && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
          >
            <Icon name="X" size={16} className="text-muted-foreground hover:text-foreground" />
          </button>
        )}
      </div>
      {/* Filter Toggle */}
      <div className="relative">
        <Button
          variant={isFilterOpen ? "default" : "outline"}
          size="default"
          onClick={onToggleFilter}
          iconName="Filter"
          iconSize={20}
        >
          <span className="hidden sm:inline">Filters</span>
        </Button>
        {activeFiltersCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
            {activeFiltersCount}
          </span>
        )}
      </div>
    </div>
  );
};

export default SearchBar;