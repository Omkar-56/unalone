import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Check, Map } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    const result = await login(email, password);

    if (result.success) {
      setSuccess('Login successful! Redirecting...');
      setTimeout(() => {
        navigate('/home');
      }, 1000);
    } else {
      setError(result.error);
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#EBEFEE] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-6">
          <div
            onClick={() => navigate('/')}
            className="inline-flex items-center justify-center w-14 h-14 bg-[#BB6C43] rounded-2xl mb-3 shadow-lg shadow-[#BB6C43]/25 cursor-pointer hover:scale-105 transition-transform"
          >
            <Map size={24} className="text-white" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#4A413C] mb-1 tracking-tight">
            Welcome back to Unalone
          </h1>
          <p className="text-sm text-[#4A413C]/70">Sign in to find spontaneous meetups near you</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-[#4A413C]/5 p-7 sm:p-8 border border-[#4A413C]/10">
          {/* Success Message */}
          {success && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2">
              <Check className="h-5 w-5 text-emerald-600" />
              <p className="text-sm text-emerald-700 font-semibold">{success}</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl">
              <p className="text-sm text-rose-700 font-semibold">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Input */}
            <div>
              <label className="block text-xs font-bold text-[#4A413C] uppercase tracking-wider mb-1.5">
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-[#4A413C]/40" />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  required
                  className="w-full pl-10 pr-4 py-2.5 bg-[#EBEFEE]/50 border border-[#4A413C]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#BB6C43] focus:bg-white transition-all text-sm text-[#4A413C] placeholder-[#4A413C]/40"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-xs font-bold text-[#4A413C] uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-[#4A413C]/40" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  required
                  className="w-full pl-10 pr-10 py-2.5 bg-[#EBEFEE]/50 border border-[#4A413C]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#BB6C43] focus:bg-white transition-all text-sm text-[#4A413C] placeholder-[#4A413C]/40"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-[#4A413C]/50 hover:text-[#4A413C] transition-colors" />
                  ) : (
                    <Eye className="h-4 w-4 text-[#4A413C]/50 hover:text-[#4A413C] transition-colors" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 bg-[#BB6C43] hover:bg-[#a65d37] text-white font-bold py-3 rounded-xl transition-all shadow-md shadow-[#BB6C43]/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Sign Up Link */}
        <p className="text-center mt-5 text-sm text-[#4A413C]/70">
          Don't have an account?{' '}
          <button
            onClick={() => navigate('/register')}
            className="text-[#BB6C43] hover:text-[#a65d37] font-bold hover:underline"
          >
            Create account
          </button>
        </p>
      </div>
    </div>
  );
}
