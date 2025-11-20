import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const ConfidenceHistogram = ({ data }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-agricultural">
          <p className="font-medium text-foreground">Confidence Range: {label}%</p>
          <p className="text-sm text-muted-foreground">
            Predictions: <span className="font-medium text-foreground">{payload?.[0]?.value}</span>
          </p>
          <p className="text-sm text-muted-foreground">
            Percentage: <span className="font-medium text-foreground">
              {((payload?.[0]?.value / data?.reduce((sum, item) => sum + item?.count, 0)) * 100)?.toFixed(1)}%
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  const getBarColor = (range) => {
    const rangeStart = parseInt(range?.split('-')?.[0]);
    if (rangeStart >= 90) return '#059669'; // Success green
    if (rangeStart >= 80) return '#F4A460'; // Accent wheat
    if (rangeStart >= 70) return '#D97706'; // Warning orange
    return '#DC2626'; // Error red
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-agricultural">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="BarChart3" size={16} color="var(--color-secondary)" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Confidence Distribution</h3>
            <p className="text-sm text-muted-foreground">Prediction quality analysis</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 bg-success rounded-full" />
            <span className="text-muted-foreground">High (&gt;90%)</span>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 bg-warning rounded-full" />
            <span className="text-muted-foreground">Medium (70-89%)</span>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <div className="w-3 h-3 bg-error rounded-full" />
            <span className="text-muted-foreground">Low (&lt;70%)</span>
          </div>
        </div>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="range" 
              tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
              axisLine={{ stroke: 'var(--color-border)' }}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
              axisLine={{ stroke: 'var(--color-border)' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="count" 
              radius={[4, 4, 0, 0]}
              className="transition-all duration-200"
            >
              {data?.map((entry, index) => (
                <Bar key={`bar-${index}`} fill={getBarColor(entry?.range)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-4">
        <div className="text-center p-3 bg-success/5 rounded-lg">
          <div className="text-lg font-bold text-success">
            {data?.filter(item => parseInt(item?.range?.split('-')?.[0]) >= 90)?.reduce((sum, item) => sum + item?.count, 0)}
          </div>
          <div className="text-xs text-muted-foreground">High Confidence</div>
        </div>
        <div className="text-center p-3 bg-warning/5 rounded-lg">
          <div className="text-lg font-bold text-warning">
            {data?.filter(item => {
              const start = parseInt(item?.range?.split('-')?.[0]);
              return start >= 70 && start < 90;
            })?.reduce((sum, item) => sum + item?.count, 0)}
          </div>
          <div className="text-xs text-muted-foreground">Medium Confidence</div>
        </div>
        <div className="text-center p-3 bg-error/5 rounded-lg">
          <div className="text-lg font-bold text-error">
            {data?.filter(item => parseInt(item?.range?.split('-')?.[0]) < 70)?.reduce((sum, item) => sum + item?.count, 0)}
          </div>
          <div className="text-xs text-muted-foreground">Low Confidence</div>
        </div>
      </div>
    </div>
  );
};

export default ConfidenceHistogram;