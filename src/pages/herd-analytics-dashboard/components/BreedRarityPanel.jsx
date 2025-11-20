import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BreedRarityPanel = () => {
  const rarityData = [
    {
      id: 'texas-longhorn',
      name: 'Texas Longhorn',
      count: 12,
      rarityScore: 9.2,
      conservationStatus: 'Critical',
      statusColor: 'error',
      trend: 'declining',
      recommendation: 'Immediate breeding program required',
      geneticValue: 'High',
      lastBred: '3 months ago'
    },
    {
      id: 'highland-cattle',
      name: 'Highland Cattle',
      count: 28,
      rarityScore: 7.8,
      conservationStatus: 'Threatened',
      statusColor: 'warning',
      trend: 'stable',
      recommendation: 'Maintain current breeding pairs',
      geneticValue: 'High',
      lastBred: '1 month ago'
    },
    {
      id: 'dexter',
      name: 'Dexter',
      count: 45,
      rarityScore: 6.5,
      conservationStatus: 'Watch',
      statusColor: 'warning',
      trend: 'increasing',
      recommendation: 'Expand breeding program',
      geneticValue: 'Medium',
      lastBred: '2 weeks ago'
    },
    {
      id: 'belted-galloway',
      name: 'Belted Galloway',
      count: 67,
      rarityScore: 5.2,
      conservationStatus: 'Recovering',
      statusColor: 'success',
      trend: 'increasing',
      recommendation: 'Continue current strategy',
      geneticValue: 'Medium',
      lastBred: '1 week ago'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'error': return 'text-error bg-error/10 border-error/20';
      case 'warning': return 'text-warning bg-warning/10 border-warning/20';
      case 'success': return 'text-success bg-success/10 border-success/20';
      default: return 'text-muted-foreground bg-muted/10 border-border';
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'increasing': return { name: 'TrendingUp', color: 'var(--color-success)' };
      case 'declining': return { name: 'TrendingDown', color: 'var(--color-error)' };
      default: return { name: 'Minus', color: 'var(--color-warning)' };
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-agricultural">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-2">Breed Rarity Analysis</h2>
          <p className="text-sm text-muted-foreground">Conservation status and breeding recommendations</p>
        </div>
        <Button variant="outline" size="sm" iconName="AlertTriangle" iconPosition="left">
          Alerts
        </Button>
      </div>
      <div className="space-y-4">
        {rarityData?.map((breed) => {
          const trendIcon = getTrendIcon(breed?.trend);
          
          return (
            <div key={breed?.id} className="border border-border rounded-lg p-4 hover:bg-muted/30 transition-agricultural">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="font-semibold text-foreground">{breed?.name}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(breed?.statusColor)}`}>
                      {breed?.conservationStatus}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Count: </span>
                      <span className="font-medium text-foreground">{breed?.count}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Rarity Score: </span>
                      <span className="font-medium text-foreground">{breed?.rarityScore}/10</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Genetic Value: </span>
                      <span className="font-medium text-foreground">{breed?.geneticValue}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Last Bred: </span>
                      <span className="font-medium text-foreground">{breed?.lastBred}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 ml-4">
                  <Icon name={trendIcon?.name} size={20} color={trendIcon?.color} />
                  <div className="text-right">
                    <div className="text-sm font-medium text-foreground capitalize">{breed?.trend}</div>
                  </div>
                </div>
              </div>
              <div className="bg-muted/50 rounded-lg p-3 mb-3">
                <div className="flex items-start space-x-2">
                  <Icon name="Lightbulb" size={16} color="var(--color-warning)" className="mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-foreground mb-1">Recommendation</div>
                    <div className="text-sm text-muted-foreground">{breed?.recommendation}</div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-full bg-muted rounded-full h-2 w-24">
                      <div 
                        className={`h-2 rounded-full ${
                          breed?.rarityScore >= 8 ? 'bg-error' : 
                          breed?.rarityScore >= 6 ? 'bg-warning' : 'bg-success'
                        }`}
                        style={{ width: `${(breed?.rarityScore / 10) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">Risk Level</span>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button variant="ghost" size="sm" iconName="Eye">
                    View Details
                  </Button>
                  <Button variant="outline" size="sm" iconName="Calendar">
                    Schedule Breeding
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={20} color="var(--color-primary)" />
          <div>
            <h4 className="font-medium text-foreground mb-1">Conservation Priority</h4>
            <p className="text-sm text-muted-foreground">
              Focus breeding efforts on Critical and Threatened breeds to maintain genetic diversity. 
              Consider outcrossing programs for breeds with rarity scores above 7.0.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BreedRarityPanel;