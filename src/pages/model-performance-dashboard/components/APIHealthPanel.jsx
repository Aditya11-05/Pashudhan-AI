import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const APIHealthPanel = ({ healthData }) => {
  const [expandedError, setExpandedError] = useState(null);

  const healthMetrics = [
    {
      label: 'Request Success Rate',
      value: `${healthData?.successRate}%`,
      status: healthData?.successRate >= 99 ? 'success' : healthData?.successRate >= 95 ? 'warning' : 'error',
      icon: 'CheckCircle'
    },
    {
      label: 'Average Response Time',
      value: `${healthData?.avgResponseTime}ms`,
      status: healthData?.avgResponseTime <= 200 ? 'success' : healthData?.avgResponseTime <= 500 ? 'warning' : 'error',
      icon: 'Clock'
    },
    {
      label: 'Rate Limit Usage',
      value: `${healthData?.rateLimitUsage}%`,
      status: healthData?.rateLimitUsage <= 70 ? 'success' : healthData?.rateLimitUsage <= 90 ? 'warning' : 'error',
      icon: 'Gauge'
    },
    {
      label: 'Active Connections',
      value: healthData?.activeConnections,
      status: 'success',
      icon: 'Wifi'
    }
  ];

  const recentErrors = [
    {
      id: 1,
      timestamp: '2025-01-19 14:05:23',
      type: 'Rate Limit',
      message: 'API rate limit exceeded for endpoint /predict',
      severity: 'warning',
      count: 3
    },
    {
      id: 2,
      timestamp: '2025-01-19 13:58:15',
      type: 'Timeout',
      message: 'Request timeout after 30s for large image batch',
      severity: 'error',
      count: 1
    },
    {
      id: 3,
      timestamp: '2025-01-19 13:45:02',
      type: 'Authentication',
      message: 'Invalid API key provided in request header',
      severity: 'error',
      count: 2
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusBgColor = (status) => {
    switch (status) {
      case 'success': return 'bg-success/10';
      case 'warning': return 'bg-warning/10';
      case 'error': return 'bg-error/10';
      default: return 'bg-muted/10';
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'error': return 'text-error';
      case 'warning': return 'text-warning';
      case 'info': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="space-y-4">
      {/* API Health Metrics */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">API Health Status</h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm text-success font-medium">Online</span>
          </div>
        </div>

        <div className="space-y-3">
          {healthMetrics?.map((metric, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${getStatusBgColor(metric?.status)}`}>
                  <Icon name={metric?.icon} size={16} className={getStatusColor(metric?.status)} />
                </div>
                <span className="text-sm font-medium text-foreground">{metric?.label}</span>
              </div>
              <span className={`text-sm font-bold ${getStatusColor(metric?.status)}`}>
                {metric?.value}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Last updated: 2 minutes ago</span>
            <Button variant="ghost" size="sm" iconName="RefreshCw" iconPosition="left">
              Refresh
            </Button>
          </div>
        </div>
      </div>
      {/* Error Logs */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Recent Errors</h3>
          <Button variant="outline" size="sm" iconName="ExternalLink" iconPosition="left">
            View All Logs
          </Button>
        </div>

        <div className="space-y-2">
          {recentErrors?.map((error) => (
            <div key={error?.id} className="border border-border rounded-lg p-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon 
                      name={error?.severity === 'error' ? 'XCircle' : 'AlertTriangle'} 
                      size={16} 
                      className={getSeverityColor(error?.severity)} 
                    />
                    <span className="text-sm font-medium text-foreground">{error?.type}</span>
                    {error?.count > 1 && (
                      <span className="px-2 py-0.5 bg-muted rounded-full text-xs text-muted-foreground">
                        {error?.count}x
                      </span>
                    )}
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-2">{error?.message}</p>
                  
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span>{error?.timestamp}</span>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setExpandedError(expandedError === error?.id ? null : error?.id)}
                  iconName={expandedError === error?.id ? "ChevronUp" : "ChevronDown"}
                />
              </div>

              {expandedError === error?.id && (
                <div className="mt-3 pt-3 border-t border-border">
                  <div className="bg-muted/50 rounded-lg p-3">
                    <h4 className="text-sm font-medium text-foreground mb-2">Error Details</h4>
                    <div className="space-y-1 text-xs text-muted-foreground font-mono">
                      <div>Request ID: req_1234567890</div>
                      <div>Endpoint: /api/v1/predict</div>
                      <div>User Agent: CattleAnalytics/2.1.0</div>
                      <div>IP Address: 192.168.1.100</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Rate Limiting Status */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="text-lg font-semibold text-foreground mb-4">Rate Limiting Status</h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Requests Used</span>
            <span className="text-sm font-medium text-foreground">2,847 / 5,000</span>
          </div>
          
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300" 
              style={{ width: `${(2847 / 5000) * 100}%` }}
            />
          </div>
          
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Resets in: 2h 13m</span>
            <span>Burst limit: 100/min</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default APIHealthPanel;