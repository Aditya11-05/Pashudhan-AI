import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DataQualityTracker = ({ qualityData }) => {
  const [activeTab, setActiveTab] = useState('quality');

  const imageQualityData = [
    { category: 'Excellent', count: 1247, percentage: 62.4, color: '#059669' },
    { category: 'Good', count: 543, percentage: 27.2, color: '#F4A460' },
    { category: 'Fair', count: 156, percentage: 7.8, color: '#D97706' },
    { category: 'Poor', count: 52, percentage: 2.6, color: '#DC2626' }
  ];

  const retrainingMetrics = [
    {
      metric: 'Accuracy Drop Threshold',
      current: '2.3%',
      threshold: '5.0%',
      status: 'good',
      description: 'Model performance degradation since last training'
    },
    {
      metric: 'New Data Volume',
      current: '1,247',
      threshold: '2,000',
      status: 'warning',
      description: 'Images collected since last model update'
    },
    {
      metric: 'Annotation Quality',
      current: '94.2%',
      threshold: '90.0%',
      status: 'good',
      description: 'Percentage of high-quality annotations'
    },
    {
      metric: 'Model Drift Score',
      current: '0.23',
      threshold: '0.50',
      status: 'good',
      description: 'Statistical measure of model performance drift'
    }
  ];

  const retrainingRecommendations = [
    {
      priority: 'high',
      title: 'Holstein Breed Accuracy Drop',
      description: 'Holstein classification accuracy dropped 3.2% in the last week. Recommend collecting more diverse Holstein images.',
      action: 'Collect 200+ Holstein images',
      timeline: '2-3 days'
    },
    {
      priority: 'medium',
      title: 'Lighting Condition Bias',
      description: 'Model shows reduced performance in low-light conditions. Add more varied lighting samples.',
      action: 'Enhance lighting diversity',
      timeline: '1 week'
    },
    {
      priority: 'low',
      title: 'Seasonal Pattern Update',
      description: 'Winter coat variations affecting recognition. Consider seasonal model variants.',
      action: 'Seasonal data collection',
      timeline: '2 weeks'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'good': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusBgColor = (status) => {
    switch (status) {
      case 'good': return 'bg-success/10';
      case 'warning': return 'bg-warning/10';
      case 'error': return 'bg-error/10';
      default: return 'bg-muted/10';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-error';
      case 'medium': return 'text-warning';
      case 'low': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  const getPriorityBgColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-error/10 border-error/20';
      case 'medium': return 'bg-warning/10 border-warning/20';
      case 'low': return 'bg-primary/10 border-primary/20';
      default: return 'bg-muted/10 border-border';
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-agricultural">
          <p className="font-medium text-foreground mb-1">{label}</p>
          <p className="text-sm text-muted-foreground">
            Count: <span className="font-medium text-foreground">{payload?.[0]?.value}</span>
          </p>
          <p className="text-sm text-muted-foreground">
            Percentage: <span className="font-medium text-foreground">{payload?.[0]?.payload?.percentage}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-muted/30 p-1 rounded-lg">
        <Button
          variant={activeTab === 'quality' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveTab('quality')}
          className="flex-1"
        >
          Image Quality
        </Button>
        <Button
          variant={activeTab === 'retraining' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setActiveTab('retraining')}
          className="flex-1"
        >
          Retraining
        </Button>
      </div>
      {activeTab === 'quality' && (
        <div className="space-y-6">
          {/* Image Quality Distribution */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Image Quality Assessment</h3>
                <p className="text-sm text-muted-foreground">
                  Distribution of image quality scores in training dataset
                </p>
              </div>
              <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
                Export Report
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Bar Chart */}
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={imageQualityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="category" stroke="var(--color-muted-foreground)" fontSize={12} />
                    <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                      {imageQualityData?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry?.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Pie Chart */}
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={imageQualityData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="count"
                    >
                      {imageQualityData?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry?.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Quality Metrics Summary */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              {imageQualityData?.map((item, index) => (
                <div key={index} className="text-center p-3 bg-muted/30 rounded-lg">
                  <div className="w-4 h-4 rounded-full mx-auto mb-2" style={{ backgroundColor: item?.color }}></div>
                  <div className="text-sm font-medium text-foreground">{item?.category}</div>
                  <div className="text-xs text-muted-foreground">{item?.count} images</div>
                  <div className="text-xs text-muted-foreground">{item?.percentage}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {activeTab === 'retraining' && (
        <div className="space-y-6">
          {/* Retraining Metrics */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Retraining Metrics</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {retrainingMetrics?.map((metric, index) => (
                <div key={index} className={`p-4 rounded-lg border ${getStatusBgColor(metric?.status)}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-foreground">{metric?.metric}</h4>
                    <Icon 
                      name={metric?.status === 'good' ? 'CheckCircle' : metric?.status === 'warning' ? 'AlertTriangle' : 'XCircle'} 
                      size={16} 
                      className={getStatusColor(metric?.status)} 
                    />
                  </div>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg font-bold text-foreground">{metric?.current}</span>
                    <span className="text-sm text-muted-foreground">/ {metric?.threshold}</span>
                  </div>
                  
                  <p className="text-xs text-muted-foreground">{metric?.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Retraining Recommendations */}
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Retraining Recommendations</h3>
              <Button variant="outline" size="sm" iconName="Settings" iconPosition="left">
                Configure Alerts
              </Button>
            </div>

            <div className="space-y-4">
              {retrainingRecommendations?.map((rec, index) => (
                <div key={index} className={`p-4 rounded-lg border ${getPriorityBgColor(rec?.priority)}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Icon 
                        name={rec?.priority === 'high' ? 'AlertCircle' : rec?.priority === 'medium' ? 'AlertTriangle' : 'Info'} 
                        size={16} 
                        className={getPriorityColor(rec?.priority)} 
                      />
                      <h4 className="text-sm font-semibold text-foreground">{rec?.title}</h4>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(rec?.priority)} ${getPriorityBgColor(rec?.priority)}`}>
                        {rec?.priority?.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-3">{rec?.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span><strong>Action:</strong> {rec?.action}</span>
                      <span><strong>Timeline:</strong> {rec?.timeline}</span>
                    </div>
                    
                    <Button variant="outline" size="sm">
                      Start Task
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Model Drift Detection */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Model Drift Detection</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="TrendingUp" size={16} className="text-success" />
                  <span className="text-sm font-medium text-success">Statistical Stability</span>
                </div>
                <div className="text-2xl font-bold text-success">98.7%</div>
                <p className="text-xs text-muted-foreground">Model predictions remain consistent</p>
              </div>
              
              <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="AlertTriangle" size={16} className="text-warning" />
                  <span className="text-sm font-medium text-warning">Data Distribution</span>
                </div>
                <div className="text-2xl font-bold text-warning">0.23</div>
                <p className="text-xs text-muted-foreground">Drift score within acceptable range</p>
              </div>
              
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="Clock" size={16} className="text-primary" />
                  <span className="text-sm font-medium text-primary">Next Check</span>
                </div>
                <div className="text-2xl font-bold text-primary">6h</div>
                <p className="text-xs text-muted-foreground">Automated drift monitoring</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataQualityTracker;