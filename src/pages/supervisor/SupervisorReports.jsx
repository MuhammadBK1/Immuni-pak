import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import apiService from '../../services/api';
import './SupervisorReports.css';

const COLORS = ['#2563eb', '#ea580c', '#dc2626', '#059669', '#9333ea'];

function SupervisorReports() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [reports, setReports] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dateRange, setDateRange] = useState('month');

  useEffect(() => {
    loadReports();
  }, [dateRange]);

  const loadReports = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getSupervisorReports(dateRange);
      setReports(data);
    } catch (err) {
      setError('Failed to load reports. Please try again.');
      console.error('Error loading reports:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleExport = (format) => {
    alert(`${format} export functionality would generate a ${format} file with all report data.`);
  };

  if (loading) {
    return (
      <div className="supervisor-reports-page">
        <div className="page-header">
          <div className="header-left">
            <button className="back-button" onClick={() => navigate('/supervisor/dashboard')}>
              <span className="back-icon">←</span>
              <span>Back</span>
            </button>
            <div className="page-title">
              <span className="title-icon">📈</span>
              <h1>Reports & Analytics</h1>
            </div>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            <span>Logout</span>
            <span className="logout-icon">→</span>
          </button>
        </div>
        <div className="loading-container">
          <p>Loading reports...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="supervisor-reports-page">
        <div className="page-header">
          <div className="header-left">
            <button className="back-button" onClick={() => navigate('/supervisor/dashboard')}>
              <span className="back-icon">←</span>
              <span>Back</span>
            </button>
            <div className="page-title">
              <span className="title-icon">📈</span>
              <h1>Reports & Analytics</h1>
            </div>
          </div>
          <button className="logout-button" onClick={handleLogout}>
            <span>Logout</span>
            <span className="logout-icon">→</span>
          </button>
        </div>
        <div className="error-container">
          <p>{error}</p>
          <button onClick={loadReports}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="supervisor-reports-page">
      <div className="page-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/supervisor/dashboard')}>
            <span className="back-icon">←</span>
            <span>Back</span>
          </button>
          <div className="page-title">
            <span className="title-icon">📈</span>
            <h1>Reports & Analytics</h1>
          </div>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          <span>Logout</span>
          <span className="logout-icon">→</span>
        </button>
      </div>

      <div className="reports-content">
        <div className="reports-header">
          <div className="date-range-selector">
            <label htmlFor="date-range">Date Range:</label>
            <select
              id="date-range"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
            >
              <option value="week">Last Week</option>
              <option value="month">Last Month</option>
              <option value="quarter">Last Quarter</option>
              <option value="year">Last Year</option>
            </select>
          </div>
          <div className="export-buttons">
            <button className="export-button" onClick={() => handleExport('PDF')}>
              <span>📄</span>
              <span>Export PDF</span>
            </button>
            <button className="export-button" onClick={() => handleExport('Excel')}>
              <span>📊</span>
              <span>Export Excel</span>
            </button>
          </div>
        </div>

        {reports && (
          <>
            <div className="chart-section">
              <h3 className="section-title">Daily Vaccination Trends</h3>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={reports.dailyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="completed" stroke="#059669" strokeWidth={2} name="Completed" />
                    <Line type="monotone" dataKey="pending" stroke="#ea580c" strokeWidth={2} name="Pending" />
                    <Line type="monotone" dataKey="missed" stroke="#dc2626" strokeWidth={2} name="Missed" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="chart-section">
              <h3 className="section-title">Worker Performance</h3>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={reports.workerPerformance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="workerName" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="completed" fill="#2563eb" name="Completed" />
                    <Bar dataKey="target" fill="#e0e0e0" name="Target" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="chart-section">
              <h3 className="section-title">Area-wise Distribution</h3>
              <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={reports.areaStats}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ area, value }) => `${area}: ${value}`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="completed"
                    >
                      {reports.areaStats.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="stats-table-section">
              <h3 className="section-title">Area Statistics</h3>
              <div className="stats-table">
                <table>
                  <thead>
                    <tr>
                      <th>Area</th>
                      <th>Completed</th>
                      <th>Pending</th>
                      <th>Missed</th>
                      <th>Total</th>
                      <th>Completion %</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reports.areaStats.map((area, index) => {
                      const total = area.completed + area.pending + area.missed;
                      const completionRate = ((area.completed / total) * 100).toFixed(1);
                      return (
                        <tr key={index}>
                          <td>{area.area}</td>
                          <td className="stat-completed">{area.completed}</td>
                          <td className="stat-pending">{area.pending}</td>
                          <td className="stat-missed">{area.missed}</td>
                          <td>{total}</td>
                          <td className={`completion-rate ${completionRate >= 80 ? 'high' : completionRate >= 60 ? 'medium' : 'low'}`}>
                            {completionRate}%
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default SupervisorReports;

