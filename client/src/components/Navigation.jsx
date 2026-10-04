import React, { useState } from 'react';
import { Menu, X, Map } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Screenshots', href: '#screenshots' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#EBEFEE]/95 backdrop-blur-md border-b border-[#4A413C]/10 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group">
            <div className="w-8 h-8 bg-[#BB6C43] rounded-xl flex items-center justify-center shadow-md shadow-[#BB6C43]/25 group-hover:scale-105 transition-transform">
              <Map size={17} className="text-white" />
            </div>
            <span className="font-extrabold text-lg text-[#4A413C] tracking-tight">Unalone</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[#4A413C]/80 hover:text-[#BB6C43] font-medium transition-colors text-sm"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 text-[#4A413C] font-semibold text-sm border border-[#4A413C]/20 rounded-xl hover:bg-[#BB6C43]/10 hover:border-[#BB6C43]/30 hover:text-[#BB6C43] transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 bg-[#BB6C43] hover:bg-[#a65d37] text-white font-semibold text-sm rounded-xl transition-all shadow-md shadow-[#BB6C43]/25"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-[#4A413C] hover:bg-[#4A413C]/10 rounded-lg"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-[#4A413C]/10 bg-[#EBEFEE]">
            <div className="px-3 pt-2 pb-4 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block px-3 py-2 text-[#4A413C] hover:text-[#BB6C43] hover:bg-[#BB6C43]/10 rounded-lg text-sm font-medium transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 space-y-2 border-t border-[#4A413C]/10">
                <Link
                  to="/login"
                  className="block px-4 py-2.5 text-[#4A413C] border border-[#4A413C]/20 rounded-xl hover:bg-[#BB6C43]/10 text-center font-semibold text-sm transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="block px-4 py-2.5 bg-[#BB6C43] text-white rounded-xl text-center font-semibold text-sm shadow-md shadow-[#BB6C43]/20 transition-colors"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
