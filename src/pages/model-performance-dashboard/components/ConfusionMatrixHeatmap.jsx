import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConfusionMatrixHeatmap = ({ matrixData }) => {
  const [selectedCell, setSelectedCell] = useState(null);
  const [showPercentages, setShowPercentages] = useState(false);

  const breeds = ['Holstein', 'Angus', 'Hereford', 'Jersey', 'Charolais', 'Simmental'];
  
  // Mock confusion matrix data
  const confusionMatrix = [
    [245, 3, 1, 0, 1, 0], // Holstein
    [2, 189, 4, 1, 2, 0], // Angus
    [1, 5, 167, 2, 1, 1], // Hereford
    [0, 1, 3, 134, 0, 2], // Jersey
    [2, 1, 0, 1, 156, 3], // Charolais
    [0, 0, 2, 1, 2, 142]  // Simmental
  ];

  const getTotalPredictions = (rowIndex) => {
    return confusionMatrix?.[rowIndex]?.reduce((sum, val) => sum + val, 0);
  };

  const getPercentage = (value, rowIndex) => {
    const total = getTotalPredictions(rowIndex);
    return ((value / total) * 100)?.toFixed(1);
  };

  const getIntensityColor = (value, rowIndex) => {
    const total = getTotalPredictions(rowIndex);
    const percentage = (value / total) * 100;
    
    if (percentage === 0) return 'bg-muted/20';
    if (percentage < 5) return 'bg-error/20';
    if (percentage < 20) return 'bg-warning/30';
    if (percentage < 50) return 'bg-primary/40';
    return 'bg-success/60';
  };

  const getTextColor = (value, rowIndex) => {
    const total = getTotalPredictions(rowIndex);
    const percentage = (value / total) * 100;
    
    if (percentage > 50) return 'text-white';
    return 'text-foreground';
  };

  const getCellDetails = (actualIndex, predictedIndex, value) => {
    const total = getTotalPredictions(actualIndex);
    const percentage = getPercentage(value, actualIndex);
    const isCorrect = actualIndex === predictedIndex;
    
    return {
      actual: breeds?.[actualIndex],
      predicted: breeds?.[predictedIndex],
      count: value,
      percentage: percentage,
      total: total,
      isCorrect: isCorrect,
      accuracy: isCorrect ? 100 : 0
    };
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Confusion Matrix</h3>
          <p className="text-sm text-muted-foreground">
            Breed classification performance with misclassification patterns
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={showPercentages ? "default" : "outline"}
            size="sm"
            onClick={() => setShowPercentages(!showPercentages)}
            iconName="Percent"
            iconPosition="left"
          >
            Show %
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
      {/* Matrix Container */}
      <div className="overflow-x-auto">
        <div className="min-w-[600px]">
          {/* Header */}
          <div className="mb-4">
            <div className="text-center text-sm font-medium text-muted-foreground mb-2">
              Predicted Breed
            </div>
            <div className="grid grid-cols-7 gap-1">
              <div></div> {/* Empty corner */}
              {breeds?.map((breed) => (
                <div key={breed} className="text-xs font-medium text-center text-muted-foreground p-2">
                  {breed}
                </div>
              ))}
            </div>
          </div>

          {/* Matrix Grid */}
          <div className="relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 text-sm font-medium text-muted-foreground">
              Actual Breed
            </div>
            
            <div className="ml-16">
              {confusionMatrix?.map((row, actualIndex) => (
                <div key={actualIndex} className="grid grid-cols-7 gap-1 mb-1">
                  <div className="text-xs font-medium text-right text-muted-foreground p-2 flex items-center justify-end">
                    {breeds?.[actualIndex]}
                  </div>
                  
                  {row?.map((value, predictedIndex) => (
                    <div
                      key={`${actualIndex}-${predictedIndex}`}
                      className={`
                        relative p-3 rounded cursor-pointer transition-all duration-200 border
                        ${getIntensityColor(value, actualIndex)}
                        ${selectedCell === `${actualIndex}-${predictedIndex}` ? 'ring-2 ring-primary' : 'border-border'}
                        hover:ring-1 hover:ring-primary/50
                      `}
                      onClick={() => setSelectedCell(`${actualIndex}-${predictedIndex}`)}
                    >
                      <div className={`text-center ${getTextColor(value, actualIndex)}`}>
                        <div className="text-sm font-bold">
                          {showPercentages ? `${getPercentage(value, actualIndex)}%` : value}
                        </div>
                        {!showPercentages && (
                          <div className="text-xs opacity-75">
                            {getPercentage(value, actualIndex)}%
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Legend */}
      <div className="mt-6 flex flex-wrap items-center gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-success/60 rounded"></div>
          <span className="text-muted-foreground">High Accuracy (&gt;50%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-primary/40 rounded"></div>
          <span className="text-muted-foreground">Moderate (20-50%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-warning/30 rounded"></div>
          <span className="text-muted-foreground">Low (5-20%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-error/20 rounded"></div>
          <span className="text-muted-foreground">Very Low (&lt;5%)</span>
        </div>
      </div>
      {/* Cell Details Panel */}
      {selectedCell && (
        <div className="mt-6 p-4 bg-muted/30 border border-border rounded-lg">
          {(() => {
            const [actualIndex, predictedIndex] = selectedCell?.split('-')?.map(Number);
            const details = getCellDetails(actualIndex, predictedIndex, confusionMatrix?.[actualIndex]?.[predictedIndex]);
            
            return (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Icon 
                    name={details?.isCorrect ? "CheckCircle" : "XCircle"} 
                    size={16} 
                    className={details?.isCorrect ? "text-success" : "text-error"} 
                  />
                  <h4 className="font-semibold text-foreground">
                    {details?.isCorrect ? 'Correct Classification' : 'Misclassification'}
                  </h4>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Actual Breed:</span>
                    <div className="font-medium text-foreground">{details?.actual}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Predicted:</span>
                    <div className="font-medium text-foreground">{details?.predicted}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Count:</span>
                    <div className="font-medium text-foreground">{details?.count}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Percentage:</span>
                    <div className="font-medium text-foreground">{details?.percentage}%</div>
                  </div>
                </div>
                {!details?.isCorrect && (
                  <div className="mt-3 p-3 bg-warning/10 border border-warning/20 rounded-lg">
                    <div className="flex items-center gap-2 text-warning">
                      <Icon name="AlertTriangle" size={14} />
                      <span className="text-sm font-medium">Misclassification Analysis</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      This indicates potential confusion between {details?.actual} and {details?.predicted} breeds. 
                      Consider reviewing training data or adding more distinctive features.
                    </p>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
};

export default ConfusionMatrixHeatmap;