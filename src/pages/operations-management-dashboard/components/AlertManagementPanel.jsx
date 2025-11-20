import React, { useState } from 'react';
import { AlertTriangle, AlertCircle, Info, Check, Filter, Bell, BellOff } from 'lucide-react';

const AlertManagementPanel = () => {
  const [severityFilter, setSeverityFilter] = useState('all');
  const [audioAlerts, setAudioAlerts] = useState(true);

  const alerts = [
    {
      id: 'ALT001',
      severity: 'critical',
      title: 'Storage Capacity Warning',
      message: 'Storage usage at 94%. Consider archiving old data.',
      timestamp: '2 minutes ago',
      acknowledged: false,
      category: 'System'
    },
    {
      id: 'ALT002',
      severity: 'warning',
      title: 'Processing Delay',
      message: 'Queue processing 15% slower than average.',
      timestamp: '8 minutes ago',
      acknowledged: false,
      category: 'Performance'
    },
    {
      id: 'ALT003',
      severity: 'info',
      title: 'Model Update Available',
      message: 'New cattle recognition model v2.1.3 available.',
      timestamp: '1 hour ago',
      acknowledged: true,
      category: 'Update'
    },
    {
      id: 'ALT004',
      severity: 'warning',
      title: 'API Rate Limit',
      message: 'Approaching hourly API rate limit (85% used).',
      timestamp: '2 hours ago',
      acknowledged: false,
      category: 'API'
    }
  ];

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-yellow-600" />;
      case 'info':
        return <Info className="w-4 h-4 text-blue-600" />;
      default:
        return <Info className="w-4 h-4 text-gray-600" />;
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'border-l-red-500 bg-red-50';
      case 'warning':
        return 'border-l-yellow-500 bg-yellow-50';
      case 'info':
        return 'border-l-blue-500 bg-blue-50';
      default:
        return 'border-l-gray-500 bg-gray-50';
    }
  };

  const filteredAlerts = alerts?.filter(alert => 
    severityFilter === 'all' || alert?.severity === severityFilter
  );

  const handleAcknowledge = (alertId) => {
    console.log(`Acknowledging alert: ${alertId}`);
  };

  const handleEscalate = (alertId) => {
    console.log(`Escalating alert: ${alertId}`);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-semibold text-gray-900">Alert Management</h3>
          <button
            onClick={() => setAudioAlerts(!audioAlerts)}
            className={`p-2 rounded-md transition-colors ${
              audioAlerts 
                ? 'bg-blue-100 text-blue-600' :'bg-gray-100 text-gray-600'
            }`}
            title={audioAlerts ? 'Disable audio alerts' : 'Enable audio alerts'}
          >
            {audioAlerts ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
          </button>
        </div>

        {/* Severity Filter */}
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-500" />
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e?.target?.value)}
            className="px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Severity</option>
            <option value="critical">Critical</option>
            <option value="warning">Warning</option>
            <option value="info">Info</option>
          </select>
        </div>
      </div>
      {/* Alerts List */}
      <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
        {filteredAlerts?.length > 0 ? (
          filteredAlerts?.map((alert) => (
            <div
              key={alert?.id}
              className={`border-l-4 rounded-r-md p-3 ${getSeverityColor(alert?.severity)} ${
                alert?.acknowledged ? 'opacity-60' : ''
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-2 flex-1">
                  {getSeverityIcon(alert?.severity)}
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="text-sm font-medium text-gray-900">{alert?.title}</h4>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {alert?.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{alert?.message}</p>
                    <p className="text-xs text-gray-500">{alert?.timestamp}</p>
                  </div>
                </div>

                {alert?.acknowledged && (
                  <Check className="w-4 h-4 text-green-600 mt-1" />
                )}
              </div>

              {/* Alert Actions */}
              {!alert?.acknowledged && (
                <div className="flex items-center space-x-2 mt-3 pt-2 border-t border-gray-200">
                  <button
                    onClick={() => handleAcknowledge(alert?.id)}
                    className="px-3 py-1 text-xs bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
                  >
                    Acknowledge
                  </button>
                  {alert?.severity === 'critical' && (
                    <button
                      onClick={() => handleEscalate(alert?.id)}
                      className="px-3 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                    >
                      Escalate
                    </button>
                  )}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No alerts matching current filter</p>
          </div>
        )}
      </div>
      {/* Summary Footer */}
      <div className="p-4 border-t border-gray-200 bg-gray-50 rounded-b-lg">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-red-600">
              {alerts?.filter(a => a?.severity === 'critical' && !a?.acknowledged)?.length}
            </div>
            <div className="text-xs text-gray-600">Critical</div>
          </div>
          <div>
            <div className="text-lg font-bold text-yellow-600">
              {alerts?.filter(a => a?.severity === 'warning' && !a?.acknowledged)?.length}
            </div>
            <div className="text-xs text-gray-600">Warnings</div>
          </div>
          <div>
            <div className="text-lg font-bold text-green-600">
              {alerts?.filter(a => a?.acknowledged)?.length}
            </div>
            <div className="text-xs text-gray-600">Resolved</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertManagementPanel;