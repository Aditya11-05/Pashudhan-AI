import React, { useState } from 'react';
import { Play, Square, Trash2, Download, RefreshCw, AlertTriangle } from 'lucide-react';

const QuickActionsPanel = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [showEmergencyConfirm, setShowEmergencyConfirm] = useState(false);

  const handleBatchProcessing = () => {
    setIsProcessing(true);
    console.log('Starting batch processing...');
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
    }, 3000);
  };

  const handleQueueClear = () => {
    console.log('Clearing queue...');
  };

  const handleEmergencyStop = () => {
    setShowEmergencyConfirm(false);
    console.log('Emergency stop activated!');
  };

  const handleDataExport = (type) => {
    console.log(`Exporting ${type}...`);
  };

  const quickActions = [
    {
      title: 'Batch Processing',
      description: 'Start processing all queued images',
      icon: Play,
      action: handleBatchProcessing,
      disabled: isProcessing,
      className: 'bg-green-600 hover:bg-green-700 text-white',
      loadingText: 'Processing...'
    },
    {
      title: 'Clear Queue',
      description: 'Remove all pending jobs from queue',
      icon: Trash2,
      action: handleQueueClear,
      disabled: false,
      className: 'bg-yellow-600 hover:bg-yellow-700 text-white'
    },
    {
      title: 'Emergency Stop',
      description: 'Immediately halt all processing',
      icon: Square,
      action: () => setShowEmergencyConfirm(true),
      disabled: false,
      className: 'bg-red-600 hover:bg-red-700 text-white'
    },
    {
      title: 'Refresh Status',
      description: 'Update all system metrics',
      icon: RefreshCw,
      action: () => console.log('Refreshing status...'),
      disabled: false,
      className: 'bg-blue-600 hover:bg-blue-700 text-white'
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
        <p className="text-sm text-gray-600 mt-1">Bulk operations and system controls</p>
      </div>

      <div className="p-4">
        {/* Quick Action Buttons */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {quickActions?.map((action, index) => {
            const IconComponent = action?.icon;
            return (
              <button
                key={index}
                onClick={action?.action}
                disabled={action?.disabled}
                className={`p-4 rounded-lg transition-all duration-200 ${action?.className} ${
                  action?.disabled ? 'opacity-50 cursor-not-allowed' : 'transform hover:scale-105'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <IconComponent className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">
                      {action?.disabled && action?.loadingText ? action?.loadingText : action?.title}
                    </div>
                    <div className="text-sm opacity-90">{action?.description}</div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Data Export Section */}
        <div className="border-t border-gray-200 pt-4">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">Data Export</h4>
          <div className="space-y-2">
            <button
              onClick={() => handleDataExport('processing-report')}
              className="w-full flex items-center justify-between p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <Download className="w-4 h-4 text-gray-600" />
                <span className="text-sm text-gray-900">Processing Reports</span>
              </div>
              <span className="text-xs text-gray-500">CSV, PDF</span>
            </button>

            <button
              onClick={() => handleDataExport('system-logs')}
              className="w-full flex items-center justify-between p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <Download className="w-4 h-4 text-gray-600" />
                <span className="text-sm text-gray-900">System Logs</span>
              </div>
              <span className="text-xs text-gray-500">JSON, TXT</span>
            </button>
          </div>
        </div>

        {/* System Status Summary */}
        <div className="border-t border-gray-200 pt-4 mt-4">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">System Status</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-lg font-bold text-green-600">98.7%</div>
              <div className="text-xs text-gray-600">Uptime</div>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-lg font-bold text-blue-600">2.1s</div>
              <div className="text-xs text-gray-600">Avg Response</div>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Stop Confirmation Modal */}
      {showEmergencyConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm mx-4">
            <div className="flex items-center space-x-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-red-600" />
              <h3 className="text-lg font-semibold text-gray-900">Emergency Stop</h3>
            </div>
            
            <p className="text-sm text-gray-600 mb-6">
              This will immediately halt all processing operations. Are you sure you want to continue?
            </p>
            
            <div className="flex space-x-3">
              <button
                onClick={handleEmergencyStop}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
              >
                Confirm Stop
              </button>
              <button
                onClick={() => setShowEmergencyConfirm(false)}
                className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickActionsPanel;