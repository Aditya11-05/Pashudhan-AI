import React from 'react';
import Icon from '../../../components/AppIcon';

const PerformanceKPICards = ({ kpiData }) => {
  const getStatusColor = (value, thresholds) => {
    if (value >= thresholds?.excellent) return 'text-success';
    if (value >= thresholds?.good) return 'text-warning';
    return 'text-error';
  };

  const getStatusBgColor = (value, thresholds) => {
    if (value >= thresholds?.excellent) return 'bg-success/10 border-success/20';
    if (value >= thresholds?.good) return 'bg-warning/10 border-warning/20';
    return 'bg-error/10 border-error/20';
  };

  const kpiCards = [
    {
      title: 'Model Accuracy',
      value: `${kpiData?.accuracy}%`,
      change: '+2.3%',
      trend: 'up',
      icon: 'Target',
      thresholds: { excellent: 90, good: 80 },
      description: 'Overall breed classification accuracy'
    },
    {
      title: 'API Response Time',
      value: `${kpiData?.responseTime}ms`,
      change: '-15ms',
      trend: 'down',
      icon: 'Zap',
      thresholds: { excellent: 200, good: 500 },
      description: 'Average API response latency',
      isReversed: true
    },
    {
      title: 'False Positive Rate',
      value: `${kpiData?.falsePositiveRate}%`,
      change: '-0.8%',
      trend: 'down',
      icon: 'AlertTriangle',
      thresholds: { excellent: 5, good: 10 },
      description: 'Incorrect positive classifications',
      isReversed: true
    },
    {
      title: 'Processing Throughput',
      value: `${kpiData?.throughput}/min`,
      change: '+12/min',
      trend: 'up',
      icon: 'Activity',
      thresholds: { excellent: 100, good: 50 },
      description: 'Images processed per minute'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      {kpiCards?.map((kpi, index) => {
        const numericValue = parseFloat(kpi?.value);
        const statusColor = kpi?.isReversed 
          ? (numericValue <= kpi?.thresholds?.excellent ? 'text-success' : 
             numericValue <= kpi?.thresholds?.good ? 'text-warning' : 'text-error')
          : getStatusColor(numericValue, kpi?.thresholds);
        
        const statusBgColor = kpi?.isReversed
          ? (numericValue <= kpi?.thresholds?.excellent ? 'bg-success/10 border-success/20' : 
             numericValue <= kpi?.thresholds?.good ? 'bg-warning/10 border-warning/20' : 'bg-error/10 border-error/20')
          : getStatusBgColor(numericValue, kpi?.thresholds);

        return (
          <div key={index} className={`bg-card border rounded-lg p-4 ${statusBgColor}`}>
            <div className="flex items-center justify-between mb-2">
              <div className={`p-2 rounded-lg ${statusColor === 'text-success' ? 'bg-success/20' : statusColor === 'text-warning' ? 'bg-warning/20' : 'bg-error/20'}`}>
                <Icon name={kpi?.icon} size={20} className={statusColor} />
              </div>
              <div className="flex items-center gap-1">
                <Icon 
                  name={kpi?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} 
                  size={16} 
                  className={kpi?.trend === 'up' ? 'text-success' : 'text-error'} 
                />
                <span className={`text-xs font-medium ${kpi?.trend === 'up' ? 'text-success' : 'text-error'}`}>
                  {kpi?.change}
                </span>
              </div>
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-medium text-muted-foreground">{kpi?.title}</h3>
              <p className={`text-2xl font-bold ${statusColor}`}>{kpi?.value}</p>
              <p className="text-xs text-muted-foreground">{kpi?.description}</p>
            </div>
            {/* Alert indicator for critical values */}
            {((kpi?.isReversed && numericValue > kpi?.thresholds?.good) || 
              (!kpi?.isReversed && numericValue < kpi?.thresholds?.good)) && (
              <div className="mt-2 flex items-center gap-1 text-xs text-error">
                <Icon name="AlertCircle" size={12} />
                <span>Below threshold</span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default PerformanceKPICards;