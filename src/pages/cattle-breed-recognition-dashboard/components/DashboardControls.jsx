import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const DashboardControls = ({ 
  confidenceThreshold, 
  onConfidenceChange, 
  dateRange, 
  onDateRangeChange, 
  autoRefresh, 
  onAutoRefreshChange,
  onExport,
  onImageCapture
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const dateRangeOptions = [
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const autoRefreshOptions = [
    { value: 'off', label: 'Off' },
    { value: '30', label: '30 seconds' },
    { value: '60', label: '1 minute' },
    { value: '120', label: '2 minutes' },
    { value: '300', label: '5 minutes' }
  ];

  const handleConfidenceChange = (e) => {
    onConfidenceChange(parseInt(e?.target?.value));
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-agricultural mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Settings" size={16} color="var(--color-primary)" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Dashboard Controls</h3>
              <p className="text-sm text-muted-foreground">Configure monitoring parameters</p>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center space-x-6">
            {/* Confidence Threshold Slider */}
            <div className="flex items-center space-x-3">
              <label className="text-sm font-medium text-foreground">Confidence:</label>
              <div className="flex items-center space-x-2">
                <input
                  type="range"
                  min="50"
                  max="95"
                  step="5"
                  value={confidenceThreshold}
                  onChange={handleConfidenceChange}
                  className="w-24 h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                />
                <span className="text-sm font-medium text-primary min-w-[3rem]">
                  {confidenceThreshold}%
                </span>
              </div>
            </div>

            {/* Date Range Selector */}
            <div className="w-40">
              <Select
                options={dateRangeOptions}
                value={dateRange}
                onChange={onDateRangeChange}
                placeholder="Select range"
              />
            </div>

            {/* Auto Refresh */}
            <div className="w-32">
              <Select
                options={autoRefreshOptions}
                value={autoRefresh}
                onChange={onAutoRefreshChange}
                placeholder="Auto refresh"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Connection Status */}
          <div className="hidden md:flex items-center space-x-2 px-3 py-1 bg-success/10 rounded-full">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span className="text-xs font-medium text-success">Connected</span>
          </div>

          {/* Image Capture Button */}
          <Button 
            variant="default" 
            size="sm" 
            onClick={onImageCapture}
            iconName="Camera"
            iconPosition="left"
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            Analyze Image
          </Button>

          {/* Export Button */}
          <Button variant="outline" size="sm" onClick={onExport} iconName="Download" iconPosition="left">
            Export
          </Button>

          {/* Mobile Toggle */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          >
          </Button>
        </div>
      </div>

      {/* Mobile Expanded Controls */}
      {isExpanded && (
        <div className="lg:hidden mt-4 pt-4 border-t border-border space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Confidence Threshold */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Confidence Threshold: {confidenceThreshold}%
              </label>
              <input
                type="range"
                min="50"
                max="95"
                step="5"
                value={confidenceThreshold}
                onChange={handleConfidenceChange}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
              />
            </div>

            {/* Date Range */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Date Range</label>
              <Select
                options={dateRangeOptions}
                value={dateRange}
                onChange={onDateRangeChange}
                placeholder="Select range"
              />
            </div>

            {/* Auto Refresh */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Auto Refresh</label>
              <Select
                options={autoRefreshOptions}
                value={autoRefresh}
                onChange={onAutoRefreshChange}
                placeholder="Auto refresh"
              />
            </div>

            {/* Connection Status */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Status</label>
              <div className="flex items-center space-x-2 px-3 py-2 bg-success/10 rounded-lg">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                <span className="text-sm font-medium text-success">System Connected</span>
              </div>
            </div>

            {/* Mobile Actions */}
            <div className="sm:col-span-2 flex space-x-2">
              <Button 
                variant="default" 
                size="sm" 
                onClick={onImageCapture}
                iconName="Camera"
                iconPosition="left"
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Analyze Image
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={onExport} 
                iconName="Download" 
                iconPosition="left"
                className="flex-1"
              >
                Export
              </Button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: var(--color-primary);
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        .slider::-moz-range-thumb {
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: var(--color-primary);
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </div>
  );
};

export default DashboardControls;