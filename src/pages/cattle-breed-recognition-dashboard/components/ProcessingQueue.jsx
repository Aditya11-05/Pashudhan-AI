import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProcessingQueue = ({ queueData, recentAlerts }) => {
  const [activeTab, setActiveTab] = useState('queue');

  const getStatusColor = (status) => {
    switch (status) {
      case 'processing': return 'text-warning';
      case 'completed': return 'text-success';
      case 'failed': return 'text-error';
      case 'queued': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'processing': return 'Loader2';
      case 'completed': return 'CheckCircle';
      case 'failed': return 'XCircle';
      case 'queued': return 'Clock';
      default: return 'Clock';
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-success';
    if (confidence >= 70) return 'text-warning';
    return 'text-error';
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'low_confidence': return 'AlertTriangle';
      case 'processing_error': return 'XCircle';
      case 'model_update': return 'RefreshCw';
      case 'system': return 'Info';
      default: return 'Bell';
    }
  };

  const getAlertColor = (type) => {
    switch (type) {
      case 'low_confidence': return 'text-warning';
      case 'processing_error': return 'text-error';
      case 'model_update': return 'text-success';
      case 'system': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-agricultural">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Live Processing</h3>
          <div className="flex items-center space-x-1 text-xs text-success">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span>Active</span>
          </div>
        </div>
        
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          <button
            onClick={() => setActiveTab('queue')}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-agricultural ${
              activeTab === 'queue' ?'bg-card text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            Queue ({queueData?.length})
          </button>
          <button
            onClick={() => setActiveTab('alerts')}
            className={`flex-1 px-3 py-2 text-sm font-medium rounded-md transition-agricultural ${
              activeTab === 'alerts' ?'bg-card text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
            }`}
          >
            Alerts ({recentAlerts?.length})
          </button>
        </div>
      </div>
      <div className="h-96 overflow-y-auto">
        {activeTab === 'queue' ? (
          <div className="p-4 space-y-3">
            {queueData?.map((item) => (
              <div key={item?.id} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                <div className="relative">
                  <Image
                    src={item?.imageUrl}
                    alt={`Cattle ${item?.id}`}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  {item?.status === 'processing' && (
                    <div className="absolute inset-0 bg-black/20 rounded-lg flex items-center justify-center">
                      <Icon name="Loader2" size={16} className="text-white animate-spin" />
                    </div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-foreground truncate">
                      {item?.filename}
                    </p>
                    <div className="flex items-center space-x-1">
                      <Icon 
                        name={getStatusIcon(item?.status)} 
                        size={14} 
                        className={`${getStatusColor(item?.status)} ${item?.status === 'processing' ? 'animate-spin' : ''}`} 
                      />
                    </div>
                  </div>
                  
                  {item?.status === 'completed' && (
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{item?.predictedBreed}</span>
                      <span className={`text-xs font-medium ${getConfidenceColor(item?.confidence)}`}>
                        {item?.confidence}%
                      </span>
                    </div>
                  )}
                  
                  {item?.status === 'processing' && (
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-muted rounded-full h-1">
                        <div 
                          className="bg-primary h-1 rounded-full transition-all duration-300"
                          style={{ width: `${item?.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">{item?.progress}%</span>
                    </div>
                  )}
                  
                  {item?.status === 'failed' && (
                    <p className="text-xs text-error">{item?.error}</p>
                  )}
                  
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(item.timestamp)?.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
            
            {queueData?.length === 0 && (
              <div className="text-center py-8">
                <Icon name="Image" size={32} className="text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No items in queue</p>
              </div>
            )}
          </div>
        ) : (
          <div className="p-4 space-y-3">
            {recentAlerts?.map((alert) => (
              <div key={alert?.id} className="flex items-start space-x-3 p-3 bg-muted/30 rounded-lg">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  alert?.type === 'low_confidence' ? 'bg-warning/10' :
                  alert?.type === 'processing_error' ? 'bg-error/10' :
                  alert?.type === 'model_update'? 'bg-success/10' : 'bg-primary/10'
                }`}>
                  <Icon 
                    name={getAlertIcon(alert?.type)} 
                    size={16} 
                    className={getAlertColor(alert?.type)} 
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{alert?.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{alert?.message}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {new Date(alert.timestamp)?.toLocaleString()}
                  </p>
                </div>
                
                {alert?.actionRequired && (
                  <Button variant="ghost" size="sm">
                    <Icon name="ExternalLink" size={14} />
                  </Button>
                )}
              </div>
            ))}
            
            {recentAlerts?.length === 0 && (
              <div className="text-center py-8">
                <Icon name="Bell" size={32} className="text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No recent alerts</p>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="p-4 border-t border-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Last updated: {new Date()?.toLocaleTimeString()}</span>
          <Button variant="ghost" size="sm" iconName="RefreshCw" iconPosition="left">
            Refresh
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProcessingQueue;