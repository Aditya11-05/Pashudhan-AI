import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import ModelVersionSelector from './components/ModelVersionSelector';
import PerformanceKPICards from './components/PerformanceKPICards';
import AccuracyTrendsChart from './components/AccuracyTrendsChart';
import APIHealthPanel from './components/APIHealthPanel';
import ConfusionMatrixHeatmap from './components/ConfusionMatrixHeatmap';
import DataQualityTracker from './components/DataQualityTracker';

const ModelPerformanceDashboard = () => {
  const [selectedVersion, setSelectedVersion] = useState('v2.1');
  const [selectedPeriod, setSelectedPeriod] = useState('daily');
  const [isComparisonMode, setIsComparisonMode] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Mock data for KPI cards
  const kpiData = {
    accuracy: 92.4,
    responseTime: 185,
    falsePositiveRate: 3.2,
    throughput: 127
  };

  // Mock data for accuracy trends chart
  const chartData = [
    { time: '00:00', Holstein: 94.2, Angus: 91.8, Hereford: 89.5, Jersey: 93.1, Charolais: 88.7, Simmental: 90.3 },
    { time: '04:00', Holstein: 93.8, Angus: 92.1, Hereford: 90.2, Jersey: 92.8, Charolais: 89.1, Simmental: 91.0 },
    { time: '08:00', Holstein: 94.5, Angus: 91.5, Hereford: 88.9, Jersey: 93.4, Charolais: 87.8, Simmental: 90.8 },
    { time: '12:00', Holstein: 93.2, Angus: 90.8, Hereford: 89.8, Jersey: 92.5, Charolais: 88.9, Simmental: 91.2 },
    { time: '16:00', Holstein: 94.1, Angus: 92.3, Hereford: 90.5, Jersey: 93.0, Charolais: 89.4, Simmental: 90.7 },
    { time: '20:00', Holstein: 93.9, Angus: 91.9, Hereford: 89.7, Jersey: 92.9, Charolais: 88.6, Simmental: 91.1 }
  ];

  // Mock data for API health
  const healthData = {
    successRate: 99.2,
    avgResponseTime: 185,
    rateLimitUsage: 68,
    activeConnections: 24
  };

  // Mock data for confusion matrix
  const confusionMatrixData = {
    classes: ['Holstein', 'Angus', 'Hereford', 'Jersey', 'Charolais', 'Simmental'],
    matrix: [
      [245, 3, 1, 0, 2, 1],
      [2, 198, 4, 1, 0, 3],
      [1, 5, 187, 2, 1, 0],
      [0, 1, 3, 156, 0, 2],
      [3, 0, 2, 1, 143, 1],
      [2, 4, 0, 1, 2, 178]
    ]
  };

  // Mock data for data quality
  const qualityData = {
    imageQuality: {
      excellent: 62.4,
      good: 27.2,
      fair: 7.8,
      poor: 2.6
    },
    retrainingMetrics: {
      accuracyDrop: 2.3,
      newDataVolume: 1247,
      annotationQuality: 94.2,
      driftScore: 0.23
    }
  };

  // Auto-refresh data every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
      // In a real app, this would trigger data fetching
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const handleVersionChange = (version) => {
    setSelectedVersion(version);
    // In a real app, this would trigger data fetching for the selected version
  };

  const handlePeriodChange = (period) => {
    setSelectedPeriod(period);
    // In a real app, this would trigger data fetching for the selected period
  };

  const handleToggleComparison = () => {
    setIsComparisonMode(!isComparisonMode);
    // In a real app, this would modify chart data to show comparison
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Model Performance Dashboard</h1>
                <p className="text-muted-foreground mt-2">
                  Technical insights for ML model monitoring and Roboflow integration performance
                </p>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                  <span>Real-time monitoring active</span>
                </div>
                <div>
                  Last updated: {lastUpdated?.toLocaleTimeString()}
                </div>
              </div>
            </div>
          </div>

          {/* Model Version Selector */}
          <ModelVersionSelector
            selectedVersion={selectedVersion}
            onVersionChange={handleVersionChange}
            selectedPeriod={selectedPeriod}
            onPeriodChange={handlePeriodChange}
            isComparisonMode={isComparisonMode}
            onToggleComparison={handleToggleComparison}
          />

          {/* Performance KPI Cards */}
          <PerformanceKPICards kpiData={kpiData} />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-6">
            {/* Accuracy Trends Chart - 12 columns */}
            <div className="xl:col-span-3">
              <AccuracyTrendsChart 
                chartData={chartData} 
                isComparisonMode={isComparisonMode} 
              />
            </div>

            {/* API Health Panel - 4 columns */}
            <div className="xl:col-span-1">
              <APIHealthPanel healthData={healthData} />
            </div>
          </div>

          {/* Bottom Section Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Confusion Matrix */}
            <div>
              <ConfusionMatrixHeatmap matrixData={confusionMatrixData} />
            </div>

            {/* Data Quality Tracker */}
            <div>
              <DataQualityTracker qualityData={qualityData} />
            </div>
          </div>

          {/* Footer Info */}
          <div className="mt-8 p-4 bg-muted/30 border border-border rounded-lg">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-4">
                <span>Model Version: {selectedVersion}</span>
                <span>•</span>
                <span>Roboflow API: Connected</span>
                <span>•</span>
                <span>Data Retention: 90 days</span>
              </div>
              
              <div className="flex items-center gap-4">
                <span>Next automated check: 5h 23m</span>
                <span>•</span>
                <span>© {new Date()?.getFullYear()} Cattle Analytics Hub</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ModelPerformanceDashboard;