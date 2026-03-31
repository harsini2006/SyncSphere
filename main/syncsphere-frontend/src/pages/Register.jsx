import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import RegisterFormSimple from '../components/auth/RegisterFormSimple';

const Register = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/discovery');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-12">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-8 top-12 h-72 w-72 rounded-full bg-rose-200/55 blur-3xl" />
        <div className="absolute right-10 top-32 h-72 w-72 rounded-full bg-sky-200/55 blur-3xl" />
        <div className="absolute bottom-8 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-200/45 blur-3xl" />
      </div>

      <div className="relative z-10 w-full">
        <RegisterFormSimple />
      </div>
    </div>
  );
};

export default Register;

