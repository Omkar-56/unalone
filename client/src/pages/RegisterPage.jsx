import React, { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, Check, Map } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register: registerUser } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  // Submit registration
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!agreedToTerms) {
      setError('Please agree to the terms and conditions');
      return;
    }

    setIsLoading(true);
    setError('');

    const result = await registerUser(formData);

    if (result.success) {
      setSuccess('Account created successfully! Redirecting...');

      setTimeout(() => {
        navigate('/home');
      }, 2000);
    } else {
      setError(result.error);
    }

    setIsLoading(false);
  };

  // Password strength indicator
  const getPasswordStrength = (password) => {
    if (password.length === 0) return { strength: 0, label: '' };
    if (password.length < 6) return { strength: 1, label: 'Weak', color: 'bg-red-500' };
    if (password.length < 10) return { strength: 2, label: 'Fair', color: 'bg-[#BB6C43]' };
    return { strength: 3, label: 'Strong', color: 'bg-emerald-600' };
  };

  const passwordStrength = getPasswordStrength(formData.password);

  return (
    <div className="min-h-screen bg-[#EBEFEE] flex items-center justify-center p-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo and Header */}
        <div className="text-center mb-4">
          <div
            onClick={() => navigate('/')}
            className="inline-flex items-center justify-center w-14 h-14 bg-[#BB6C43] rounded-2xl mb-3 shadow-lg shadow-[#BB6C43]/25 cursor-pointer hover:scale-105 transition-transform"
          >
            <Map size={24} className="text-white" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#4A413C] mb-1 tracking-tight">
            Create your account
          </h1>
          <p className="text-sm text-[#4A413C]/70">Join Unalone and start connecting</p>
        </div>

        {/* Register Card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-[#4A413C]/5 p-7 sm:p-8 border border-[#4A413C]/10">

          {/* Success Message */}
          {success && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2">
              <Check className="h-5 w-5 text-emerald-600" />
              <p className="text-sm text-emerald-700 font-medium">{success}</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-sm text-red-700 font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Input */}
            <div>
              <label className="block text-xs font-bold text-[#4A413C] uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-[#4A413C]/40" />
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  className="w-full pl-10 pr-4 py-2.5 bg-[#EBEFEE]/50 border border-[#4A413C]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#BB6C43] focus:bg-white transition-all text-sm text-[#4A413C] placeholder-[#4A413C]/40 disabled:opacity-60 disabled:cursor-not-allowed"
                  placeholder="Your Name"
                />
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-xs font-bold text-[#4A413C] uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-[#4A413C]/40" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  className="w-full pl-10 pr-4 py-2.5 bg-[#EBEFEE]/50 border border-[#4A413C]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#BB6C43] focus:bg-white transition-all text-sm text-[#4A413C] placeholder-[#4A413C]/40 disabled:opacity-60 disabled:cursor-not-allowed"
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
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={isLoading}
                  className="w-full pl-10 pr-10 py-2.5 bg-[#EBEFEE]/50 border border-[#4A413C]/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#BB6C43] focus:bg-white transition-all text-sm text-[#4A413C] placeholder-[#4A413C]/40 disabled:opacity-60 disabled:cursor-not-allowed"
                  placeholder="Create a strong password"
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
              {formData.password && (
                <div className="mt-2">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="flex-1 h-2 bg-[#EBEFEE] rounded-full overflow-hidden">
                      <div
                        className={`h-full ${passwordStrength.color} transition-all duration-300`}
                        style={{ width: `${(passwordStrength.strength / 3) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-[#4A413C]/70">{passwordStrength.label}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start gap-3 pt-1">
              <button
                type="button"
                onClick={() => setAgreedToTerms(!agreedToTerms)}
                className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-md border-2 transition-all duration-200 flex items-center justify-center ${
                  agreedToTerms
                    ? 'bg-[#BB6C43] border-[#BB6C43]'
                    : 'border-[#4A413C]/30 hover:border-[#BB6C43]'
                }`}
              >
                {agreedToTerms && <Check className="h-3.5 w-3.5 text-white" />}
              </button>
              <label className="text-xs sm:text-sm text-[#4A413C]/70 leading-relaxed">
                I agree to the{' '}
                <button type="button" className="text-[#BB6C43] hover:text-[#a65d37] font-medium">
                  Terms of Service
                </button>{' '}
                and{' '}
                <button type="button" className="text-[#BB6C43] hover:text-[#a65d37] font-medium">
                  Privacy Policy
                </button>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || !agreedToTerms}
              className="w-full mt-2 bg-[#BB6C43] hover:bg-[#a65d37] text-white font-bold py-3 rounded-xl transition-all shadow-md shadow-[#BB6C43]/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Creating account...</span>
                </>
              ) : (
                <>
                  <span>Create account</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Sign In Link */}
        <p className="text-center mt-5 text-sm text-[#4A413C]/70">
          Already have an account?{' '}
          <button
            onClick={() => navigate('/login')}
            className="text-[#BB6C43] hover:text-[#a65d37] font-bold hover:underline"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}
