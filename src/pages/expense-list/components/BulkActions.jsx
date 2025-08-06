import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const BulkActions = ({ selectedCount, onBulkDelete, onBulkExport, onBulkCategoryChange, onClearSelection, categories }) => {
  const [showCategoryChange, setShowCategoryChange] = useState(false);
  const [newCategory, setNewCategory] = useState('');

  const categoryOptions = categories?.map(cat => ({ value: cat, label: cat }));

  const handleCategoryChange = () => {
    if (newCategory) {
      onBulkCategoryChange(newCategory);
      setNewCategory('');
      setShowCategoryChange(false);
    }
  };

  if (selectedCount === 0) return null;

  return (
    <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-3 sm:space-y-0">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Icon name="CheckCircle" size={20} className="text-primary" />
            <span className="text-sm font-medium text-foreground">
              {selectedCount} expense{selectedCount > 1 ? 's' : ''} selected
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearSelection}
            iconName="X"
            iconSize={16}
          >
            Clear
          </Button>
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          {/* Category Change */}
          {showCategoryChange ? (
            <div className="flex items-center space-x-2 flex-1 sm:flex-none">
              <Select
                options={categoryOptions}
                value={newCategory}
                onChange={setNewCategory}
                placeholder="Select category"
                className="w-40"
              />
              <Button
                variant="default"
                size="sm"
                onClick={handleCategoryChange}
                disabled={!newCategory}
              >
                Apply
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowCategoryChange(false)}
                iconName="X"
                iconSize={16}
              />
            </div>
          ) : (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCategoryChange(true)}
                iconName="Tag"
                iconSize={16}
              >
                Change Category
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onBulkExport}
                iconName="Download"
                iconSize={16}
              >
                Export
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={onBulkDelete}
                iconName="Trash2"
                iconSize={16}
              >
                Delete
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default BulkActions;