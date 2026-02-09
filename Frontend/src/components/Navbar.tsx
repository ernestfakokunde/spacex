
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import logo from "../assets/Alphalogo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-slate-900 text-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center">
              <img
                src={logo}
                alt="Alpha"
                className="h-10 w-10 rounded-full object-cover border-2 border-orange-400 shadow-sm"
              />
            </Link>
            <div className="hidden md:flex items-center space-x-4 text-sm text-slate-300">
              <Link to="/" className="hover:text-white">
                Home
              </Link>
              <Link to="/dashboard" className="hover:text-white">
                Dashboard
              </Link>
            </div>
          </div>

          <div className="flex items-center relative">
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex items-center gap-2 px-3 py-1 rounded-md hover:bg-slate-800"
              aria-haspopup="true"
              aria-expanded={open}
            >
              <FaUserCircle size={26} className="text-slate-100" />
              <span className="hidden sm:block text-sm text-slate-200">Account</span>
            </button>

            {open && (
              <div className="origin-top-right absolute right-0 mt-2 w-44 rounded-lg shadow-xl bg-slate-800 ring-1 ring-black ring-opacity-40 overflow-hidden">
                <div className="py-1" role="menu" aria-orientation="vertical">
                  <Link
                    to="/signin"
                    className="block px-4 py-2 text-sm text-slate-100 hover:bg-slate-700 transition-colors"
                    role="menuitem"
                    onClick={() => setOpen(false)}
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="block px-4 py-2 text-sm text-slate-100 hover:bg-slate-700 transition-colors"
                    role="menuitem"
                    onClick={() => setOpen(false)}
                  >
                    Sign Up
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;