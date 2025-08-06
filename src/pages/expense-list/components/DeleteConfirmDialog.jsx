import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeleteConfirmDialog = ({ isOpen, onClose, onConfirm, expenseCount = 1, isBulk = false }) => {
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-25 z-50" onClick={onClose} />
      <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
        <div className="bg-card border border-border rounded-lg shadow-modal max-w-md w-full">
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-error/10 rounded-full flex items-center justify-center">
                <Icon name="AlertTriangle" size={20} className="text-error" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {isBulk ? 'Delete Multiple Expenses' : 'Delete Expense'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  This action cannot be undone
                </p>
              </div>
            </div>
            
            <p className="text-muted-foreground mb-6">
              {isBulk 
                ? `Are you sure you want to delete ${expenseCount} selected expenses? This will permanently remove them from your records.`
                : 'Are you sure you want to delete this expense? This will permanently remove it from your records.'
              }
            </p>

            <div className="flex items-center justify-end space-x-3">
              <Button
                variant="outline"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={onConfirm}
                iconName="Trash2"
                iconSize={16}
              >
                {isBulk ? `Delete ${expenseCount} Expenses` : 'Delete Expense'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DeleteConfirmDialog;