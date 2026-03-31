import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, LogOut, User, Bell, Sparkles, Menu, X } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    setMobileMenuOpen(false);
  };

  return (
    <motion.header 
      className="sticky top-0 z-50 border-b border-white/60 bg-white/70 backdrop-blur-xl shadow-[0_18px_45px_rgba(183,164,239,0.12)]"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 md:space-x-3 group flex-shrink-0">
            <motion.div
              className="relative"
              whileHover={{ rotate: 12, scale: 1.04 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
            >
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-rose-200 to-sky-200 blur-lg opacity-70 transition-opacity group-hover:opacity-100"></div>
              <div className="relative rounded-lg md:rounded-xl bg-gradient-to-br from-rose-300 via-orange-100 to-sky-200 p-1.5 shadow-lg shadow-rose-200/50 md:p-2">
                <Users className="h-5 w-5 text-slate-700 md:h-6 md:w-6" />
              </div>
            </motion.div>
            <div className="flex items-center">
              <span className="text-lg font-bold text-slate-700 md:text-2xl">
                SyncSphere
              </span>
              <motion.div
                animate={{ 
                  rotate: [0, 8, -8, 0],
                  scale: [1, 1.16, 1],
                }}
                transition={{ 
                  duration: 2.4,
                  repeat: Infinity,
                  repeatDelay: 3.6,
                }}
                className="hidden sm:block"
              >
                <Sparkles className="ml-1 h-3 w-3 text-amber-400 md:h-4 md:w-4" />
              </motion.div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          {isAuthenticated ? (
            <>
              <motion.nav 
                className="hidden lg:flex items-center space-x-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
              <motion.div whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
                <Link
                  to="/discovery"
                  className="font-medium text-slate-600 transition-all hover:text-rose-500"
                >
                  Discover
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
                <Link
                  to="/projects"
                  className="font-medium text-slate-600 transition-all hover:text-rose-500"
                >
                  Projects
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} whileTap={{ y: 0 }}>
                <Link
                  to="/search"
                  className="font-medium text-slate-600 transition-all hover:text-rose-500"
                >
                  Search
                </Link>
              </motion.div>

                <div className="ml-4 flex items-center space-x-2 border-l border-rose-100 pl-4">
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 15 }} 
                  whileTap={{ scale: 0.9 }}
                >
                  <Link
                    to="/notifications"
                    className="relative rounded-xl p-2 transition-all hover:bg-rose-50 focus:outline-none"
                  >
                    <Bell className="h-5 w-5 text-slate-600" />
                    <motion.span 
                      className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-400 text-xs font-semibold text-white shadow-md"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500, delay: 0.5 }}
                      whileHover={{ scale: 1.2 }}
                    >
                      3
                    </motion.span>
                  </Link>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.1 }} 
                  whileTap={{ scale: 0.9 }}
                >
                  <Link
                    to="/profile"
                    className="rounded-xl p-2 transition-all hover:bg-sky-50 focus:outline-none"
                  >
                    <User className="h-5 w-5 text-slate-600" />
                  </Link>
                </motion.div>

                <motion.button
                  onClick={handleLogout}
                  className="group rounded-xl p-2 transition-all hover:bg-rose-50 focus:outline-none"
                  title="Logout"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <LogOut className="h-5 w-5 text-slate-600 transition-colors group-hover:text-rose-500" />
                </motion.button>
              </div>
            </motion.nav>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg p-2 transition-all hover:bg-rose-50 focus:outline-none lg:hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6 text-slate-600" />
              ) : (
                <Menu className="h-6 w-6 text-slate-600" />
              )}
            </motion.button>
          </>
          ) : (
            <motion.nav 
              className="flex items-center gap-2 md:gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Link
                to="/login"
                className="inline-block whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-slate-600 transition-all hover:bg-white hover:text-rose-500 md:px-5 md:py-2.5 md:text-base"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="inline-block whitespace-nowrap rounded-full bg-gradient-to-r from-rose-300 via-orange-100 to-sky-200 px-4 py-2 text-sm font-semibold text-slate-700 shadow-lg shadow-rose-100 transition-all hover:-translate-y-0.5 hover:shadow-xl md:px-6 md:py-2.5 md:text-base"
              >
                Sign Up
              </Link>
            </motion.nav>
          )}
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isAuthenticated && mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-3 overflow-hidden rounded-2xl border border-white/60 bg-white/80 shadow-lg lg:hidden"
            >
              <div className="py-4 space-y-3">
                <Link
                  to="/discovery"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg px-4 py-2 font-medium text-slate-600 transition-all hover:bg-rose-50"
                >
                  Discover
                </Link>
                <Link
                  to="/projects"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg px-4 py-2 font-medium text-slate-600 transition-all hover:bg-rose-50"
                >
                  My Projects
                </Link>
                <Link
                  to="/search"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg px-4 py-2 font-medium text-slate-600 transition-all hover:bg-rose-50"
                >
                  Search
                </Link>
                
                <div className="mt-3 space-y-3 border-t border-rose-100 pt-3">
                  <Link
                    to="/notifications"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-lg px-4 py-2 text-slate-600 transition-all hover:bg-rose-50"
                  >
                    <span className="font-medium">Notifications</span>
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-400 text-xs font-semibold text-white">
                      3
                    </span>
                  </Link>
                  <Link
                    to="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block rounded-lg px-4 py-2 font-medium text-slate-600 transition-all hover:bg-sky-50"
                  >
                    Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full rounded-lg px-4 py-2 text-left font-medium text-rose-500 transition-all hover:bg-rose-50"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;

