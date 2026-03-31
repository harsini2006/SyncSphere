import { Link } from 'react-router-dom';
import { Users, Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-12 border-t border-white/60 bg-white/65 text-slate-500 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="rounded-2xl bg-gradient-to-br from-rose-300 via-orange-100 to-sky-200 p-2 shadow-lg shadow-rose-100/60">
                <Users className="h-6 w-6 text-slate-700" />
              </div>
              <span className="text-2xl font-bold text-slate-700">
                SyncSphere
              </span>
            </Link>
            <p className="text-sm text-slate-500">
              Connecting students for collaborative projects and research opportunities.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-4 font-semibold text-slate-700">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/discovery" className="text-sm transition-colors hover:text-rose-500">
                  Discover Projects
                </Link>
              </li>
              <li>
                <Link to="/search" className="text-sm transition-colors hover:text-rose-500">
                  Search Users
                </Link>
              </li>
              <li>
                <Link to="/projects/create" className="text-sm transition-colors hover:text-rose-500">
                  Post a Project
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 font-semibold text-slate-700">Company</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm transition-colors hover:text-rose-500">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-sm transition-colors hover:text-rose-500">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-sm transition-colors hover:text-rose-500">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm transition-colors hover:text-rose-500">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-4 font-semibold text-slate-700">Connect</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-slate-400 transition-colors hover:text-rose-500"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-slate-400 transition-colors hover:text-rose-500"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-slate-400 transition-colors hover:text-rose-500"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-rose-100 pt-8 text-center text-sm text-slate-400">
          <p>&copy; {new Date().getFullYear()} SyncSphere. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

