import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReceiptUpload = ({ receipt, onReceiptChange, error }) => {
  const [dragOver, setDragOver] = useState(false);

  const handleFileSelect = (file) => {
    if (!file) return;

    // Validate file size (5MB limit)
    if (file?.size > 5 * 1024 * 1024) {
      onReceiptChange(null, 'File size must be less than 5MB');
      return;
    }

    // Validate file type
    if (!file?.type?.startsWith('image/')) {
      onReceiptChange(null, 'Please select an image file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      onReceiptChange({
        file: file,
        preview: e?.target?.result,
        name: file?.name,
        size: file?.size
      });
    };
    reader?.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    setDragOver(false);
    
    const files = e?.dataTransfer?.files;
    if (files?.length > 0) {
      handleFileSelect(files?.[0]);
    }
  };

  const handleDragOver = (e) => {
    e?.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e?.preventDefault();
    setDragOver(false);
  };

  const handleFileInput = (e) => {
    const file = e?.target?.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const removeReceipt = () => {
    onReceiptChange(null);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-foreground">
        Receipt (Optional)
      </label>
      {receipt ? (
        <div className="border border-border rounded-lg p-4">
          <div className="flex items-start space-x-4">
            {/* Receipt Preview */}
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden">
                <img
                  src={receipt?.preview}
                  alt="Receipt preview"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            {/* Receipt Info */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {receipt?.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatFileSize(receipt?.size)}
              </p>
              <div className="flex items-center space-x-2 mt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() => window.open(receipt?.preview, '_blank')}
                >
                  <Icon name="Eye" size={14} className="mr-1" />
                  View
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  onClick={removeReceipt}
                >
                  <Icon name="Trash2" size={14} className="mr-1" />
                  Remove
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
            dragOver
              ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <div className="space-y-3">
            <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto">
              <Icon name="Upload" size={24} className="text-muted-foreground" />
            </div>
            
            <div>
              <p className="text-sm font-medium text-foreground">
                Upload receipt image
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Drag and drop or click to browse
              </p>
              <p className="text-xs text-muted-foreground">
                PNG, JPG up to 5MB
              </p>
            </div>
            
            <input
              type="file"
              accept="image/*"
              onChange={handleFileInput}
              className="hidden"
              id="receipt-upload"
            />
            
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => document.getElementById('receipt-upload')?.click()}
            >
              <Icon name="Upload" size={16} className="mr-2" />
              Choose File
            </Button>
          </div>
        </div>
      )}
      {error && (
        <p className="text-sm text-error">{error}</p>
      )}
    </div>
  );
};

export default ReceiptUpload;