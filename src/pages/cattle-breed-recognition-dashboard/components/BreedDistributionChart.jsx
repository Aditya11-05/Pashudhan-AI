import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import Icon from '../../../components/AppIcon';

const BreedDistributionChart = ({ data, onBreedFilter }) => {
  const [selectedBreed, setSelectedBreed] = useState(null);

  const COLORS = [
    '#2D5016', // Primary green
    '#8B4513', // Secondary brown
    '#F4A460', // Accent wheat
    '#059669', // Success green
    '#D97706', // Warning orange
    '#DC2626', // Error red
    '#6B7280', // Muted gray
    '#1F2937'  // Foreground dark
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-agricultural">
          <p className="font-medium text-foreground">{data?.breed}</p>
          <p className="text-sm text-muted-foreground">
            Count: <span className="font-medium text-foreground">{data?.count}</span>
          </p>
          <p className="text-sm text-muted-foreground">
            Percentage: <span className="font-medium text-foreground">{data?.percentage}%</span>
          </p>
          <p className="text-sm text-muted-foreground">
            Avg Confidence: <span className="font-medium text-foreground">{data?.avgConfidence}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  const handlePieClick = (data) => {
    setSelectedBreed(data?.breed === selectedBreed ? null : data?.breed);
    if (onBreedFilter) {
      onBreedFilter(data?.breed === selectedBreed ? null : data?.breed);
    }
  };

  const CustomLegend = ({ payload }) => {
    return (
      <div className="flex flex-wrap gap-2 justify-center mt-4">
        {payload?.map((entry, index) => (
          <div
            key={index}
            className={`flex items-center space-x-2 px-3 py-1 rounded-full cursor-pointer transition-agricultural ${
              selectedBreed === entry?.value ? 'bg-primary/10 border border-primary' : 'bg-muted hover:bg-muted/80'
            }`}
            onClick={() => handlePieClick({ breed: entry?.value })}
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry?.color }}
            />
            <span className="text-xs font-medium text-foreground">{entry?.value}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-agricultural">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="PieChart" size={16} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Breed Distribution</h3>
            <p className="text-sm text-muted-foreground">Real-time herd composition</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => {
              setSelectedBreed(null);
              if (onBreedFilter) onBreedFilter(null);
            }}
            className="px-3 py-1 text-xs bg-muted hover:bg-muted/80 rounded-full transition-agricultural"
          >
            Clear Filter
          </button>
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span>Live</span>
          </div>
        </div>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={120}
              paddingAngle={2}
              dataKey="count"
              onClick={handlePieClick}
              className="cursor-pointer"
            >
              {data?.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS?.[index % COLORS?.length]}
                  stroke={selectedBreed === entry?.breed ? '#2D5016' : 'none'}
                  strokeWidth={selectedBreed === entry?.breed ? 3 : 0}
                  className="transition-all duration-200 hover:opacity-80"
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      {selectedBreed && (
        <div className="mt-4 p-3 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="Filter" size={14} color="var(--color-primary)" />
            <span className="text-sm font-medium text-primary">
              Filtered by: {selectedBreed}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default BreedDistributionChart;