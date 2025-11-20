// src/Routes.tsx
import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "/src/components/ScrollToTop";
import ErrorBoundary from "/src/components/ErrorBoundary";
import NotFound from "/src/pages/NotFound";

import CattleBreedRecognitionDashboard from './pages/cattle-breed-recognition-dashboard';
import HerdAnalyticsDashboard from './pages/herd-analytics-dashboard';
import ModelPerformanceDashboard from './pages/model-performance-dashboard';
import OperationsManagementDashboard from './pages/operations-management-dashboard';

// ----  NEW  ----
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <RouterRoutes>
          {/* Core dashboards */}
          <Route path="/" element={<CattleBreedRecognitionDashboard />} />
          <Route path="/cattle-breed-recognition-dashboard" element={<CattleBreedRecognitionDashboard />} />
          <Route path="/herd-analytics-dashboard" element={<HerdAnalyticsDashboard />} />
          <Route path="/model-performance-dashboard" element={<ModelPerformanceDashboard />} />
          <Route path="/operations-management-dashboard" element={<OperationsManagementDashboard />} />

          {/* Auth routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* 404 catch-all */}
          <Route path="*" element={<NotFound />} />
        </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;