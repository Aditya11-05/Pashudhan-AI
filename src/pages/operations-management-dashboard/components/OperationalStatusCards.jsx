import React from 'react';
import { Play, Clock, AlertTriangle, TrendingUp } from 'lucide-react';

const OperationalStatusCards = ({ processingMode }) => {
  const statusData = [
    {
      title: 'Active Processing Jobs',
      value: '12',
      subtitle: '3 cattle, 9 buffalo',
      icon: Play,
      status: 'active',
      progress: 75
    },
    {
      title: 'Pending Image Queue',
      value: '287',
      subtitle: 'Avg wait: 2.3 min',
      icon: Clock,
      status: 'warning',
      progress: 65
    },
    {
      title: 'System Alerts',
      value: '3',
      subtitle: '1 critical, 2 warnings',
      icon: AlertTriangle,
      status: 'critical',
      progress: null
    },
    {
      title: 'Daily Throughput',
      value: '1,847',
      subtitle: 'Target: 2,000 (+8.3%)',
      icon: TrendingUp,
      status: 'success',
      progress: 92.3
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'border-blue-200 bg-blue-50';
      case 'warning':
        return 'border-yellow-200 bg-yellow-50';
      case 'critical':
        return 'border-red-200 bg-red-50';
      case 'success':
        return 'border-green-200 bg-green-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  const getProgressColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-blue-500';
      case 'warning':
        return 'bg-yellow-500';
      case 'critical':
        return 'bg-red-500';
      case 'success':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getIconColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-blue-600';
      case 'warning':
        return 'text-yellow-600';
      case 'critical':
        return 'text-red-600';
      case 'success':
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="grid grid-cols-4 gap-4">
      {statusData?.map((item, index) => {
        const IconComponent = item?.icon;
        return (
          <div
            key={index}
            className={`p-6 rounded-lg border-2 ${getStatusColor(item?.status)} transition-all hover:shadow-md`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <IconComponent className={`w-5 h-5 ${getIconColor(item?.status)}`} />
                  <h3 className="font-medium text-gray-900 text-sm">{item?.title}</h3>
                </div>
                
                <div className="mb-2">
                  <div className="text-2xl font-bold text-gray-900">{item?.value}</div>
                  <div className="text-sm text-gray-600">{item?.subtitle}</div>
                </div>

                {/* Progress Bar */}
                {item?.progress !== null && (
                  <div className="mt-3">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{item?.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${getProgressColor(item?.status)} transition-all duration-300`}
                        style={{ width: `${item?.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Processing Mode Indicator */}
            {processingMode && (
              <div className="mt-4 pt-3 border-t border-gray-200">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Mode:</span>
                  <span className={`font-medium ${processingMode === 'Auto' ? 'text-green-600' : 'text-orange-600'}`}>
                    {processingMode}
                  </span>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default OperationalStatusCards;