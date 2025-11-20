import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { formatDistanceToNow } from 'date-fns';

const ImageProcessingResults = ({ results, onClose, onSaveResult }) => {
  const [isSaving, setIsSaving] = useState(false);

  if (!results) return null;

  const handleSaveResult = async () => {
    setIsSaving(true);
    try {
      if (onSaveResult) {
        await onSaveResult(results);
      }
      onClose();
    } catch (error) {
      console.error('Error saving result:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-success';
    if (confidence >= 70) return 'text-warning';
    return 'text-destructive';
  };

  const getConfidenceBgColor = (confidence) => {
    if (confidence >= 90) return 'bg-success/10';
    if (confidence >= 70) return 'bg-warning/10';
    return 'bg-destructive/10';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-card rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="CheckCircle" size={20} className="text-success" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Recognition Results</h2>
              <p className="text-sm text-muted-foreground">
                Processed {formatDistanceToNow(results?.timestamp)} ago
              </p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClose}
            iconName="X"
            disabled={isSaving}
          />
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Image Display */}
            <div className="space-y-4">
              <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                <img 
                  src={results?.imageUrl} 
                  alt="Analyzed cattle" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Image Metadata */}
              <div className="bg-muted/50 rounded-lg p-4">
                <h3 className="text-sm font-medium text-foreground mb-3">Image Details</h3>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-muted-foreground">Filename:</span>
                    <p className="font-medium text-foreground">{results?.metadata?.filename || 'N/A'}</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Quality:</span>
                    <p className="font-medium text-foreground capitalize">
                      {results?.metadata?.imageQuality || 'Unknown'}
                    </p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">File Size:</span>
                    <p className="font-medium text-foreground">
                      {results?.metadata?.fileSize 
                        ? `${(results?.metadata?.fileSize / 1024 / 1024)?.toFixed(1)} MB`
                        : 'N/A'
                      }
                    </p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Processing:</span>
                    <p className="font-medium text-foreground">
                      {results?.processingTime ? `${results?.processingTime}ms` : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recognition Results */}
            <div className="space-y-4">
              {results?.success ? (
                <>
                  {/* Primary Result */}
                  <div className="bg-card border border-border rounded-lg p-6">
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon name="Award" size={32} className="text-primary" />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">{results?.breed}</h3>
                      <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${getConfidenceBgColor(results?.confidence * 100)}`}>
                        <Icon name="Target" size={14} className={getConfidenceColor(results?.confidence * 100)} />
                        <span className={getConfidenceColor(results?.confidence * 100)}>
                          {(results?.confidence * 100)?.toFixed(1)}% Confidence
                        </span>
                      </div>
                    </div>

                    {/* Alternative Breeds */}
                    {results?.alternativeBreeds?.length > 0 && (
                      <div className="border-t border-border pt-4">
                        <h4 className="text-sm font-medium text-foreground mb-3">Alternative Possibilities</h4>
                        <div className="space-y-2">
                          {results?.alternativeBreeds?.slice(0, 3)?.map((breed, index) => (
                            <div key={index} className="flex items-center justify-between py-2 px-3 bg-muted/30 rounded-lg">
                              <span className="text-sm text-foreground">{breed}</span>
                              <span className="text-xs text-muted-foreground">Alternative #{index + 1}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Detailed Predictions */}
                  {results?.predictions?.length > 1 && (
                    <div className="bg-card border border-border rounded-lg p-4">
                      <h4 className="text-sm font-medium text-foreground mb-3">
                        All Detections ({results?.predictions?.length})
                      </h4>
                      <div className="space-y-2 max-h-32 overflow-y-auto">
                        {results?.predictions?.map((prediction, index) => (
                          <div key={index} className="flex items-center justify-between py-2 px-3 bg-muted/20 rounded text-xs">
                            <span className="font-medium">{prediction?.breed}</span>
                            <span className={`font-medium ${getConfidenceColor(prediction?.confidence * 100)}`}>
                              {(prediction?.confidence * 100)?.toFixed(1)}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Model Information */}
                  <div className="bg-muted/50 rounded-lg p-4">
                    <h4 className="text-sm font-medium text-foreground mb-3">Model Information</h4>
                    <div className="grid grid-cols-1 gap-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Project:</span>
                        <span className="font-medium text-foreground">{results?.metadata?.projectId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Model Version:</span>
                        <span className="font-medium text-foreground">v{results?.metadata?.modelVersion}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Detections:</span>
                        <span className="font-medium text-foreground">{results?.metadata?.totalDetections || 0}</span>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                /* No Detection Result */
                (<div className="bg-card border border-border rounded-lg p-6 text-center">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="Search" size={32} className="text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">No Detection</h3>
                  <p className="text-muted-foreground mb-4">{results?.message}</p>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <h4 className="text-sm font-medium text-foreground mb-2">Suggestions:</h4>
                    <ul className="text-xs text-muted-foreground space-y-1 text-left">
                      <li>• Ensure the image contains a clear view of cattle or buffalo</li>
                      <li>• Check that the animal is well-lit and in focus</li>
                      <li>• Try a different angle or closer shot</li>
                      <li>• Make sure the image quality is good</li>
                    </ul>
                  </div>
                </div>)
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-border">
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <Icon name="Clock" size={14} />
              <span>Processed at {results?.timestamp?.toLocaleTimeString()}</span>
            </div>
            
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={onClose}
                disabled={isSaving}
              >
                Close
              </Button>
              {results?.success && (
                <Button
                  onClick={handleSaveResult}
                  iconName="Save"
                  loading={isSaving}
                  disabled={isSaving}
                >
                  Save Result
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageProcessingResults;