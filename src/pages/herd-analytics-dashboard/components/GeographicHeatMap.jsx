import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GeographicHeatMap = () => {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [viewMode, setViewMode] = useState('density');

  const locationData = [
    {
      id: 'north-pasture',
      name: 'North Pasture',
      coordinates: { lat: 40.7128, lng: -74.0060 },
      totalCattle: 342,
      breeds: {
        holstein: 180,
        angus: 95,
        hereford: 45,
        jersey: 22
      },
      density: 'high',
      lastUpdated: '2 hours ago'
    },
    {
      id: 'south-field',
      name: 'South Field',
      coordinates: { lat: 40.7589, lng: -73.9851 },
      totalCattle: 198,
      breeds: {
        angus: 120,
        hereford: 48,
        brahman: 30
      },
      density: 'medium',
      lastUpdated: '1 hour ago'
    },
    {
      id: 'east-meadow',
      name: 'East Meadow',
      coordinates: { lat: 40.7282, lng: -73.7949 },
      totalCattle: 156,
      breeds: {
        jersey: 85,
        holstein: 45,
        dexter: 26
      },
      density: 'medium',
      lastUpdated: '3 hours ago'
    },
    {
      id: 'west-range',
      name: 'West Range',
      coordinates: { lat: 40.6782, lng: -73.9442 },
      totalCattle: 89,
      breeds: {
        highland: 35,
        belted_galloway: 32,
        texas_longhorn: 22
      },
      density: 'low',
      lastUpdated: '4 hours ago'
    }
  ];

  const getDensityColor = (density) => {
    switch (density) {
      case 'high': return 'bg-error/20 border-error text-error';
      case 'medium': return 'bg-warning/20 border-warning text-warning';
      case 'low': return 'bg-success/20 border-success text-success';
      default: return 'bg-muted/20 border-border text-muted-foreground';
    }
  };

  const getDensityIcon = (density) => {
    switch (density) {
      case 'high': return 'AlertTriangle';
      case 'medium': return 'AlertCircle';
      case 'low': return 'CheckCircle';
      default: return 'Circle';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-agricultural">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-2">Geographic Distribution</h2>
          <p className="text-sm text-muted-foreground">Breed distribution across farm locations</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 mt-4 lg:mt-0">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">View:</span>
            <select 
              value={viewMode}
              onChange={(e) => setViewMode(e?.target?.value)}
              className="px-3 py-1 text-sm border border-border rounded-md bg-background text-foreground"
            >
              <option value="density">Density</option>
              <option value="breeds">Breeds</option>
              <option value="health">Health Status</option>
            </select>
          </div>
          
          <Button variant="outline" size="sm" iconName="MapPin" iconPosition="left">
            Add Location
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Container */}
        <div className="lg:col-span-2">
          <div className="relative bg-muted/30 rounded-lg overflow-hidden" style={{ height: '400px' }}>
            <iframe
              width="100%"
              height="100%"
              loading="lazy"
              title="Farm Locations Map"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=40.7128,-74.0060&z=12&output=embed"
              className="border-0"
            />
            
            {/* Overlay Controls */}
            <div className="absolute top-4 left-4 bg-card border border-border rounded-lg p-3 shadow-agricultural">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Map" size={16} color="var(--color-primary)" />
                <span className="text-sm font-medium text-foreground">Farm Overview</span>
              </div>
              <div className="text-xs text-muted-foreground">
                Total: {locationData?.reduce((sum, loc) => sum + loc?.totalCattle, 0)} cattle
              </div>
            </div>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-card border border-border rounded-lg p-3 shadow-agricultural">
              <div className="text-sm font-medium text-foreground mb-2">Density Legend</div>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-error/60 rounded-full"></div>
                  <span className="text-xs text-muted-foreground">High (&gt;300)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-warning/60 rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Medium (150-300)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-success/60 rounded-full"></div>
                  <span className="text-xs text-muted-foreground">Low (&lt;150)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Location Details Panel */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-foreground">Location Details</h3>
            <Button variant="ghost" size="sm" iconName="RefreshCw">
              Refresh
            </Button>
          </div>

          <div className="space-y-3 max-h-80 overflow-y-auto">
            {locationData?.map((location) => (
              <div 
                key={location?.id}
                onClick={() => setSelectedLocation(location?.id)}
                className={`border rounded-lg p-4 cursor-pointer transition-agricultural ${
                  selectedLocation === location?.id 
                    ? 'border-primary bg-primary/5' :'border-border hover:bg-muted/30'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-medium text-foreground">{location?.name}</h4>
                    <p className="text-sm text-muted-foreground">{location?.totalCattle} cattle</p>
                  </div>
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${getDensityColor(location?.density)}`}>
                    <Icon name={getDensityIcon(location?.density)} size={12} />
                    <span className="capitalize">{location?.density}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">Top Breeds:</div>
                  <div className="flex flex-wrap gap-1">
                    {Object.entries(location?.breeds)?.slice(0, 3)?.map(([breed, count]) => (
                      <span key={breed} className="px-2 py-1 bg-muted text-xs rounded-full text-foreground">
                        {breed?.replace('_', ' ')}: {count}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                  <span className="text-xs text-muted-foreground">Updated: {location?.lastUpdated}</span>
                  <Button variant="ghost" size="sm" iconName="ExternalLink">
                    View
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="TrendingUp" size={16} color="var(--color-success)" />
              <span className="text-sm font-medium text-foreground">Distribution Insights</span>
            </div>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• North Pasture shows highest density</li>
              <li>• Rare breeds concentrated in West Range</li>
              <li>• Optimal distribution across 4 locations</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeographicHeatMap;