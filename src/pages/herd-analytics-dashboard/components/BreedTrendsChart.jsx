import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

import Button from '../../../components/ui/Button';

const BreedTrendsChart = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('12months');
  const [selectedBreeds, setSelectedBreeds] = useState(['holstein', 'angus', 'hereford']);

  const trendData = [
    { month: 'Jan', holstein: 320, angus: 180, hereford: 120, jersey: 80, brahman: 60 },
    { month: 'Feb', holstein: 325, angus: 185, hereford: 125, jersey: 82, brahman: 58 },
    { month: 'Mar', holstein: 330, angus: 190, hereford: 130, jersey: 85, brahman: 62 },
    { month: 'Apr', holstein: 335, angus: 195, hereford: 135, jersey: 88, brahman: 65 },
    { month: 'May', holstein: 340, angus: 200, hereford: 140, jersey: 90, brahman: 68 },
    { month: 'Jun', holstein: 345, angus: 205, hereford: 145, jersey: 92, brahman: 70 },
    { month: 'Jul', holstein: 350, angus: 210, hereford: 150, jersey: 95, brahman: 72 },
    { month: 'Aug', holstein: 355, angus: 215, hereford: 155, jersey: 98, brahman: 75 },
    { month: 'Sep', holstein: 360, angus: 220, hereford: 160, jersey: 100, brahman: 78 },
    { month: 'Oct', holstein: 365, angus: 225, hereford: 165, jersey: 102, brahman: 80 },
    { month: 'Nov', holstein: 370, angus: 230, hereford: 170, jersey: 105, brahman: 82 },
    { month: 'Dec', holstein: 375, angus: 235, hereford: 175, jersey: 108, brahman: 85 }
  ];

  const breedColors = {
    holstein: '#2D5016',
    angus: '#8B4513',
    hereford: '#F4A460',
    jersey: '#059669',
    brahman: '#D97706'
  };

  const breedOptions = [
    { id: 'holstein', name: 'Holstein', color: breedColors?.holstein },
    { id: 'angus', name: 'Angus', color: breedColors?.angus },
    { id: 'hereford', name: 'Hereford', color: breedColors?.hereford },
    { id: 'jersey', name: 'Jersey', color: breedColors?.jersey },
    { id: 'brahman', name: 'Brahman', color: breedColors?.brahman }
  ];

  const toggleBreed = (breedId) => {
    setSelectedBreeds(prev => 
      prev?.includes(breedId) 
        ? prev?.filter(id => id !== breedId)
        : [...prev, breedId]
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-agricultural">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-2">Breed Population Trends - (ICAR)</h2>
          <p className="text-sm text-muted-foreground">Track breed composition changes over time</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 mt-4 lg:mt-0">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">Period:</span>
            <select 
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e?.target?.value)}
              className="px-3 py-1 text-sm border border-border rounded-md bg-background text-foreground"
            >
              <option value="6months">6 Months</option>
              <option value="12months">12 Months</option>
              <option value="24months">24 Months</option>
            </select>
          </div>
          
          <Button variant="outline" size="sm" iconName="Download" iconPosition="left">
            Export
          </Button>
        </div>
      </div>
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          {breedOptions?.map((breed) => (
            <button
              key={breed?.id}
              onClick={() => toggleBreed(breed?.id)}
              className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium transition-agricultural ${
                selectedBreeds?.includes(breed?.id)
                  ? 'bg-primary/10 text-primary border border-primary' :'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: breed?.color }}
              />
              <span>{breed?.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={trendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="month" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <YAxis 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'var(--color-card)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                color: 'var(--color-foreground)'
              }}
            />
            <Legend />
            {selectedBreeds?.map((breedId) => (
              <Area
                key={breedId}
                type="monotone"
                dataKey={breedId}
                stackId="1"
                stroke={breedColors?.[breedId]}
                fill={breedColors?.[breedId]}
                fillOpacity={0.6}
                name={breedOptions?.find(b => b?.id === breedId)?.name}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 grid grid-cols-2 lg:grid-cols-5 gap-4">
        {breedOptions?.filter(breed => selectedBreeds?.includes(breed?.id))?.map((breed) => {
          const currentValue = trendData?.[trendData?.length - 1]?.[breed?.id];
          const previousValue = trendData?.[trendData?.length - 2]?.[breed?.id];
          const change = ((currentValue - previousValue) / previousValue * 100)?.toFixed(1);
          
          return (
            <div key={breed?.id} className="text-center p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center justify-center space-x-2 mb-1">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: breed?.color }}
                />
                <span className="text-sm font-medium text-foreground">{breed?.name}</span>
              </div>
              <div className="text-lg font-bold text-foreground">{currentValue}</div>
              <div className={`text-xs ${change >= 0 ? 'text-success' : 'text-error'}`}>
                {change >= 0 ? '+' : ''}{change}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BreedTrendsChart;