import React, { useState } from 'react';
import HistoryView from './HistoryView';
import './App.css';

function App() {
  const [asin, setAsin] = useState('');
  const [productData, setProductData] = useState(null);
  const [optimizedData, setOptimizedData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [optimizing, setOptimizing] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!asin.trim()) return;

    setLoading(true);
    setError(null);
    setProductData(null);
    setOptimizedData(null);
    setShowHistory(false);
    
    try {
      const response = await fetch(`http://localhost:3001/api/product/${asin}`);
      const data = await response.json();
      
      if (response.ok) {
        setProductData(data);
      } else {
        setError(data.error || 'Failed to fetch product data');
      }
    } catch (err) {
      setError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleOptimize = async () => {
    if (!productData) return;

    setOptimizing(true);
    setError(null);
    
    try {
      const response = await fetch(`http://localhost:3001/api/optimize/${asin}`, {
        method: 'POST'
      });
      const data = await response.json();
      
      if (response.ok) {
        setOptimizedData(data);
      } else {
        setError(data.error || 'Failed to optimize product data');
      }
    } catch (err) {
      setError('Network error during optimization. Please check your connection.');
    } finally {
      setOptimizing(false);
    }
  };

  if (showHistory) {
    return <HistoryView asin={asin} onClose={() => setShowHistory(false)} />;
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Amazon Product Optimizer</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={asin}
            onChange={(e) => setAsin(e.target.value)}
            placeholder="Enter ASIN"
            disabled={loading}
          />
          <button type="submit" disabled={loading || !asin.trim()}>
            {loading ? 'Fetching...' : 'Fetch Product'}
          </button>
        </form>
        
        {error && <div className="error">{error}</div>}
        
        {productData && (
          <div className="product-section">
            <div className="product-data">
              <h2>Original Product Data</h2>
              <h3>{productData.title}</h3>
              <p><strong>ASIN:</strong> {productData.asin}</p>
              
              <p><strong>Bullet Points:</strong></p>
              <ul>
                {productData.bullets.map((bullet, index) => (
                  <li key={index}>{bullet}</li>
                ))}
              </ul>
              
              <p><strong>Description:</strong> {productData.description}</p>
              <p><a href={productData.url} target="_blank" rel="noopener noreferrer">View on Amazon</a></p>
              
              <div className="button-group">
                <button 
                  onClick={handleOptimize} 
                  disabled={optimizing}
                  className="optimize-button"
                >
                  {optimizing ? 'Optimizing...' : 'Optimize with AI'}
                </button>
                <button 
                  onClick={() => setShowHistory(true)} 
                  className="history-button"
                >
                  View History
                </button>
              </div>
            </div>
            
            {optimizedData && (
              <div className="optimized-data">
                <h2>Optimized Product Data</h2>
                
                <div className="comparison-section">
                  <div className="original">
                    <h3>Original Title</h3>
                    <p>{optimizedData.original.title}</p>
                    <h3>Optimized Title</h3>
                    <p className="highlight">{optimizedData.optimized.title}</p>
                  </div>
                </div>
                
                <div className="comparison-section">
                  <div className="original">
                    <h3>Original Bullet Points</h3>
                    <ul>
                      {optimizedData.original.bullets.map((bullet, index) => (
                        <li key={index}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="optimized">
                    <h3>Optimized Bullet Points</h3>
                    <ul>
                      {optimizedData.optimized.bullets.map((bullet, index) => (
                        <li key={index} className="highlight">{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="comparison-section">
                  <div className="original">
                    <h3>Original Description</h3>
                    <p>{optimizedData.original.description}</p>
                  </div>
                  <div className="optimized">
                    <h3>Optimized Description</h3>
                    <p className="highlight">{optimizedData.optimized.description}</p>
                  </div>
                </div>
                
                <div className="keywords-section">
                  <h3>Suggested Keywords</h3>
                  <ul className="keywords-list">
                    {optimizedData.optimized.keywords.map((keyword, index) => (
                      <li key={index} className="keyword-item">{keyword}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}
      </header>
    </div>
  );
}

export default App;