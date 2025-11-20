// src/pages/cattle-breed-recognition-dashboard/components/RecognitionHistoryTable.jsx
import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RecognitionHistoryTable = ({ data, onDeleteAll }) => {
  const [sortField, setSortField] = useState('timestamp');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const handleSort = (field) => {                           // <-- removed :string
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedData = [...data].sort((a, b) => {
    let aValue = a[sortField];
    let bValue = b[sortField];

    if (sortField === 'timestamp') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }
    return sortDirection === 'asc' ? (aValue > bValue ? 1 : -1) : (aValue < bValue ? 1 : -1);
  });

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const paginatedData = sortedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  /* -------  EMPTY STATE  ------- */
  if (!data.length)
    return (
      <div className="agricultural-card">
        <div className="agricultural-card-content p-6 text-center">
          <Icon name="History" size={40} className="mx-auto mb-3 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">No recognition history yet.</p>
        </div>
      </div>
    );

  /* -------  COLOURS / ICONS  ------- */
  const getConfidenceColor = (c) =>
    c >= 90 ? 'text-success bg-success/10' : c >= 70 ? 'text-warning bg-warning/10' : 'text-error bg-error/10';

  const getQualityIcon = (q) => {
    switch (q) {
      case 'high': return 'CheckCircle';
      case 'medium': return 'AlertCircle';
      case 'low': return 'XCircle';
      default: return 'HelpCircle';
    }
  };
  const getQualityColor = (q) => {
    switch (q) {
      case 'high': return 'text-success';
      case 'medium': return 'text-warning';
      case 'low': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <Icon name="ArrowUpDown" size={14} className="text-muted-foreground" />;
    return <Icon name={sortDirection === 'asc' ? 'ArrowUp' : 'ArrowDown'} size={14} className="text-primary" />;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-agricultural">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name="History" size={16} color="var(--color-accent)" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Recognition History</h3>
              <p className="text-sm text-muted-foreground">Recent breed identification results</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" iconName="Download">Export</Button>
            <Button variant="outline" size="sm" iconName="Filter">Filter</Button>
            <Button
              variant="outline"
              size="sm"
              iconName="Trash2"
              onClick={() => {
                if (window.confirm('Delete every history record? This cannot be undone.')) {
                  onDeleteAll?.();
                  setCurrentPage(1);
                }
              }}
              className="text-error border-error hover:bg-error/10"
            >
              Delete all
            </Button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/30">
            <tr>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Image</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground cursor-pointer" onClick={() => handleSort('timestamp')}>
                <div className="flex items-center space-x-1"><span>Timestamp</span><SortIcon field="timestamp" /></div>
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground cursor-pointer" onClick={() => handleSort('breed')}>
                <div className="flex items-center space-x-1"><span>Breed</span><SortIcon field="breed" /></div>
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground cursor-pointer" onClick={() => handleSort('confidence')}>
                <div className="flex items-center space-x-1"><span>Confidence</span><SortIcon field="confidence" /></div>
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground cursor-pointer" onClick={() => handleSort('imageQuality')}>
                <div className="flex items-center space-x-1"><span>Quality</span><SortIcon field="imageQuality" /></div>
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground cursor-pointer" onClick={() => handleSort('processingTime')}>
                <div className="flex items-center space-x-1"><span>Processing Time</span><SortIcon field="processingTime" /></div>
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((item) => (
              <tr key={item.id} className="border-b border-border hover:bg-muted/20 transition-agricultural">
                <td className="p-4"><Image src={item.imageUrl} alt="Cattle" className="w-12 h-12 rounded-lg object-cover" /></td>
                <td className="p-4">
                  <div className="text-sm text-foreground">{new Date(item.timestamp).toLocaleDateString()}</div>
                  <div className="text-xs text-muted-foreground">{new Date(item.timestamp).toLocaleTimeString()}</div>
                </td>
                <td className="p-4">
                  <div className="text-sm font-medium text-foreground">{item.breed}</div>
                  {item.alternativeBreeds && <div className="text-xs text-muted-foreground">Alt: {item.alternativeBreeds.join(', ')}</div>}
                </td>
                <td className="p-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getConfidenceColor(item.confidence)}`}>
                    {item.confidence}%
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-1">
                    <Icon name={getQualityIcon(item.imageQuality)} size={14} className={getQualityColor(item.imageQuality)} />
                    <span className={`text-xs font-medium ${getQualityColor(item.imageQuality)}`}>{item.imageQuality}</span>
                  </div>
                </td>
                <td className="p-4"><span className="text-sm text-foreground">{item.processingTime}ms</span></td>
                <td className="p-4">
                  <div className="flex items-center space-x-1">
                    <Button variant="ghost" size="sm" iconName="Eye" />
                    <Button variant="ghost" size="sm" iconName="Download" />
                    <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, sortedData.length)} of {sortedData.length} results
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)} iconName="ChevronLeft" />
            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const page = i + 1;
                return (
                  <Button key={page} variant={currentPage === page ? 'default' : 'ghost'} size="sm" onClick={() => setCurrentPage(page)}>
                    {page}
                  </Button>
                );
              })}
            </div>
            <Button variant="outline" size="sm" disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)} iconName="ChevronRight" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecognitionHistoryTable;