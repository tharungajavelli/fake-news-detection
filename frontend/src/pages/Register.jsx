import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Mail, Lock, User } from 'lucide-react';
import './Auth.css';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Auto-assign role for demo
    const payload = { ...formData, role: 'ROLE_USER' };
    setLoading(true);

    try {
      await axios.post('http://localhost:8080/api/auth/register', payload);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError('Registration failed. Email might be taken.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container animate-fade-in">
      <div className="auth-card glass-panel">
        <h2 className="text-center mb-4">Create Account</h2>
        <p className="text-muted text-center mb-4">Join Veritas AI to analyze the news.</p>
        
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">Registration successful! Redirecting...</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <User className="input-icon" size={18} />
            <input 
              type="text" 
              className="glass-input with-icon" 
              placeholder="Full Name" 
              required 
              value={formData.fullName}
              onChange={(e) => setFormData({...formData, fullName: e.target.value})}
            />
          </div>
          <div className="form-group">
            <Mail className="input-icon" size={18} />
            <input 
              type="email" 
              className="glass-input with-icon" 
              placeholder="Email Address" 
              required 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div className="form-group">
            <Lock className="input-icon" size={18} />
            <input 
              type="password" 
              className="glass-input with-icon" 
              placeholder="Password" 
              required 
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>
          <button type="submit" className="btn btn-primary w-100 mt-2" disabled={loading}>
            {loading ? 'Creating...' : 'Sign Up'}
          </button>
        </form>

        <p className="text-center text-sm mt-4 text-muted">
          Already have an account? <Link to="/login" className="text-primary">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
