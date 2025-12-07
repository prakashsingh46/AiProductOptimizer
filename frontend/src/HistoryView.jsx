import React, { useState, useEffect } from 'react';

function HistoryView({ asin, onClose }) {
  const [historyData, setHistoryData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (asin) {
      fetchHistory();
    }
  }, [asin]);

  const fetchHistory = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`http://localhost:3001/api/product/${asin}/history`);
      const data = await response.json();
      
      if (response.ok) {
        setHistoryData(data);
      } else {
        setError(data.error || 'Failed to fetch history data');
      }
    } catch (err) {
      setError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="history-view">
        <button onClick={onClose} className="close-button">← Back</button>
        <h2>Optimization History for {asin}</h2>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="history-view">
        <button onClick={onClose} className="close-button">← Back</button>
        <h2>Optimization History for {asin}</h2>
        <div className="error">{error}</div>
      </div>
    );
  }

  if (!historyData) {
    return (
      <div className="history-view">
        <button onClick={onClose} className="close-button">← Back</button>
        <h2>Optimization History for {asin}</h2>
        <p>No data available</p>
      </div>
    );
  }

  return (
    <div className="history-view">
      <button onClick={onClose} className="close-button">← Back</button>
      <h2>Optimization History for {asin}</h2>
      
      <div className="product-info">
        <h3>Product: {historyData.product.title}</h3>
        <p><strong>ASIN:</strong> {historyData.product.asin}</p>
      </div>
      
      <div className="history-list">
        <h3>Optimization History ({historyData.optimizations.length} records)</h3>
        
        {historyData.optimizations.length === 0 ? (
          <p>No optimization history found for this product.</p>
        ) : (
          <div className="history-items">
            {historyData.optimizations.map((opt, index) => (
              <div key={opt.id} className="history-item">
                <div className="history-header">
                  <span className="history-date">
                    #{historyData.optimizations.length - index} - {new Date(opt.created_at).toLocaleString()}
                  </span>
                </div>
                
                <div className="history-comparison">
                  <div className="history-original">
                    <h4>Original Title</h4>
                    <p>{opt.original_title}</p>
                    
                    <h4>Original Bullets</h4>
                    <ul>
                      {opt.original_bullets.map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="history-optimized">
                    <h4>Optimized Title</h4>
                    <p className="highlight">{opt.optimized_title}</p>
                    
                    <h4>Optimized Bullets</h4>
                    <ul>
                      {opt.optimized_bullets.map((bullet, i) => (
                        <li key={i} className="highlight">{bullet}</li>
                      ))}
                    </ul>
                    
                    <h4>Suggested Keywords</h4>
                    <div className="keywords-list">
                      {opt.keywords.map((keyword, i) => (
                        <span key={i} className="keyword-item">{keyword}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default HistoryView;