import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ExportPanel = ({ onExport, isExporting = false }) => {
  const [exportFormat, setExportFormat] = useState('pdf');
  const [exportRange, setExportRange] = useState('current');

  const formatOptions = [
    { value: 'pdf', label: 'PDF Report' },
    { value: 'csv', label: 'CSV Data' },
    { value: 'excel', label: 'Excel Spreadsheet' }
  ];

  const rangeOptions = [
    { value: 'current', label: 'Current View' },
    { value: 'all', label: 'All Data' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const handleExport = () => {
    onExport({
      format: exportFormat,
      range: exportRange,
      timestamp: new Date()?.toISOString()
    });
  };

  const getExportIcon = () => {
    switch (exportFormat) {
      case 'pdf':
        return 'FileText';
      case 'csv':
        return 'Table';
      case 'excel':
        return 'Sheet';
      default:
        return 'Download';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex items-center space-x-2">
          <Icon name="Download" size={20} className="text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">Export Data:</span>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 flex-1">
          <Select
            options={formatOptions}
            value={exportFormat}
            onChange={setExportFormat}
            placeholder="Select format"
            className="w-full sm:w-40"
          />

          <Select
            options={rangeOptions}
            value={exportRange}
            onChange={setExportRange}
            placeholder="Select range"
            className="w-full sm:w-40"
          />

          <Button
            variant="outline"
            onClick={handleExport}
            loading={isExporting}
            iconName={getExportIcon()}
            iconPosition="left"
            iconSize={16}
            className="w-full sm:w-auto"
          >
            {isExporting ? 'Exporting...' : 'Export'}
          </Button>
        </div>
      </div>

      {/* Export Info */}
      <div className="mt-3 p-3 bg-muted/30 rounded-md">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-muted-foreground mt-0.5" />
          <div className="text-xs text-muted-foreground">
            <p className="mb-1">
              <strong>PDF:</strong> Formatted report with charts and summaries
            </p>
            <p className="mb-1">
              <strong>CSV:</strong> Raw data for spreadsheet analysis
            </p>
            <p>
              <strong>Excel:</strong> Structured data with multiple sheets
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportPanel;