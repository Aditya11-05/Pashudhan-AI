import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area } from 'recharts';
import { Server, Database, Zap, AlertTriangle } from 'lucide-react';

const SystemResourceMonitor = () => {
  // Sample data for charts
  const apiUsageData = [
    { time: '09:00', requests: 245, limit: 1000 },
    { time: '09:15', requests: 312, limit: 1000 },
    { time: '09:30', requests: 428, limit: 1000 },
    { time: '09:45', requests: 567, limit: 1000 },
    { time: '10:00', requests: 623, limit: 1000 },
    { time: '10:15', requests: 789, limit: 1000 },
    { time: '10:30', requests: 856, limit: 1000 }
  ];

  const performanceData = [
    { time: '09:00', processingTime: 2.1, throughput: 145 },
    { time: '09:15', processingTime: 1.8, throughput: 167 },
    { time: '09:30', processingTime: 2.3, throughput: 132 },
    { time: '09:45', processingTime: 1.9, throughput: 156 },
    { time: '10:00', processingTime: 2.0, throughput: 149 },
    { time: '10:15', processingTime: 2.4, throughput: 128 },
    { time: '10:30', processingTime: 1.7, throughput: 172 }
  ];

  const resourceMetrics = [
    {
      title: 'API Usage',
      current: 856,
      limit: 1000,
      percentage: 85.6,
      unit: 'req/hr',
      icon: Server,
      status: 'warning'
    },
    {
      title: 'Storage',
      current: 2.8,
      limit: 5.0,
      percentage: 56,
      unit: 'TB',
      icon: Database,
      status: 'normal'
    },
    {
      title: 'Processing Power',
      current: 74,
      limit: 100,
      percentage: 74,
      unit: '%',
      icon: Zap,
      status: 'normal'
    }
  ];

  const getStatusColor = (status, percentage) => {
    if (status === 'warning' || percentage > 80) {
      return 'text-yellow-600 bg-yellow-100';
    } else if (percentage > 90) {
      return 'text-red-600 bg-red-100';
    }
    return 'text-green-600 bg-green-100';
  };

  const getProgressBarColor = (percentage) => {
    if (percentage > 90) return 'bg-red-500';
    if (percentage > 80) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">System Resource Monitor</h3>
        <p className="text-sm text-gray-600 mt-1">Real-time system performance tracking</p>
      </div>

      <div className="p-4 space-y-6">
        {/* Resource Metrics Cards */}
        <div className="space-y-3">
          {resourceMetrics?.map((metric, index) => {
            const IconComponent = metric?.icon;
            return (
              <div key={index} className="p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <IconComponent className="w-4 h-4 text-gray-600" />
                    <span className="text-sm font-medium text-gray-900">{metric?.title}</span>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(metric?.status, metric?.percentage)}`}>
                    {metric?.percentage > 90 ? 'Critical' : metric?.percentage > 80 ? 'Warning' : 'Normal'}
                  </span>
                </div>
                
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-bold text-gray-900">
                    {metric?.current} {metric?.unit}
                  </span>
                  <span className="text-sm text-gray-600">
                    / {metric?.limit} {metric?.unit}
                  </span>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${getProgressBarColor(metric?.percentage)}`}
                    style={{ width: `${metric?.percentage}%` }}
                  ></div>
                </div>
                
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>{metric?.percentage}% used</span>
                  {metric?.percentage > 80 && (
                    <div className="flex items-center space-x-1 text-yellow-600">
                      <AlertTriangle className="w-3 h-3" />
                      <span>Threshold warning</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* API Usage Chart */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">API Usage Trend</h4>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={apiUsageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="time" 
                  tick={{ fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#f9fafb',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px',
                    fontSize: '12px'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="requests"
                  stroke="#3b82f6"
                  fill="#dbeafe"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="limit"
                  stroke="#ef4444"
                  strokeDasharray="5 5"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance Chart */}
        <div>
          <h4 className="text-sm font-medium text-gray-900 mb-3">Processing Performance</h4>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="time" 
                  tick={{ fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  tick={{ fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#f9fafb',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px',
                    fontSize: '12px'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="processingTime"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="throughput"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gray-200">
          <div className="text-center">
            <div className="text-lg font-bold text-blue-600">1.9s</div>
            <div className="text-xs text-gray-600">Avg Processing Time</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-green-600">156</div>
            <div className="text-xs text-gray-600">Images/Min</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemResourceMonitor;