import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const AccuracyTrendsChart = ({ chartData, isComparisonMode }) => {
  const [selectedBreeds, setSelectedBreeds] = useState(['Holstein', 'Angus', 'Hereford']);
  const [showConfidenceInterval, setShowConfidenceInterval] = useState(true);

  const breedOptions = [
    { name: 'Holstein', color: '#2D5016', enabled: true },
    { name: 'Angus', color: '#8B4513', enabled: true },
    { name: 'Hereford', color: '#F4A460', enabled: true },
    { name: 'Jersey', color: '#059669', enabled: false },
    { name: 'Charolais', color: '#D97706', enabled: false },
    { name: 'Simmental', color: '#DC2626', enabled: false }
  ];

  const toggleBreed = (breedName) => {
    setSelectedBreeds(prev => 
      prev?.includes(breedName) 
        ? prev?.filter(b => b !== breedName)
        : [...prev, breedName]
    );
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-agricultural">
          <p className="font-medium text-foreground mb-2">{`Time: ${label}`}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry?.color }}
              />
              <span className="text-muted-foreground">{entry?.dataKey}:</span>
              <span className="font-medium text-foreground">{entry?.value}%</span>
              {entry?.payload?.confidence && (
                <span className="text-xs text-muted-foreground">
                  (±{entry?.payload?.confidence}%)
                </span>
              )}
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Accuracy Trends by Breed</h3>
          <p className="text-sm text-muted-foreground">
            Model performance tracking with confidence intervals and statistical significance
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={showConfidenceInterval ? "default" : "outline"}
            size="sm"
            onClick={() => setShowConfidenceInterval(!showConfidenceInterval)}
            iconName="BarChart3"
            iconPosition="left"
          >
            Confidence Bands
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
          >
            Export
          </Button>
        </div>
      </div>
      {/* Breed Selection Controls */}
      <div className="flex flex-wrap gap-2 mb-6">
        {breedOptions?.map((breed) => (
          <Button
            key={breed?.name}
            variant={selectedBreeds?.includes(breed?.name) ? "default" : "outline"}
            size="sm"
            onClick={() => toggleBreed(breed?.name)}
            className="text-xs"
          >
            <div 
              className="w-3 h-3 rounded-full mr-2" 
              style={{ backgroundColor: breed?.color }}
            />
            {breed?.name}
          </Button>
        ))}
      </div>
      {/* Chart Container */}
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="time" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <YAxis 
              domain={[70, 100]}
              stroke="var(--color-muted-foreground)"
              fontSize={12}
              label={{ value: 'Accuracy (%)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            
            {/* Threshold Reference Lines */}
            <ReferenceLine y={90} stroke="var(--color-success)" strokeDasharray="5 5" />
            <ReferenceLine y={80} stroke="var(--color-warning)" strokeDasharray="5 5" />
            
            {/* Breed Accuracy Lines */}
            {selectedBreeds?.map((breed) => {
              const breedConfig = breedOptions?.find(b => b?.name === breed);
              return (
                <Line
                  key={breed}
                  type="monotone"
                  dataKey={breed}
                  stroke={breedConfig?.color || '#2D5016'}
                  strokeWidth={2}
                  dot={{ fill: breedConfig?.color || '#2D5016', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: breedConfig?.color || '#2D5016', strokeWidth: 2 }}
                />
              );
            })}
          </LineChart>
        </ResponsiveContainer>
      </div>
      {/* Statistical Significance Indicators */}
      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <div className="w-3 h-0.5 bg-success"></div>
          <span>Target Threshold (90%)</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-0.5 bg-warning"></div>
          <span>Warning Threshold (80%)</span>
        </div>
        <div className="flex items-center gap-1">
          <Icon name="TrendingUp" size={12} className="text-success" />
          <span>Statistically Significant Improvement</span>
        </div>
        <div className="flex items-center gap-1">
          <Icon name="AlertTriangle" size={12} className="text-warning" />
          <span>Performance Degradation Alert</span>
        </div>
      </div>
    </div>
  );
};

export default AccuracyTrendsChart;