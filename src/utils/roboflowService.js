import axios from 'axios';

class RoboflowService {
  constructor() {
    this.apiKey = import.meta.env?.VITE_ROBOFLOW_API_KEY;
    this.projectName = import.meta.env?.VITE_ROBOFLOW_PROJECT_NAME;
    this.projectId = import.meta.env?.VITE_ROBOFLOW_PROJECT_ID;
    this.modelVersion = import.meta.env?.VITE_ROBOFLOW_MODEL_VERSION;
    this.baseUrl = 'https://detect.roboflow.com';
  }

  /**
   * Validates if the service is properly configured
   */
  isConfigured() {
    return !!(this.apiKey && this.projectName && this.projectId && this.modelVersion);
  }

  /**
   * Converts image file to base64
   */
  async fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result?.split(',')[1] || '');
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  /**
   * Predicts cattle/buffalo breed from image
   */
  async predictBreed(imageFile, options = {}) {
    try {
      if (!this.isConfigured()) {
        throw new Error('Roboflow service not properly configured. Check environment variables.');
      }

      const {
        confidence = 0.5,
        overlap = 0.5,
        format = 'json'
      } = options;

      // Convert image to base64
      const base64Image = await this.fileToBase64(imageFile);
      
      // Prepare the API endpoint with query parameters (Roboflow expects API key as query param)
      const endpoint = `${this.baseUrl}/${this.projectId}/${this.modelVersion}`;
      
      // Prepare request parameters as query string
      const queryParams = new URLSearchParams({
        api_key: this.apiKey,
        confidence: confidence.toString(),
        overlap: overlap.toString()
      });

      // Make API request with form data (Roboflow expects multipart/form-data or specific format)
      const formData = new FormData();
      formData?.append('file', imageFile);

      // First try with FormData approach
      let response;
      try {
        response = await axios?.post(`${endpoint}?${queryParams?.toString()}`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          timeout: 30000 // 30 second timeout
        });
      } catch (formDataError) {
        // If FormData fails, try with base64 JSON approach
        console.log('FormData approach failed, trying base64 JSON...');
        
        const jsonPayload = {
          image: base64Image
        };

        response = await axios?.post(`${endpoint}?${queryParams?.toString()}`, jsonPayload, {
          headers: {
            'Content-Type': 'application/json',
          },
          timeout: 30000 // 30 second timeout
        });
      }

      return this.processRoboflowResponse(response?.data, imageFile);

    } catch (error) {
      console.error('Roboflow prediction error:', error);
      
      if (error?.code === 'ECONNABORTED') {
        throw new Error('Request timeout. The image processing took too long.');
      }
      
      if (error?.response?.status === 400) {
        throw new Error('Invalid image format or request parameters. Please check your image file.');
      }
      
      if (error?.response?.status === 401) {
        throw new Error('Authentication failed. Please verify your Roboflow API key and project configuration.');
      }
      
      if (error?.response?.status === 404) {
        throw new Error('Model or project not found. Please verify your project ID and model version.');
      }

      if (error?.response?.status === 429) {
        throw new Error('Rate limit exceeded. Please wait a moment before trying again.');
      }

      // Log more detailed error information for debugging
      if (error?.response) {
        console.error('Response status:', error?.response?.status);
        console.error('Response data:', error?.response?.data);
        console.error('Response headers:', error?.response?.headers);
      }

      throw new Error(error.message || 'Failed to process image with Roboflow ML model.');
    }
  }

  /**
   * Process and format the Roboflow API response
   */
  processRoboflowResponse(roboflowData, originalFile) {
    const predictions = roboflowData?.predictions || [];
    
    if (predictions?.length === 0) {
      return {
        success: false,
        breed: 'Unknown',
        confidence: 0,
        message: 'No cattle or buffalo detected in the image',
        predictions: [],
        metadata: {
          filename: originalFile?.name || 'unknown.jpg',
          fileSize: originalFile?.size || 0,
          imageQuality: this.assessImageQuality(originalFile),
          processingTime: Date.now(),
          modelVersion: this.modelVersion,
          projectId: this.projectId
        }
      };
    }

    // Get the highest confidence prediction
    const topPrediction = predictions?.reduce((prev, current) => {
      return (prev?.confidence > current?.confidence) ? prev : current;
    });

    // Map class names to more readable breed names
    const breedName = this.mapBreedName(topPrediction?.class);
    
    // Get alternative predictions
    const alternativeBreeds = predictions?.filter(p => p?.class !== topPrediction?.class)?.sort((a, b) => b?.confidence - a?.confidence)?.slice(0, 3)?.map(p => this.mapBreedName(p?.class));

    return {
      success: true,
      breed: breedName,
      confidence: Math.round(topPrediction?.confidence * 100) / 100,
      predictions: predictions?.map(p => ({
        breed: this.mapBreedName(p?.class),
        confidence: Math.round(p?.confidence * 100) / 100,
        boundingBox: {
          x: p?.x,
          y: p?.y,
          width: p?.width,
          height: p?.height
        }
      })),
      alternativeBreeds,
      metadata: {
        filename: originalFile?.name || 'unknown.jpg',
        fileSize: originalFile?.size || 0,
        imageQuality: this.assessImageQuality(originalFile),
        processingTime: Date.now(),
        modelVersion: this.modelVersion,
        projectId: this.projectId,
        totalDetections: predictions?.length
      }
    };
  }

  /**
   * Map model class names to readable breed names
   */
  mapBreedName(className) {
    const breedMapping = {
      'holstein': 'Holstein',
      'angus': 'Angus',
      'hereford': 'Hereford',
      'charolais': 'Charolais',
      'simmental': 'Simmental',
      'limousin': 'Limousin',
      'brahman': 'Brahman',
      'jersey': 'Jersey',
      'buffalo': 'Water Buffalo',
      'cattle': 'Cattle (General)',
      // Add more mappings as needed based on your model's classes
    };

    return breedMapping?.[className?.toLowerCase()] || className || 'Unknown Breed';
  }

  /**
   * Assess image quality based on file properties
   */
  assessImageQuality(file) {
    if (!file) return 'unknown';
    
    const fileSizeMB = file?.size / (1024 * 1024);
    
    if (fileSizeMB < 0.1) return 'low';
    if (fileSizeMB < 1) return 'medium';
    return 'high';
  }

  /**
   * Validate image file before processing
   */
  validateImageFile(file) {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    const maxSize = 10 * 1024 * 1024; // 10MB
    const minSize = 1024; // 1KB

    if (!file) {
      throw new Error('No image file provided');
    }

    if (!allowedTypes?.includes(file?.type)) {
      throw new Error('Invalid image format. Please use JPEG, PNG, or WebP.');
    }

    if (file?.size > maxSize) {
      throw new Error('Image file is too large. Maximum size is 10MB.');
    }

    if (file?.size < minSize) {
      throw new Error('Image file is too small. Minimum size is 1KB.');
    }

    return true;
  }

  /**
   * Test API connection and configuration
   */
  async testConnection() {
    try {
      if (!this.isConfigured()) {
        return {
          success: false,
          message: 'Roboflow service not properly configured. Check environment variables.'
        };
      }

      // Create a simple test request to validate credentials
      const testEndpoint = `${this.baseUrl}/${this.projectId}/${this.modelVersion}`;
      const queryParams = new URLSearchParams({
        api_key: this.apiKey
      });

      // Make a simple GET request to test the endpoint
      let response = await axios?.get(`${testEndpoint}?${queryParams?.toString()}`, {
        timeout: 10000
      });

      return {
        success: true,
        message: 'Roboflow API connection successful',
        status: response?.status
      };

    } catch (error) {
      return {
        success: false,
        message: `Connection test failed: ${error?.response?.status === 401 ? 'Invalid API credentials' : error?.message}`,
        status: error?.response?.status || 'unknown'
      };
    }
  }

  /**
   * Get model information and statistics
   */
  getModelInfo() {
    return {
      projectName: this.projectName,
      projectId: this.projectId,
      modelVersion: this.modelVersion,
      isConfigured: this.isConfigured(),
      supportedFormats: ['JPEG', 'JPG', 'PNG', 'WebP'],
      maxFileSize: '10MB',
      expectedClasses: [
        'Holstein', 'Angus', 'Hereford', 'Charolais', 
        'Simmental', 'Limousin', 'Brahman', 'Jersey',
        'Water Buffalo', 'Cattle (General)'
      ]
    };
  }
}

// Create and export a singleton instance
const roboflowService = new RoboflowService();
export default roboflowService;