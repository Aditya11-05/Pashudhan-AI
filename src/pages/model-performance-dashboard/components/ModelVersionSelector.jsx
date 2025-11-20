import React, { useState } from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ModelVersionSelector = ({ selectedVersion, onVersionChange, selectedPeriod, onPeriodChange, isComparisonMode, onToggleComparison }) => {
  const modelVersions = [
    { value: 'v2.1', label: 'Model v2.1 (Current)', description: 'Latest production model' },
    { value: 'v2.0', label: 'Model v2.0', description: 'Previous stable version' },
    { value: 'v1.9', label: 'Model v1.9', description: 'Legacy version' },
    { value: 'v1.8', label: 'Model v1.8', description: 'Archived version' }
  ];

  const periodOptions = [
    { value: 'hourly', label: 'Last 24 Hours', description: 'Hourly aggregation' },
    { value: 'daily', label: 'Last 7 Days', description: 'Daily aggregation' },
    { value: 'weekly', label: 'Last 4 Weeks', description: 'Weekly aggregation' },
    { value: 'monthly', label: 'Last 6 Months', description: 'Monthly aggregation' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="min-w-0 flex-1">
            <Select
              label="Model Version"
              options={modelVersions}
              value={selectedVersion}
              onChange={onVersionChange}
              className="w-full"
            />
          </div>
          
          <div className="min-w-0 flex-1">
            <Select
              label="Time Period"
              options={periodOptions}
              value={selectedPeriod}
              onChange={onPeriodChange}
              className="w-full"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant={isComparisonMode ? "default" : "outline"}
            onClick={onToggleComparison}
            iconName="GitCompare"
            iconPosition="left"
            size="sm"
          >
            A/B Compare
          </Button>
          
          <Button
            variant="outline"
            iconName="RefreshCw"
            iconPosition="left"
            size="sm"
          >
            Refresh
          </Button>
        </div>
      </div>

      {isComparisonMode && (
        <div className="mt-4 p-3 bg-accent/10 border border-accent/20 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Info" size={16} className="text-accent" />
            <span className="text-sm font-medium text-accent">Comparison Mode Active</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Comparing {selectedVersion} with previous version. Charts will show side-by-side performance metrics.
          </p>
        </div>
      )}
    </div>
  );
};

export default ModelVersionSelector;