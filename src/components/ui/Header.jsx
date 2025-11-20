// src/components/ui/Header.jsx
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import { useAuth } from '../../hooks/useAuth';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/cattle-breed-recognition-dashboard',
      icon: 'Camera',
      description: 'Real-time cattle breed monitoring',
    },
    {
      label: 'Breed Analytics',
      path: '/herd-analytics-dashboard',
      icon: 'BarChart3',
      description: 'Strategic breeding analysis',
    },
    {
      label: 'Model Performance',
      path: '/model-performance-dashboard',
      icon: 'Activity',
      description: 'ML model monitoring',
    },
  ];

  const handleTabClick = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const isActiveTab = (path) => location?.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border shadow-agricultural">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo Section */}
        <div className="flex items-center space-x-3">
          <img
            src="/assets/images/sihlogo.jpg"
            alt="SIH Logo"
            className="h-10 w-auto object-contain"
          />
          <div className="hidden sm:block">
            <h1 className="text-xl font-semibold text-foreground">PashuMitra AI</h1>
            <p className="text-xs text-muted-foreground">Agricultural Intelligence Platform</p>
          </div>
        </div>

        {/* Desktop Navigation Tabs */}
        <nav className="hidden md:flex items-center space-x-1">
          {navigationItems?.map((item) => (
            <button
              key={item?.path}
              onClick={() => handleTabClick(item?.path)}
              className={`
                relative px-6 py-2 text-sm font-medium rounded-lg transition-agricultural
                ${
                  isActiveTab(item?.path)
                    ? 'bg-primary/10 text-primary border-b-2 border-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }
              `}
              title={item?.description}
            >
              <div className="flex items-center space-x-2">
                <Icon name={item?.icon} size={16} />
                <span>{item?.label}</span>
              </div>
            </button>
          ))}
        </nav>

        {/* Right Section - Status & Controls */}
        <div className="flex items-center space-x-3">
          {/* Real-time Status Indicator */}
          <div className="hidden lg:flex items-center space-x-2 px-3 py-1 bg-success/10 rounded-full">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-xs font-medium text-success">Live</span>
          </div>

          {/* Notification Center */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              className="relative"
            >
              <Icon name="Bell" size={20} />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-warning rounded-full text-xs flex items-center justify-center text-white">
                2
              </span>
            </Button>

            {/* Notification Dropdown */}
            {isNotificationOpen && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-card border border-border rounded-lg shadow-agricultural-lg z-50">
                <div className="p-4 border-b border-border">
                  <h3 className="font-semibold text-foreground">Notifications</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  <div className="p-3 border-b border-border hover:bg-muted transition-agricultural">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-warning rounded-full mt-2"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">Low Confidence Alert</p>
                        <p className="text-xs text-muted-foreground">Breed recognition confidence below 75% for 3 cattle</p>
                        <p className="text-xs text-muted-foreground mt-1">2 minutes ago</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 hover:bg-muted transition-agricultural">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">Model Update Complete</p>
                        <p className="text-xs text-muted-foreground">Breed recognition model v2.1 deployed successfully</p>
                        <p className="text-xs text-muted-foreground mt-1">15 minutes ago</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-3 border-t border-border">
                  <Button variant="ghost" size="sm" fullWidth>
                    View All Notifications
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* ----------------  AUTH BUTTONS  ---------------- */}
          {user ? (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/cattle-breed-recognition-dashboard')}
              >
                Dashboard
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={async () => {
                  await logout();
                  navigate('/');
                }}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="outline" size="sm">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="default" size="sm">
                  Register
                </Button>
              </Link>
            </>
          )}
          {/* -------------------------------------------------- */}

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={20} />
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <nav className="px-4 py-2 space-y-1">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleTabClick(item?.path)}
                className={`
                  w-full flex items-center space-x-3 px-3 py-2 text-sm font-medium rounded-lg transition-agricultural
                  ${
                    isActiveTab(item?.path)
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }
                `}
              >
                <Icon name={item?.icon} size={16} />
                <div className="text-left">
                  <div>{item?.label}</div>
                  <div className="text-xs text-muted-foreground">{item?.description}</div>
                </div>
              </button>
            ))}
          </nav>

          {/* Mobile Status Indicator */}
          <div className="px-4 py-2 border-t border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                <span className="text-xs font-medium text-success">System Online</span>
              </div>
              <span className="text-xs text-muted-foreground">Last update: 2 min ago</span>
            </div>
          </div>
        </div>
      )}

      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Overlay for notifications */}
      {isNotificationOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsNotificationOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;