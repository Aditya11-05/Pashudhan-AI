import React, { useState } from 'react';
import { Upload, Pause, Play, Square, MoreVertical, Eye } from 'lucide-react';

const ProcessingQueueTable = ({ processingMode }) => {
  const [selectedJobs, setSelectedJobs] = useState([]);

  const queueData = [
    {
      id: 'JOB001',
      batchName: 'Morning Herd Batch #1',
      type: 'Cattle',
      images: 45,
      status: 'Processing',
      progress: 68,
      priority: 'High',
      startTime: '09:15 AM',
      estimatedCompletion: '09:22 AM',
      confidence: 94.2
    },
    {
      id: 'JOB002',
      batchName: 'Buffalo Group A',
      type: 'Buffalo',
      images: 32,
      status: 'Queued',
      progress: 0,
      priority: 'Medium',
      startTime: '-',
      estimatedCompletion: '09:25 AM',
      confidence: null
    },
    {
      id: 'JOB003',
      batchName: 'Mixed Livestock Batch',
      type: 'Mixed',
      images: 78,
      status: 'Paused',
      progress: 23,
      priority: 'Low',
      startTime: '08:45 AM',
      estimatedCompletion: '09:35 AM',
      confidence: 87.5
    },
    {
      id: 'JOB004',
      batchName: 'Evening Cattle Check',
      type: 'Cattle',
      images: 56,
      status: 'Completed',
      progress: 100,
      priority: 'High',
      startTime: '08:30 AM',
      estimatedCompletion: 'Completed',
      confidence: 96.8
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Processing':
        return 'bg-blue-100 text-blue-800';
      case 'Queued':
        return 'bg-yellow-100 text-yellow-800';
      case 'Paused':
        return 'bg-orange-100 text-orange-800';
      case 'Completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'text-red-600 bg-red-50';
      case 'Medium':
        return 'text-yellow-600 bg-yellow-50';
      case 'Low':
        return 'text-green-600 bg-green-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const handleJobAction = (jobId, action) => {
    console.log(`${action} job ${jobId}`);
  };

  const handleBulkUpload = () => {
    console.log('Opening bulk upload dialog');
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header with Controls */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Processing Queue Management</h2>
            <p className="text-sm text-gray-600 mt-1">Monitor and control image processing jobs</p>
          </div>
          
          {/* Batch Upload Controls */}
          <div className="flex items-center space-x-3">
            <select className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>
            
            <button
              onClick={handleBulkUpload}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              <Upload className="w-4 h-4" />
              <span>Batch Upload</span>
            </button>
          </div>
        </div>
      </div>

      {/* Queue Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 focus:ring-blue-500"
                />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job Details</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progress</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timing</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Preview</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {queueData?.map((job) => (
              <tr key={job?.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 focus:ring-blue-500"
                  />
                </td>
                
                <td className="px-6 py-4">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{job?.batchName}</div>
                    <div className="text-sm text-gray-500">{job?.id} • {job?.type} • {job?.images} images</div>
                  </div>
                </td>
                
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(job?.status)}`}>
                    {job?.status}
                  </span>
                </td>
                
                <td className="px-6 py-4">
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${job?.progress}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-600">{job?.progress}%</div>
                  {job?.confidence && (
                    <div className="text-xs text-green-600 mt-1">Confidence: {job?.confidence}%</div>
                  )}
                </td>
                
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${getPriorityColor(job?.priority)}`}>
                    {job?.priority}
                  </span>
                </td>
                
                <td className="px-6 py-4 text-sm text-gray-900">
                  <div>Start: {job?.startTime}</div>
                  <div>ETC: {job?.estimatedCompletion}</div>
                </td>
                
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className="text-blue-600 hover:text-blue-800">
                    <Eye className="w-4 h-4" />
                  </button>
                </td>
                
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    {job?.status === 'Processing' && (
                      <button
                        onClick={() => handleJobAction(job?.id, 'pause')}
                        className="text-orange-600 hover:text-orange-800"
                        title="Pause"
                      >
                        <Pause className="w-4 h-4" />
                      </button>
                    )}
                    {job?.status === 'Paused' && (
                      <button
                        onClick={() => handleJobAction(job?.id, 'resume')}
                        className="text-green-600 hover:text-green-800"
                        title="Resume"
                      >
                        <Play className="w-4 h-4" />
                      </button>
                    )}
                    {(job?.status === 'Processing' || job?.status === 'Paused') && (
                      <button
                        onClick={() => handleJobAction(job?.id, 'cancel')}
                        className="text-red-600 hover:text-red-800"
                        title="Cancel"
                      >
                        <Square className="w-4 h-4" />
                      </button>
                    )}
                    <button className="text-gray-600 hover:text-gray-800">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProcessingQueueTable;