import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ onFiltersChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState({
    ageRange: { min: '', max: '' },
    gender: [],
    breedingStatus: [],
    healthStatus: [],
    location: '',
    dateRange: { start: '', end: '' },
    geneticValue: { min: '', max: '' }
  });

  const genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' }
  ];

  const breedingStatusOptions = [
    { value: 'breeding', label: 'Active Breeding' },
    { value: 'pregnant', label: 'Pregnant' },
    { value: 'lactating', label: 'Lactating' },
    { value: 'dry', label: 'Dry Period' },
    { value: 'retired', label: 'Retired' }
  ];

  const healthStatusOptions = [
    { value: 'excellent', label: 'Excellent' },
    { value: 'good', label: 'Good' },
    { value: 'fair', label: 'Fair' },
    { value: 'attention', label: 'Needs Attention' }
  ];

  const locationOptions = [
    { value: 'north-pasture', label: 'North Pasture' },
    { value: 'south-field', label: 'South Field' },
    { value: 'east-meadow', label: 'East Meadow' },
    { value: 'west-range', label: 'West Range' }
  ];

  const handleFilterChange = (filterType, value) => {
    const newFilters = { ...filters, [filterType]: value };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const handleCheckboxChange = (filterType, value, checked) => {
    const currentValues = filters?.[filterType] || [];
    const newValues = checked 
      ? [...currentValues, value]
      : currentValues?.filter(v => v !== value);
    
    handleFilterChange(filterType, newValues);
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      ageRange: { min: '', max: '' },
      gender: [],
      breedingStatus: [],
      healthStatus: [],
      location: '',
      dateRange: { start: '', end: '' },
      geneticValue: { min: '', max: '' }
    };
    setFilters(clearedFilters);
    onFiltersChange?.(clearedFilters);
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (filters?.ageRange?.min || filters?.ageRange?.max) count++;
    if (filters?.gender?.length > 0) count++;
    if (filters?.breedingStatus?.length > 0) count++;
    if (filters?.healthStatus?.length > 0) count++;
    if (filters?.location) count++;
    if (filters?.dateRange?.start || filters?.dateRange?.end) count++;
    if (filters?.geneticValue?.min || filters?.geneticValue?.max) count++;
    return count;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-agricultural">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon name="Filter" size={20} color="var(--color-primary)" />
          <h3 className="font-semibold text-foreground">Advanced Filters</h3>
          {getActiveFilterCount() > 0 && (
            <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
              {getActiveFilterCount()} active
            </span>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={clearAllFilters}
            disabled={getActiveFilterCount() === 0}
          >
            Clear All
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <Icon name={isExpanded ? 'ChevronUp' : 'ChevronDown'} size={20} />
          </Button>
        </div>
      </div>
      {isExpanded && (
        <div className="p-4 space-y-6">
          {/* Age Range */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">Age Range (months)</label>
            <div className="grid grid-cols-2 gap-3">
              <Input
                type="number"
                placeholder="Min age"
                value={filters?.ageRange?.min}
                onChange={(e) => handleFilterChange('ageRange', { ...filters?.ageRange, min: e?.target?.value })}
              />
              <Input
                type="number"
                placeholder="Max age"
                value={filters?.ageRange?.max}
                onChange={(e) => handleFilterChange('ageRange', { ...filters?.ageRange, max: e?.target?.value })}
              />
            </div>
          </div>

          {/* Gender */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">Gender</label>
            <div className="space-y-2">
              {genderOptions?.map((option) => (
                <Checkbox
                  key={option?.value}
                  label={option?.label}
                  checked={filters?.gender?.includes(option?.value)}
                  onChange={(e) => handleCheckboxChange('gender', option?.value, e?.target?.checked)}
                />
              ))}
            </div>
          </div>

          {/* Breeding Status */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">Breeding Status</label>
            <div className="space-y-2">
              {breedingStatusOptions?.map((option) => (
                <Checkbox
                  key={option?.value}
                  label={option?.label}
                  checked={filters?.breedingStatus?.includes(option?.value)}
                  onChange={(e) => handleCheckboxChange('breedingStatus', option?.value, e?.target?.checked)}
                />
              ))}
            </div>
          </div>

          {/* Health Status */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">Health Status</label>
            <div className="space-y-2">
              {healthStatusOptions?.map((option) => (
                <Checkbox
                  key={option?.value}
                  label={option?.label}
                  checked={filters?.healthStatus?.includes(option?.value)}
                  onChange={(e) => handleCheckboxChange('healthStatus', option?.value, e?.target?.checked)}
                />
              ))}
            </div>
          </div>

          {/* Location */}
          <div>
            <Select
              label="Location"
              placeholder="Select location"
              options={locationOptions}
              value={filters?.location}
              onChange={(value) => handleFilterChange('location', value)}
              clearable
            />
          </div>

          {/* Date Range */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">Date Range</label>
            <div className="grid grid-cols-2 gap-3">
              <Input
                type="date"
                label="Start Date"
                value={filters?.dateRange?.start}
                onChange={(e) => handleFilterChange('dateRange', { ...filters?.dateRange, start: e?.target?.value })}
              />
              <Input
                type="date"
                label="End Date"
                value={filters?.dateRange?.end}
                onChange={(e) => handleFilterChange('dateRange', { ...filters?.dateRange, end: e?.target?.value })}
              />
            </div>
          </div>

          {/* Genetic Value Range */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">Genetic Value Range</label>
            <div className="grid grid-cols-2 gap-3">
              <Input
                type="number"
                placeholder="Min value"
                min="0"
                max="10"
                step="0.1"
                value={filters?.geneticValue?.min}
                onChange={(e) => handleFilterChange('geneticValue', { ...filters?.geneticValue, min: e?.target?.value })}
              />
              <Input
                type="number"
                placeholder="Max value"
                min="0"
                max="10"
                step="0.1"
                value={filters?.geneticValue?.max}
                onChange={(e) => handleFilterChange('geneticValue', { ...filters?.geneticValue, max: e?.target?.value })}
              />
            </div>
          </div>

          {/* Apply Filters Button */}
          <div className="pt-4 border-t border-border">
            <Button 
              variant="default" 
              fullWidth 
              iconName="Search" 
              iconPosition="left"
              onClick={() => onFiltersChange?.(filters)}
            >
              Apply Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;