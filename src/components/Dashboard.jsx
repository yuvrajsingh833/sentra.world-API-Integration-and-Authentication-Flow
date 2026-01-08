import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';
import { apiService } from '../services/apiService';
import './Dashboard.css';

const Dashboard = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dataType, setDataType] = useState('users');
  const [retryCount, setRetryCount] = useState(0);
  const navigate = useNavigate();

  const fetchData = async (type = dataType) => {
    setLoading(true);
    setError('');

    try {
      let result;
      if (type === 'users') {
        const response = await apiService.getUsers(1);
        result = response.data || [];
      } else {
        result = await apiService.getPosts();
      }
      setData(result);
      setRetryCount(0);
    } catch (err) {
      setError(err.message || 'Failed to fetch data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const handleRetry = () => {
    setRetryCount(prev => prev + 1);
    fetchData();
  };

  const handleDataTypeChange = (type) => {
    setDataType(type);
    fetchData(type);
  };

  const user = authService.getUser();

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <div>
            <h1>Dashboard</h1>
            <p className="welcome-text">Welcome back, {user?.username || 'User'}!</p>
          </div>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="data-type-selector">
          <button
            className={`type-button ${dataType === 'users' ? 'active' : ''}`}
            onClick={() => handleDataTypeChange('users')}
            disabled={loading}
          >
            Users
          </button>
          <button
            className={`type-button ${dataType === 'posts' ? 'active' : ''}`}
            onClick={() => handleDataTypeChange('posts')}
            disabled={loading}
          >
            Posts
          </button>
        </div>

        {loading && (
          <div className="loading-container">
            <div className="spinner-large"></div>
            <p>Loading {dataType}...</p>
          </div>
        )}

        {error && !loading && (
          <div className="error-container">
            <div className="error-card">
              <span className="error-icon-large">⚠️</span>
              <h3>Error Loading Data</h3>
              <p>{error}</p>
              <button onClick={handleRetry} className="retry-button">
                {retryCount > 0 ? `Retry (Attempt ${retryCount + 1})` : 'Retry'}
              </button>
            </div>
          </div>
        )}

        {!loading && !error && (
          <div className="data-grid">
            {dataType === 'users' ? (
              data.map((user) => (
                <div key={user.id} className="data-card">
                  <div className="card-avatar">
                    <img src={user.avatar} alt={user.first_name} />
                  </div>
                  <div className="card-content">
                    <h3>{`${user.first_name} ${user.last_name}`}</h3>
                    <p className="card-email">{user.email}</p>
                  </div>
                </div>
              ))
            ) : (
              data.map((post) => (
                <div key={post.id} className="data-card post-card">
                  <div className="card-content">
                    <h3>{post.title}</h3>
                    <p className="card-body">{post.body}</p>
                    <span className="post-id">Post #{post.id}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {!loading && !error && data.length === 0 && (
          <div className="empty-state">
            <p>No data available</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
