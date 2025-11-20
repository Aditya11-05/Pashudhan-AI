import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Camera } from 'react-camera-pro';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import roboflowService from '../../../utils/roboflowService';
import Resizer from 'react-image-file-resizer';

const ImageCaptureModal = ({ isOpen, onClose, onImageProcessed }) => {
  const camera = useRef(null);
  const fileInputRef = useRef(null);
  
  const [activeTab, setActiveTab] = useState('camera'); // 'camera' or 'gallery'
  const [capturedImage, setCapturedImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [cameraError, setCameraError] = useState('');
  const [processingProgress, setProcessingProgress] = useState(0);

  // Reset modal state when opened/closed
  React.useEffect(() => {
    if (isOpen) {
      setCapturedImage(null);
      setError('');
      setCameraError('');
      setIsProcessing(false);
      setProcessingProgress(0);
    }
  }, [isOpen]);

  // Capture image from camera
  const captureImage = useCallback(() => {
    try {
      if (camera?.current) {
        const imageData = camera?.current?.takePhoto();
        setCapturedImage(imageData);
        setError('');
      }
    } catch (err) {
      setError('Failed to capture image. Please try again.');
      console.error('Capture error:', err);
    }
  }, []);

  // Handle gallery file selection
  const handleFileSelect = useCallback((event) => {
    const file = event?.target?.files?.[0];
    if (file) {
      try {
        // Validate file
        roboflowService?.validateImageFile(file);
        
        // Convert to image data URL
        const reader = new FileReader();
        reader.onload = (e) => {
          setCapturedImage(e?.target?.result);
          setError('');
        };
        reader.onerror = () => {
          setError('Failed to read image file.');
        };
        reader?.readAsDataURL(file);
      } catch (validationError) {
        setError(validationError?.message);
      }
    }
    
    // Reset file input
    if (fileInputRef?.current) {
      fileInputRef.current.value = '';
    }
  }, []);

  // Resize image for processing
  const resizeImage = useCallback((imageDataUrl) => {
    return new Promise((resolve) => {
      // Convert data URL to blob first
      fetch(imageDataUrl)
        .then(res => res.blob())
        .then(blob => {
          Resizer.imageFileResizer(
            blob,
            800, // max width
            800, // max height
            'JPEG',
            90, // quality
            0, // rotation
            (resizedImage) => {
              resolve(resizedImage);
            },
            'blob'
          );
        })
        .catch(() => {
          // Fallback: return original if resize fails
          fetch(imageDataUrl)
            .then(res => res.blob())
            .then(resolve)
            .catch(() => resolve(null));
        });
    });
  }, []);

  // Process image with Roboflow ML model
  const processImage = useCallback(async () => {
    if (!capturedImage) return;

    setIsProcessing(true);
    setError('');
    setProcessingProgress(10);

    try {
      // Resize image for faster processing
      setProcessingProgress(20);
      const resizedImageBlob = await resizeImage(capturedImage);
      
      if (!resizedImageBlob) {
        throw new Error('Failed to process image');
      }

      setProcessingProgress(40);

      // Create file object from blob
      const imageFile = new File(
        [resizedImageBlob], 
        `cattle_image_${Date.now()}.jpg`,
        { type: 'image/jpeg' }
      );

      setProcessingProgress(60);

      // Send to Roboflow for prediction
      const result = await roboflowService?.predictBreed(imageFile, {
        confidence: 0.5,
        overlap: 0.5
      });

      setProcessingProgress(90);

      // Create processing result with image data
      const processedResult = {
        ...result,
        imageUrl: capturedImage,
        timestamp: new Date(),
        processingTime: Date.now() - result?.metadata?.processingTime || 1200
      };

      setProcessingProgress(100);

      // Pass result to parent component
      if (onImageProcessed) {
        onImageProcessed(processedResult);
      }

      // Close modal after successful processing
      setTimeout(() => {
        onClose();
      }, 500);

    } catch (processingError) {
      console.error('Image processing error:', processingError);
      setError(processingError?.message || 'Failed to process image with ML model');
      setProcessingProgress(0);
    } finally {
      setIsProcessing(false);
    }
  }, [capturedImage, resizeImage, onImageProcessed, onClose]);

  // Handle camera initialization errors
  const handleCameraError = useCallback((error) => {
    console.error('Camera error:', error);
    setCameraError('Camera not accessible. Please allow camera permissions or try uploading an image instead.');
  }, []);

  // Retake image
  const retakeImage = useCallback(() => {
    setCapturedImage(null);
    setError('');
    setProcessingProgress(0);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-card rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Camera" size={20} color="var(--color-primary)" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">Cattle Breed Recognition</h2>
              <p className="text-sm text-muted-foreground">Capture or upload an image for analysis</p>
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClose}
            iconName="X"
            disabled={isProcessing}
          />
        </div>

        {/* Modal Content */}
        <div className="p-6">
          {/* Tab Selection */}
          <div className="flex bg-muted rounded-lg p-1 mb-6">
            <button
              className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'camera' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
              onClick={() => setActiveTab('camera')}
              disabled={isProcessing}
            >
              <Icon name="Camera" size={16} />
              <span>Camera</span>
            </button>
            <button
              className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'gallery' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
              onClick={() => setActiveTab('gallery')}
              disabled={isProcessing}
            >
              <Icon name="Image" size={16} />
              <span>Gallery</span>
            </button>
          </div>

          {/* Camera Tab */}
          {activeTab === 'camera' && (
            <div className="space-y-4">
              {!capturedImage ? (
                <div className="relative">
                  <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                    {!cameraError ? (
                      <Camera
                        ref={camera}
                        aspectRatio={16/9}
                        facingMode="environment"
                        onError={handleCameraError}
                        errorMessages={{
                          noCameraAccessible: 'No camera device accessible. Please connect your camera or try a different browser.',
                          permissionDenied: 'Permission denied. Please refresh and give camera permission.',
                          switchCamera: 'It is not possible to switch camera to different one because there is only one video device accessible.',
                          canvas: 'Canvas is not supported.'
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="text-center p-6">
                          <Icon name="CameraOff" size={48} className="mx-auto mb-3 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground mb-4">{cameraError}</p>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {setCameraError(''); setActiveTab('gallery');}}
                          >
                            Upload Image Instead
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {!cameraError && (
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                      <Button
                        onClick={captureImage}
                        className="bg-white/90 hover:bg-white text-gray-900 shadow-lg"
                        size="lg"
                        iconName="Camera"
                        disabled={isProcessing}
                      >
                        Capture
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                    <img 
                      src={capturedImage} 
                      alt="Captured cattle" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex justify-center space-x-3">
                    <Button
                      variant="outline"
                      onClick={retakeImage}
                      iconName="RotateCcw"
                      disabled={isProcessing}
                    >
                      Retake
                    </Button>
                    <Button
                      onClick={processImage}
                      iconName="Zap"
                      disabled={isProcessing}
                      loading={isProcessing}
                    >
                      Analyze Image
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Gallery Tab */}
          {activeTab === 'gallery' && (
            <div className="space-y-4">
              {!capturedImage ? (
                <div className="space-y-4">
                  <div 
                    className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
                    onClick={() => fileInputRef?.current?.click()}
                  >
                    <Icon name="Upload" size={48} className="mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-medium text-foreground mb-2">Upload Image</h3>
                    <p className="text-muted-foreground mb-4">
                      Select a photo of cattle or buffalo from your device
                    </p>
                    <Button variant="outline" iconName="Image">
                      Choose File
                    </Button>
                  </div>
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    onChange={handleFileSelect}
                    className="hidden"
                    disabled={isProcessing}
                  />
                  
                  <div className="text-xs text-muted-foreground text-center">
                    Supported formats: JPEG, PNG, WebP • Max size: 10MB
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                    <img 
                      src={capturedImage} 
                      alt="Selected cattle" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex justify-center space-x-3">
                    <Button
                      variant="outline"
                      onClick={retakeImage}
                      iconName="RotateCcw"
                      disabled={isProcessing}
                    >
                      Choose Different
                    </Button>
                    <Button
                      onClick={processImage}
                      iconName="Zap"
                      disabled={isProcessing}
                      loading={isProcessing}
                    >
                      Analyze Image
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Processing Progress */}
          {isProcessing && (
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Processing with ML model...</span>
                <span className="text-primary font-medium">{processingProgress}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${processingProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="mt-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <div className="flex items-start space-x-3">
                <Icon name="AlertTriangle" size={20} className="text-destructive flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium text-destructive mb-1">Processing Error</h4>
                  <p className="text-sm text-destructive/80">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Model Info */}
          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <div className="flex items-start space-x-3">
              <Icon name="Brain" size={20} className="text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-foreground mb-1">ML Model Info</h4>
                <p className="text-xs text-muted-foreground">
                  Project: {roboflowService?.getModelInfo()?.projectName} • 
                  Version: {roboflowService?.getModelInfo()?.modelVersion} • 
                  Supports cattle and buffalo breed identification
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCaptureModal;