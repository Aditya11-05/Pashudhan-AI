import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsStrip = () => {
  const metrics = [
    {
      id: 'herd-size',
      title: 'Total Herd Size',
      value: '1,247',
      change: '+3.2%',
      changeType: 'positive',
      icon: 'Users',
      description: 'Active cattle count',
      period: 'vs last month'
    },
    {
      id: 'breed-diversity',
      title: 'Breed Diversity Index',
      value: '8.4',
      change: '+0.3',
      changeType: 'positive',
      icon: 'BarChart3',
      description: 'Shannon diversity score',
      period: 'vs last quarter'
    },
    {
      id: 'breeding-efficiency',
      title: 'Breeding Efficiency',
      value: '87.2%',
      change: '-2.1%',
      changeType: 'negative',
      icon: 'TrendingUp',
      description: 'Successful breeding rate',
      period: 'vs last season'
    },
    {
      id: 'genetic-diversity',
      title: 'Genetic Diversity',
      value: '9.1',
      change: '+0.7',
      changeType: 'positive',
      icon: 'Dna',
      description: 'Genetic variation rating',
      period: 'vs baseline'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
      {metrics?.map((metric) => (
        <div key={metric?.id} className="bg-card border border-border rounded-lg p-6 shadow-agricultural">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
                <Icon name={metric?.icon} size={24} color="var(--color-primary)" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">{metric?.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{metric?.description}</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="text-3xl font-bold text-foreground">{metric?.value}</div>
            <div className="flex items-center justify-between">
              <div className={`flex items-center space-x-1 text-sm font-medium ${
                metric?.changeType === 'positive' ? 'text-success' : 'text-error'
              }`}>
                <Icon 
                  name={metric?.changeType === 'positive' ? 'TrendingUp' : 'TrendingDown'} 
                  size={16} 
                />
                <span>{metric?.change}</span>
              </div>
              <span className="text-xs text-muted-foreground">{metric?.period}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MetricsStrip;