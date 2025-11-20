import React, { useState } from 'react';
import Header from '/src/components/ui/Header';
import OperationalStatusCards from './components/OperationalStatusCards';
import ProcessingQueueTable from './components/ProcessingQueueTable';
import AlertManagementPanel from './components/AlertManagementPanel';
import SystemsResourceMonitor from "./components/SystemsResourceMonitor";
import QuickActionsPanel from './components/QuickActionsPanel';

const OperationsManagementDashboard = () => {
  const [processingMode, setProcessingMode] = useState('Auto');
  const [selectedFarmLocation, setSelectedFarmLocation] = useState('Farm A - North Sector');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Farm Location Selector and Processing Mode Toggle */}
      <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <h1 className="text-2xl font-bold text-gray-900">Operations Management Dashboard</h1>
            
            {/* Farm Location Selector */}
            <div className="flex items-center space-x-2">
              <label className="text-sm font-medium text-gray-700">Location:</label>
              <select 
                value={selectedFarmLocation}
                onChange={(e) => setSelectedFarmLocation(e?.target?.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Farm A - North Sector">Farm A - North Sector</option>
                <option value="Farm B - South Sector">Farm B - South Sector</option>
                <option value="Farm C - East Sector">Farm C - East Sector</option>
                <option value="All Locations">All Locations</option>
              </select>
            </div>
          </div>

          {/* Processing Mode Toggle and System Health */}
          <div className="flex items-center space-x-6">
            {/* Processing Mode Toggle */}
            <div className="flex items-center space-x-2">
              <label className="text-sm font-medium text-gray-700">Mode:</label>
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setProcessingMode('Auto')}
                  className={`px-4 py-2 text-sm rounded-md transition-colors ${
                    processingMode === 'Auto' ?'bg-blue-600 text-white' :'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Auto
                </button>
                <button
                  onClick={() => setProcessingMode('Manual')}
                  className={`px-4 py-2 text-sm rounded-md transition-colors ${
                    processingMode === 'Manual' ?'bg-blue-600 text-white' :'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Manual
                </button>
              </div>
            </div>

            {/* System Health Indicators */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-700">API Online</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-700">Storage OK</span>
              </div>
              <button className="text-sm text-blue-600 hover:text-blue-800 underline">
                Diagnostics
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Main Dashboard Content */}
      <div className="p-6">
        {/* Operational Status Cards Row */}
        <OperationalStatusCards processingMode={processingMode} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-12 gap-6 mt-6">
          {/* Left Section - Processing Queue (8 cols) */}
          <div className="col-span-8 space-y-6">
            <ProcessingQueueTable processingMode={processingMode} />
            
            {/* Quick Actions Panel */}
            <QuickActionsPanel />
          </div>

          {/* Right Sidebar (4 cols) */}
          <div className="col-span-4 space-y-6">
            <AlertManagementPanel />
            <SystemResourceMonitor />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OperationsManagementDashboard;