import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, AlertCircle, Sparkles } from 'lucide-react';
import { login } from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';
import LoadingSpinner from '../common/LoadingSpinner';

const LoginFormSimple = () => {
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    if (!formData.email || !formData.password) {
      setApiError('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      const response = await login(formData.email, formData.password);
      authLogin(response.user);
      navigate('/discovery');
    } catch (error) {
      console.error('Login error:', error);
      setApiError(error.response?.data?.detail || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div className="w-full max-w-md" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="glass relative overflow-hidden rounded-3xl border border-rose-200 p-10 shadow-2xl shadow-rose-100/70">
        <motion.div
          className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-rose-300 opacity-20 blur-3xl"
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-8 text-center">
          <motion.div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-300 shadow-lg" whileHover={{ rotate: 360, scale: 1.1 }} transition={{ duration: 0.5 }}>
            <Sparkles className="h-8 w-8 text-slate-700" />
          </motion.div>
          <h2 className="mb-2 text-3xl font-bold text-slate-700">Welcome Back</h2>
          <p className="text-slate-600">Sign in to get back to your projects and teammates</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {apiError && (
            <motion.div className="mb-6 flex items-start space-x-3 rounded-lg border-l-4 border-rose-300 bg-rose-50 p-4" initial={{ opacity: 0, x: -20, scale: 0.95 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 20, scale: 0.95 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }}>
              <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-500" />
              <p className="text-sm font-medium text-rose-600">{apiError}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-600">Email Address</label>
            <motion.div className={`relative transition-all duration-300 ${focusedField === 'email' ? 'scale-[1.02]' : ''}`}>
              <Mail className={`absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 transition-colors ${focusedField === 'email' ? 'text-rose-500' : 'text-slate-400'}`} />
              <motion.input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocusedField('email')}
                onBlur={() => setFocusedField(null)}
                className={`w-full rounded-xl border-2 py-4 pl-12 pr-4 text-slate-700 outline-none transition-all focus:border-rose-300 focus:ring-2 focus:ring-rose-200 ${focusedField === 'email' ? 'border-rose-300 bg-white/80' : 'border-rose-100 bg-white/80'}`}
                placeholder="you@example.com"
                whileFocus={{ scale: 1.01 }}
              />
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
            <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-600">Password</label>
            <motion.div className={`relative transition-all duration-300 ${focusedField === 'password' ? 'scale-[1.02]' : ''}`}>
              <Lock className={`absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 transition-colors ${focusedField === 'password' ? 'text-rose-500' : 'text-slate-400'}`} />
              <motion.input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
                className={`w-full rounded-xl border-2 py-4 pl-12 pr-12 text-slate-700 outline-none transition-all focus:border-rose-300 focus:ring-2 focus:ring-rose-200 ${focusedField === 'password' ? 'border-rose-300 bg-white/80' : 'border-rose-100 bg-white/80'}`}
                placeholder="Enter your password"
                whileFocus={{ scale: 1.01 }}
              />
              <motion.button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-rose-500" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </motion.button>
            </motion.div>
          </motion.div>

          <motion.div className="flex items-center justify-between text-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <label className="group flex cursor-pointer items-center">
              <input type="checkbox" className="h-4 w-4 cursor-pointer rounded border-rose-100 bg-white/80 text-rose-500 focus:ring-rose-200" />
              <span className="ml-2 text-slate-600 transition-colors group-hover:text-rose-500">Remember me</span>
            </label>
            <Link to="/forgot-password" className="font-medium text-rose-500 transition-colors hover:text-rose-600">Reset password</Link>
          </motion.div>

          <motion.button type="submit" disabled={loading} className="flex w-full items-center justify-center rounded-xl bg-rose-300 py-4 font-semibold text-slate-700 shadow-lg transition-all hover:bg-rose-400 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50" whileHover={{ scale: loading ? 1 : 1.02 }} whileTap={{ scale: loading ? 1 : 0.98 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            {loading ? (
              <>
                <LoadingSpinner size="sm" className="mr-2" />
                Signing in...
              </>
            ) : (
              <>
                Sign in
                <motion.span className="ml-2" animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
                  -&gt;
                </motion.span>
              </>
            )}
          </motion.button>
        </form>

        <motion.div className="mb-6 mt-8" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7 }}>
          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t-2 border-rose-100"></div></div>
            <div className="relative flex justify-center text-sm"><span className="bg-white px-4 font-medium text-gray-400">Or continue with</span></div>
          </div>
        </motion.div>

        <motion.div className="grid grid-cols-2 gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
          <motion.button className="group flex items-center justify-center rounded-xl border-2 border-rose-100 bg-white/80 px-4 py-3 transition-all hover:border-rose-300 hover:bg-gray-200" whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
            <svg className="h-5 w-5 text-slate-700" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
            <span className="ml-2 text-sm font-semibold text-slate-700 transition-colors group-hover:text-rose-500">Google</span>
          </motion.button>

          <motion.button className="group flex items-center justify-center rounded-xl border-2 border-rose-100 bg-white/80 px-4 py-3 transition-all hover:border-rose-300 hover:bg-gray-200" whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
            <svg className="h-5 w-5 text-slate-700" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
            <span className="ml-2 text-sm font-semibold text-slate-700 transition-colors group-hover:text-rose-500">GitHub</span>
          </motion.button>
        </motion.div>

        <motion.p className="mt-8 text-center text-sm text-slate-600" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
          New to SyncSphere?{' '}
          <Link to="/register" className="font-semibold text-rose-500 transition-colors hover:text-rose-600">Create your account -&gt;</Link>
        </motion.p>
      </div>
    </motion.div>
  );
};

export default LoginFormSimple;
