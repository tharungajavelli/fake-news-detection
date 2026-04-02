import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Send, FileText, Activity, Layers, Link as LinkIcon, RefreshCw, AlertTriangle, CheckCircle } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const [formData, setFormData] = useState({ title: '', content: '' });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  if (!token) {
    navigate('/login');
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await axios.post('http://localhost:8080/api/news/analyze', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert('Error analyzing news. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const scorePercentage = result ? Math.round(result.confidenceScore * 100) : 0;
  let resultClass = 'result-neutral';
  let ResultIcon = Activity;

  if (result) {
    if (result.prediction === 'Real') {
      resultClass = 'result-real';
      ResultIcon = CheckCircle;
    } else if (result.prediction === 'Fake') {
      resultClass = 'result-fake';
      ResultIcon = AlertTriangle;
    }
  }

  return (
    <div className="dashboard animate-fade-in">
      <div className="dashboard-header mb-4">
        <h2>News Analysis Workspace</h2>
        <p className="text-muted">Paste your article below to verify its authenticity.</p>
      </div>

      <div className="dashboard-grid">
        <div className="input-section glass-panel">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <FileText className="input-icon" size={18} />
              <input 
                type="text" 
                className="glass-input with-icon" 
                placeholder="News Title (Required)" 
                required
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
              />
            </div>

            <div className="form-group">
              <textarea 
                className="glass-input text-area" 
                placeholder="Paste the full article text here..." 
                rows="8"
                value={formData.content}
                onChange={(e) => setFormData({...formData, content: e.target.value})}
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-100" disabled={loading || !formData.title}>
              {loading ? (
                <><RefreshCw className="spin" size={18} /> Analyzing...</>
              ) : (
                <><Send size={18} /> Analyze Document</>
              )}
            </button>
          </form>
        </div>

        <div className="result-section glass-panel">
          {!result ? (
            <div className="empty-state">
              <Layers size={48} className="text-muted mb-4" />
              <h3>Awaiting Input</h3>
              <p className="text-muted">Submit an article to see the AI predictions here.</p>
            </div>
          ) : (
            <div className="result-display animate-fade-in">
              <h3>Analysis Complete</h3>
              <div className={`prediction-badge ${resultClass}`}>
                <ResultIcon size={24} />
                <span>{result.prediction.toUpperCase()}</span>
              </div>
              
              <div className="score-meter">
                <div className="score-header">
                  <span>Confidence Score</span>
                  <span className="text-primary font-bold">{scorePercentage}%</span>
                </div>
                <div className="progress-bar-bg">
                  <div 
                    className="progress-bar-fill" 
                    style={{ width: `${scorePercentage}%`, background: result.prediction === 'Real' ? 'var(--success)' : 'var(--danger)' }}
                  ></div>
                </div>
              </div>

              <div className="details-box">
                <p><strong>Analyzed Title:</strong> {result.title}</p>

              </div>

              <button className="btn btn-secondary w-100 mt-2" onClick={() => setResult(null)}>
                Analyze Another
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
