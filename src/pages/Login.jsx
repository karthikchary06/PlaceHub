import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginSuccess } from '../redux/slices/authSlice';
import { MOCK_USERS } from '../helpers/mockData';
import { GraduationCap, Eye, EyeOff, AlertCircle } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const DEMO = [
    { label: 'Student', email: 'arjun@student.edu', password: 'pass123', color: 'var(--success)' },
    { label: 'Recruiter', email: 'ravi@techcorp.com', password: 'pass123', color: 'var(--warning)' },
    { label: 'Admin', email: 'admin@college.edu', password: 'pass123', color: 'var(--brand-light)' },
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setTimeout(() => {
      const found = MOCK_USERS.find(u => u.email === email && u.password === password);
      if (found) {
        dispatch(loginSuccess({ user: found, token: 'mock-token-' + found.id }));
        navigate('/dashboard');
      } else {
        setError('Invalid email or password.');
      }
      setLoading(false);
    }, 600);
  };

  const quickLogin = (demo) => {
    setEmail(demo.email);
    setPassword(demo.password);
  };

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--bg-primary)' }}>
      <div className="fixed top-4 right-4 z-20">
        <ThemeToggle />
      </div>

      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-12"
        style={{ background: 'var(--bg-card)', borderRight: '1px solid var(--border)' }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'var(--brand)' }}>
            <GraduationCap size={20} color="white" />
          </div>
          <span className="font-bold text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>PlaceHub</span>
        </div>

        <div>
          <h1 className="text-4xl font-bold mb-4 leading-tight" style={{ fontFamily: 'Inter, sans-serif' }}>
            Your Career Starts<br />
            <span style={{ color: 'var(--brand-light)' }}>Right Here.</span>
          </h1>
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            A centralized platform connecting students with top recruiters. Track applications, get smart job matches, and land your dream job.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {[['150+', 'Companies'], ['500+', 'Students'], ['95%', 'Placement Rate']].map(([num, label]) => (
              <div key={label} className="card p-4 text-center">
                <div className="text-2xl font-bold mb-1" style={{ fontFamily: 'Inter, sans-serif', color: 'var(--brand-light)' }}>{num}</div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          © 2025 PlaceHub — Smart College Placement System
        </p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md animate-fade-in">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'var(--brand)' }}>
              <GraduationCap size={18} color="white" />
            </div>
            <span className="font-bold text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>PlaceHub</span>
          </div>

          <h2 className="text-2xl font-bold mb-1">Welcome back</h2>
          <p className="text-sm mb-8" style={{ color: 'var(--text-muted)' }}>Sign in to continue to your dashboard</p>

          {/* Demo logins */}
          <div className="mb-6">
            <p className="text-xs mb-3 uppercase tracking-wide font-semibold" style={{ color: 'var(--text-muted)' }}>Quick demo login</p>
            <div className="flex gap-2">
              {DEMO.map(d => (
                <button key={d.label} onClick={() => quickLogin(d)}
                  className="flex-1 py-2 rounded-lg text-xs font-semibold border transition-all"
                  style={{ borderColor: d.color, color: d.color, background: 'transparent' }}
                  onMouseOver={e => e.currentTarget.style.background = d.color + '20'}
                  onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>or enter manually</span>
            <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="label">Email Address</label>
              <input className="input-field" type="email" placeholder="you@college.edu"
                value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div>
              <label className="label">Password</label>
              <div className="relative">
                <input className="input-field pr-10" type={showPass ? 'text' : 'password'}
                  placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--text-muted)' }}>
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 p-3 rounded-lg text-sm"
                style={{ background: 'rgba(250,82,82,0.1)', color: 'var(--danger)', border: '1px solid rgba(250,82,82,0.2)' }}>
                <AlertCircle size={14} /> {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 mt-2 disabled:opacity-60">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-8 p-4 rounded-lg" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <p className="text-xs font-semibold mb-2" style={{ color: 'var(--text-muted)' }}>Test Credentials</p>
            {DEMO.map(d => (
              <p key={d.label} className="text-xs mb-1" style={{ color: 'var(--text-secondary)' }}>
                <span style={{ color: d.color }}>{d.label}:</span> {d.email} / {d.password}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
