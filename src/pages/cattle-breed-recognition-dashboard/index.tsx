// src/pages/cattle-breed-recognition-dashboard/index.tsx
import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import KPICard from './components/KPICard';
import BreedDistributionChart from './components/BreedDistributionChart';
import ConfidenceHistogram from './components/ConfidenceHistogram';
import RecognitionHistoryTable from './components/RecognitionHistoryTable';
import DashboardControls from './components/DashboardControls';
import ImageCapture from "./components/ImageCapture";
import ImageProcessingResults from './components/ImageProcessingResults';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import { useNavigate } from 'react-router-dom';

// ----------  NEW  ----------
import { subscribeUserHistory, addHistory } from '../../lib/history';
import { useAuth } from '../../hooks/useAuth';
// ----------------------------

const CattleBreedRecognitionDashboard = () => {
  const navigate = useNavigate();
  const { user, uid } = useAuth(); // <-- NEW

  const [confidenceThreshold, setConfidenceThreshold] = useState(75);
  const [dateRange, setDateRange] = useState('today');
  const [autoRefresh, setAutoRefresh] = useState('60');
  const [selectedBreed, setSelectedBreed] = useState(null);
  const [showImageCapture, setShowImageCapture] = useState(false);
  const [processingResults, setProcessingResults] = useState(null);
  const [recognitionHistory, setRecognitionHistory] = useState([]);
  const [totalProcessed, setTotalProcessed] = useState(2847);
  const [avgConfidence, setAvgConfidence] = useState(87.3);

  // Mock KPI data - will be updated with real processing results
  const [kpiData, setKpiData] = useState([
    {
      title: "Total Cattle Processed",
      value: "2,847",
      unit: "",
      trend: "up",
      trendValue: "+12.5%",
      icon: "Beef",
      color: "#2D5016",
      sparklineData: [2100, 2200, 2350, 2400, 2600, 2700, 2847]
    },
    {
      title: "Average Confidence",
      value: "87.3",
      unit: "%",
      trend: "up",
      trendValue: "+2.1%",
      icon: "Target",
      color: "#059669",
      sparklineData: [82, 84, 85, 86, 87, 88, 87.3]
    },
    {
      title: "Recognition Accuracy",
      value: "94.2",
      unit: "%",
      trend: "up",
      trendValue: "+0.8%",
      icon: "CheckCircle",
      color: "#F4A460",
      sparklineData: [92, 93, 93.5, 94, 94.1, 94.3, 94.2]
    },
    {
      title: "Processing Speed",
      value: "1.2",
      unit: "sec",
      trend: "down",
      trendValue: "-0.3s",
      icon: "Zap",
      color: "#D97706",
      sparklineData: [1.8, 1.6, 1.5, 1.4, 1.3, 1.2, 1.2]
    }
  ]);

  // Mock breed distribution data
  const [breedDistributionData, setBreedDistributionData] = useState([
    { breed: "Holstein", count: 847, percentage: 29.8, avgConfidence: 92.1 },
    { breed: "Gir", count: 623, percentage: 21.9, avgConfidence: 88.7 },
    { breed: "Sahiwal", count: 456, percentage: 16.0, avgConfidence: 85.3 },
    { breed: "Tharparkar", count: 312, percentage: 11.0, avgConfidence: 89.2 },
    { breed: "Red_Sindhi", count: 289, percentage: 10.2, avgConfidence: 86.8 },
    { breed: "Holstein_friesian", count: 198, percentage: 7.0, avgConfidence: 84.5 },
    { breed: "Other", count: 122, percentage: 4.3, avgConfidence: 78.9 }
  ]);

  // Mock confidence histogram data
  const confidenceHistogramData = [
    { range: "50-59", count: 23 },
    { range: "60-69", count: 67 },
    { range: "70-79", count: 156 },
    { range: "80-89", count: 892 },
    { range: "90-95", count: 1709 }
  ];

  // Mock recent alerts data
  const recentAlertsData = [
    {
      id: "alert_001",
      type: "low_confidence",
      title: "Low Confidence Alert",
      message: "3 cattle detected with confidence below 75%",
      timestamp: new Date(Date.now() - 120000),
      actionRequired: true
    },
    {
      id: "alert_002",
      type: "model_update",
      title: "Model Update Complete",
      message: "Breed recognition model v2.1 deployed successfully",
      timestamp: new Date(Date.now() - 900000),
      actionRequired: false
    },
    {
      id: "alert_003",
      type: "processing_error",
      title: "Processing Error",
      message: "Failed to process 2 images due to format issues",
      timestamp: new Date(Date.now() - 1800000),
      actionRequired: true
    },
    {
      id: "alert_004",
      type: "system",
      title: "System Maintenance",
      message: "Scheduled maintenance completed at 02:00 AM",
      timestamp: new Date(Date.now() - 3600000),
      actionRequired: false
    }
  ];

  // ----------  NEW  ----------
  // real-time listener while user is logged in
  useEffect(() => {
    if (!uid) return;
    const unsub = subscribeUserHistory(setRecognitionHistory);
    return unsub;
  }, [uid]);
  // ----------------------------

  const handleImageCapture = () => setShowImageCapture(true);
  const handleCloseImageCapture = () => setShowImageCapture(false);

  const handleImageProcessed = (results) => {
    setShowImageCapture(false);
    setProcessingResults(results);
  };

  // ----------  NEW  ----------
  // src/pages/cattle-breed-recognition-dashboard/index.tsx
// src/pages/cattle-breed-recognition-dashboard/index.tsx
const handleSaveResult = async (raw) => {
  console.log('🔥 SAVE clicked – results:', raw);

  // 1. keep only serialisable fields
  const clean = {
    success: raw.success ?? false,
    breed: raw.breed ?? 'unknown',
    confidence: raw.confidence ?? 0,
    predictions: raw.predictions ?? [],
    alternativeBreeds: raw.alternativeBreeds ?? [],
    imageUrl: raw.imageUrl ?? '',
    timestamp: new Date(), // client stamp
    processingTime: raw.processingTime ?? 0,
    metadata: {
      filename: raw.metadata?.filename ?? '',
      imageQuality: raw.metadata?.imageQuality ?? '',
      fileSize: raw.metadata?.fileSize ?? 0,
      modelVersion: raw.metadata?.modelVersion ?? 1,
      projectId: raw.metadata?.projectId ?? '',
      totalDetections: raw.metadata?.totalDetections ?? 1,
    },
  };

  // 2. deep-remove any remaining undefined
  const final = JSON.parse(JSON.stringify(clean));

  try {
    await addHistory(final);
    console.log('✅ Firestore doc added');
  } catch (e) {
    console.error('❌ Firestore error:', e);
  }
};
  // ----------------------------

  const handleCloseResults = () => setProcessingResults(null);

  const handleExport = () => console.log('Exporting dashboard data...');
  const handleBreedFilter = (breed) => setSelectedBreed(breed);

  useEffect(() => {
    if (autoRefresh === 'off') return;
    const interval = setInterval(() => console.log('Refreshing data...'), parseInt(autoRefresh) * 1000);
    return () => clearInterval(interval);
  }, [autoRefresh]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <DashboardControls
            confidenceThreshold={confidenceThreshold}
            onConfidenceChange={setConfidenceThreshold}
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
            autoRefresh={autoRefresh}
            onAutoRefreshChange={setAutoRefresh}
            onExport={handleExport}
            onImageCapture={handleImageCapture}
          />

          {/* KPI Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {kpiData?.map((kpi, index) => (
              <KPICard key={index} {...kpi} />
            ))}
          </div>

          {/* Main Charts Section */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
            <div className="xl:col-span-2">
              <BreedDistributionChart data={breedDistributionData} onBreedFilter={handleBreedFilter} />
            </div>

            {/* Recent Alerts Card */}
            <div className="xl:col-span-1">
              <div className="agricultural-card">
                <div className="agricultural-card-header">
                  <h3 className="agricultural-card-title">Recent Alerts</h3>
                </div>
                <div className="agricultural-card-content p-4">
                  {recentAlertsData.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No alerts</p>
                  ) : (
                    <div className="space-y-3">
                      {recentAlertsData.map((alert) => (
                        <div
                          key={alert.id}
                          className="flex items-start space-x-3 p-3 rounded-lg border border-border hover:bg-muted transition-agricultural"
                        >
                          <div
                            className={`w-2 h-2 rounded-full mt-1.5 ${
                              alert.type === 'low_confidence' || alert.type === 'processing_error'
                                ? 'bg-warning'
                                : alert.type === 'model_update'
                                ? 'bg-success'
                                : 'bg-muted-foreground'
                            }`}
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-medium text-foreground">{alert.title}</p>
                              {alert.actionRequired && (
                                <span className="text-xs bg-warning/10 text-warning px-2 py-0.5 rounded">Action</span>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">{alert.message}</p>
                            <p className="text-xs text-muted-foreground mt-2">
                              {new Date(alert.timestamp).toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full mt-4"
                    onClick={() => navigate('/alerts')}
                  >
                    View All Alerts
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Confidence Histogram */}
          <div className="mb-8">
            <ConfidenceHistogram data={confidenceHistogramData} />
          </div>

          {/* ----------  NEW  ---------- */}
          {/* Recognition History Table - USER ONLY */}
          <div className="mb-8">
            {uid ? (
              <RecognitionHistoryTable data={recognitionHistory} />
            ) : (
              <div className="agricultural-card">
                <div className="agricultural-card-content p-6 text-center">
                  <Icon name="LogIn" size={40} className="mx-auto mb-3 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">Please log in to see your personal recognition history.</p>
                  <Button
                    variant="default"
                    size="sm"
                    className="mt-4"
                    onClick={() => navigate('/login')}
                  >
                    Login
                  </Button>
                </div>
              </div>
            )}
          </div>
          {/* -------------------------------- */}
        </div>
      </main>

      {/* Image Capture Modal */}
      <ImageCapture
        isOpen={showImageCapture}
        onClose={handleCloseImageCapture}
        onImageProcessed={handleImageProcessed}
      />

      {/* Processing Results Modal */}
      {processingResults && (
        <ImageProcessingResults
          results={processingResults}
          onClose={handleCloseResults}
          onSaveResult={handleSaveResult}
        />
      )}
    </div>
  );
};

export default CattleBreedRecognitionDashboard;