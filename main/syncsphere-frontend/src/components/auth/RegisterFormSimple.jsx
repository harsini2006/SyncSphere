import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, Building2, Eye, EyeOff, AlertCircle, CheckCircle, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { register } from '../../services/authService';
import { USER_ROLES } from '../../utils/constants';
import { staticAPI } from '../../services/api';
import LoadingSpinner from '../common/LoadingSpinner';

const RegisterFormSimple = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ email: '', password: '', full_name: '', university: '', role: USER_ROLES.STUDENT });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [universities, setUniversities] = useState([]);

  useEffect(() => {
    const fetchUniversities = async () => {
      try {
        const response = await staticAPI.getUniversities();
        setUniversities(response.data.universities || []);
      } catch (error) {
        console.error('Error fetching universities:', error);
        setUniversities(['Stanford University', 'MIT', 'Harvard University', 'UC Berkeley', 'Other']);
      }
    };
    fetchUniversities();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setApiError('');
  };

  const nextStep = () => {
    setStep(step + 1);
    setApiError('');
  };

  const prevStep = () => {
    setStep(step - 1);
    setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    setLoading(true);
    try {
      await register(formData);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (error) {
      console.error('Registration error:', error);
      setApiError(error.response?.data?.detail || 'Failed to create account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const slideVariants = {
    enter: (direction) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction) => ({ x: direction > 0 ? -300 : 300, opacity: 0 }),
  };

  if (success) {
    return (
      <motion.div className="w-full max-w-md" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 20 }}>
        <div className="glass rounded-3xl border border-rose-200 p-12 text-center shadow-2xl shadow-rose-100/70">
          <motion.div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-rose-300 shadow-lg" initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}>
            <CheckCircle className="h-10 w-10 text-slate-700" />
          </motion.div>
          <motion.h2 className="mb-3 text-3xl font-bold text-slate-700" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            Account ready
          </motion.h2>
          <motion.p className="text-lg text-slate-500" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            Sending you to the login screen...
          </motion.p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div className="w-full max-w-md" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="glass relative overflow-hidden rounded-3xl border border-rose-200 p-10 shadow-2xl shadow-rose-100/70">
        <motion.div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-rose-300 opacity-20 blur-3xl" animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }} />

        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-8 text-center">
          <motion.div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-300 shadow-lg" whileHover={{ rotate: 360, scale: 1.1 }} transition={{ duration: 0.5 }}>
            <Sparkles className="h-8 w-8 text-slate-700" />
          </motion.div>
          <h2 className="mb-2 text-3xl font-bold text-slate-700">Create your SyncSphere profile</h2>
          <p className="text-slate-500">Step {step} of 3</p>
        </motion.div>

        <div className="mb-8"><div className="mb-2 flex justify-between">{[1, 2, 3].map((i) => (<motion.div key={i} className={`mx-1 h-2 flex-1 rounded-full ${i <= step ? 'bg-rose-300' : 'bg-gray-200'}`} initial={{ scaleX: 0 }} animate={{ scaleX: i <= step ? 1 : 0 }} transition={{ duration: 0.3, delay: i * 0.1 }} />))}</div></div>

        <AnimatePresence mode="wait">
          {apiError && (
            <motion.div className="mb-6 flex items-start space-x-3 rounded-lg border-l-4 border-rose-300 bg-rose-50 p-4" initial={{ opacity: 0, x: -20, scale: 0.95 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 20, scale: 0.95 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }}>
              <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-500" />
              <p className="text-sm font-medium text-rose-600">{apiError}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait" custom={step}>
            {step === 1 && (
              <motion.div key="step1" custom={step} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="space-y-6">
                <div>
                  <label htmlFor="full_name" className="mb-2 block text-sm font-semibold text-slate-600">Full name</label>
                  <div className={`relative transition-all duration-300 ${focusedField === 'full_name' ? 'scale-[1.02]' : ''}`}>
                    <User className={`absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 transition-colors ${focusedField === 'full_name' ? 'text-rose-500' : 'text-gray-400'}`} />
                    <input type="text" id="full_name" name="full_name" value={formData.full_name} onChange={handleChange} onFocus={() => setFocusedField('full_name')} onBlur={() => setFocusedField(null)} className={`w-full rounded-xl border-2 py-4 pl-12 pr-4 outline-none transition-all focus:border-rose-300 focus:ring-2 focus:ring-rose-200 ${focusedField === 'full_name' ? 'border-rose-300 bg-rose-50/50' : 'border-rose-100 bg-white/70'}`} placeholder="John Doe" required />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-600">Email address</label>
                  <div className={`relative transition-all duration-300 ${focusedField === 'email' ? 'scale-[1.02]' : ''}`}>
                    <Mail className={`absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 transition-colors ${focusedField === 'email' ? 'text-rose-500' : 'text-gray-400'}`} />
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} onFocus={() => setFocusedField('email')} onBlur={() => setFocusedField(null)} className={`w-full rounded-xl border-2 py-4 pl-12 pr-4 outline-none transition-all focus:border-rose-300 focus:ring-2 focus:ring-rose-200 ${focusedField === 'email' ? 'border-rose-300 bg-rose-50/50' : 'border-rose-100 bg-white/70'}`} placeholder="you@university.edu" required />
                  </div>
                </div>

                <motion.button type="button" onClick={nextStep} disabled={!formData.full_name || !formData.email} className="flex w-full items-center justify-center rounded-xl bg-rose-300 py-4 font-semibold text-slate-700 shadow-lg transition-all hover:bg-rose-400 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  Continue
                  <ArrowRight className="ml-2 h-5 w-5" />
                </motion.button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" custom={step} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="space-y-6">
                <div>
                  <label htmlFor="university" className="mb-2 block text-sm font-semibold text-slate-600">University</label>
                  <div className={`relative transition-all duration-300 ${focusedField === 'university' ? 'scale-[1.02]' : ''}`}>
                    <Building2 className={`pointer-events-none absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 transition-colors ${focusedField === 'university' ? 'text-rose-500' : 'text-gray-400'}`} />
                    <select id="university" name="university" value={formData.university} onChange={handleChange} onFocus={() => setFocusedField('university')} onBlur={() => setFocusedField(null)} className={`w-full cursor-pointer appearance-none rounded-xl border-2 bg-no-repeat py-4 pl-12 pr-10 outline-none transition-all focus:border-rose-300 focus:ring-2 focus:ring-rose-200 ${focusedField === 'university' ? 'border-rose-300 bg-rose-50/50' : 'border-rose-100 bg-white/70'}`} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%239CA3AF'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E\")", backgroundPosition: 'right 0.75rem center', backgroundSize: '1.5rem 1.5rem' }} required>
                      <option value="" disabled>Select your university</option>
                      {universities.length > 0 ? universities.map((uni) => (<option key={uni} value={uni}>{uni}</option>)) : <option value="" disabled>Loading universities...</option>}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-3 block text-sm font-semibold text-slate-600">Choose your role</label>
                  <div className="grid grid-cols-2 gap-3">
                    <motion.button type="button" onClick={() => setFormData((prev) => ({ ...prev, role: USER_ROLES.STUDENT }))} className={`rounded-xl border-2 p-4 font-semibold transition-all ${formData.role === USER_ROLES.STUDENT ? 'border-rose-200 bg-rose-50 text-rose-600 shadow-md' : 'border-rose-100 text-slate-600 hover:border-rose-100'}`} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>Student</motion.button>
                    <motion.button type="button" onClick={() => setFormData((prev) => ({ ...prev, role: USER_ROLES.PROJECT_LEADER }))} className={`rounded-xl border-2 p-4 font-semibold transition-all ${formData.role === USER_ROLES.PROJECT_LEADER ? 'border-rose-200 bg-rose-50 text-rose-600 shadow-md' : 'border-rose-100 text-slate-600 hover:border-rose-100'}`} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>Project Leader</motion.button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <motion.button type="button" onClick={prevStep} className="flex flex-1 items-center justify-center rounded-xl bg-white/80 py-4 font-semibold text-slate-600 transition-all hover:bg-gray-200" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}><ArrowLeft className="mr-2 h-5 w-5" />Back</motion.button>
                  <motion.button type="button" onClick={nextStep} disabled={!formData.university} className="flex flex-1 items-center justify-center rounded-xl bg-rose-300 py-4 font-semibold text-slate-700 shadow-lg transition-all hover:bg-rose-400 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>Continue<ArrowRight className="ml-2 h-5 w-5" /></motion.button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" custom={step} variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="space-y-6">
                <div>
                  <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-600">Create a password</label>
                  <div className={`relative transition-all duration-300 ${focusedField === 'password' ? 'scale-[1.02]' : ''}`}>
                    <Lock className={`absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 transition-colors ${focusedField === 'password' ? 'text-rose-500' : 'text-gray-400'}`} />
                    <input type={showPassword ? 'text' : 'password'} id="password" name="password" value={formData.password} onChange={handleChange} onFocus={() => setFocusedField('password')} onBlur={() => setFocusedField(null)} className={`w-full rounded-xl border-2 py-4 pl-12 pr-12 outline-none transition-all focus:border-rose-300 focus:ring-2 focus:ring-rose-200 ${focusedField === 'password' ? 'border-rose-300 bg-rose-50/50' : 'border-rose-100 bg-white/70'}`} placeholder="Min. 8 characters" required />
                    <motion.button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-slate-500" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>{showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}</motion.button>
                  </div>
                  <p className="mt-2 text-xs text-slate-400">Use 8+ characters with a mix of letters, numbers, and symbols</p>
                </div>

                <div className="flex items-start">
                  <input type="checkbox" id="terms" className="mt-1 h-4 w-4 rounded border-rose-100 text-rose-500 focus:ring-rose-200" required />
                  <label htmlFor="terms" className="ml-3 text-sm text-slate-600">I agree to the <a href="#" className="font-medium text-rose-500 hover:text-rose-600">Terms</a> and <a href="#" className="font-medium text-rose-500 hover:text-rose-600">Privacy Policy</a></label>
                </div>

                <div className="flex gap-3">
                  <motion.button type="button" onClick={prevStep} className="flex flex-1 items-center justify-center rounded-xl bg-white/80 py-4 font-semibold text-slate-600 transition-all hover:bg-gray-200" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}><ArrowLeft className="mr-2 h-5 w-5" />Back</motion.button>
                  <motion.button type="submit" disabled={loading || !formData.password} className="group relative flex flex-1 items-center justify-center overflow-hidden rounded-xl bg-rose-300 py-4 font-semibold text-slate-700 shadow-lg transition-all hover:bg-rose-400 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50" whileHover={{ scale: loading ? 1 : 1.02 }} whileTap={{ scale: loading ? 1 : 0.98 }}>
                    <span className="relative z-10">{loading ? <><LoadingSpinner size="sm" className="mr-2" />Creating...</> : <>Create Account<CheckCircle className="ml-2 inline h-5 w-5" /></>}</span>
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>

        <motion.p className="mt-8 text-center text-sm text-slate-500" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-rose-500 transition-colors hover:text-rose-600">Sign in -&gt;</Link>
        </motion.p>
      </div>
    </motion.div>
  );
};

export default RegisterFormSimple;
