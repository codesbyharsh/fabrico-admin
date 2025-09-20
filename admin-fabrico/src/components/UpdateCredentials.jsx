import { useState } from 'react';
import axios from 'axios';
import { Eye, EyeOff, Mail, Lock } from 'react-feather';
import { useAuth } from '../context/AuthContext';

export default function UpdateCredentials() {
  const { admin, setAdmin } = useAuth();
  // Email Update State
  const [newEmail, setNewEmail] = useState('');
  const [emailPassword, setEmailPassword] = useState('');
  const [showEmailPassword, setShowEmailPassword] = useState(false);
  const [emailMessage, setEmailMessage] = useState('');
  const [emailError, setEmailError] = useState('');

  // Password Update State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleEmailUpdate = async (e) => {
    e.preventDefault();
    setEmailError('');
    setEmailMessage('');

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/update-email`,
        { email: admin.email, newEmail, currentPassword: emailPassword }
      );
      setEmailMessage('Email updated successfully');
      setNewEmail('');
      setEmailPassword('');
      setAdmin({ ...admin, email: newEmail });
    } catch (err) {
      setEmailError(err.response?.data?.error || 'Failed to update email');
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordMessage('');

    if (newPassword !== confirmPassword) {
      setPasswordError("Passwords don't match");
      return;
    }

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/update-password`,
        { email: admin.email, currentPassword, newPassword }
      );
      setPasswordMessage('Password updated successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setPasswordError(err.response?.data?.error || 'Failed to update password');
    }
  };

  return (
    <div className="space-y-6 md:space-y-8 p-4 md:p-6 max-w-4xl mx-auto">
      {/* Header Section */}
      <div className="text-center mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Account Settings</h1>
        <p className="text-gray-600 mt-2">Update your email and password</p>
      </div>

      {/* Email Update Section */}
      <div className="bg-white p-5 md:p-7 rounded-xl shadow-md border border-gray-100 transition-all hover:shadow-lg">
        <div className="flex items-center mb-5">
          <div className="bg-blue-100 p-3 rounded-full mr-4">
            <Mail className="text-blue-600" size={20} />
          </div>
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800">Update Email Address</h2>
        </div>
        
        {emailMessage && (
          <div className="bg-green-50 text-green-700 p-3 rounded-lg mb-5 border border-green-200 flex items-center">
            <i className="fas fa-check-circle mr-2"></i>
            {emailMessage}
          </div>
        )}
        {emailError && (
          <div className="bg-red-50 text-red-700 p-3 rounded-lg mb-5 border border-red-200 flex items-center">
            <i className="fas fa-exclamation-circle mr-2"></i>
            {emailError}
          </div>
        )}

        <form onSubmit={handleEmailUpdate} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">New Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="email"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="Enter new email address"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type={showEmailPassword ? 'text' : 'password'}
                value={emailPassword}
                onChange={(e) => setEmailPassword(e.target.value)}
                placeholder="Enter your current password"
                className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                required
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 transition"
                onClick={() => setShowEmailPassword((prev) => !prev)}
              >
                {showEmailPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition font-medium flex items-center justify-center shadow-md hover:shadow-lg"
          >
            <Mail className="mr-2" size={18} />
            Update Email
          </button>
        </form>
      </div>

      {/* Password Update Section */}
      <div className="bg-white p-5 md:p-7 rounded-xl shadow-md border border-gray-100 transition-all hover:shadow-lg">
        <div className="flex items-center mb-5">
          <div className="bg-purple-100 p-3 rounded-full mr-4">
            <Lock className="text-purple-600" size={20} />
          </div>
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800">Change Password</h2>
        </div>
        
        {passwordMessage && (
          <div className="bg-green-50 text-green-700 p-3 rounded-lg mb-5 border border-green-200 flex items-center">
            <i className="fas fa-check-circle mr-2"></i>
            {passwordMessage}
          </div>
        )}
        {passwordError && (
          <div className="bg-red-50 text-red-700 p-3 rounded-lg mb-5 border border-red-200 flex items-center">
            <i className="fas fa-exclamation-circle mr-2"></i>
            {passwordError}
          </div>
        )}

        <form onSubmit={handlePasswordUpdate} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type={showCurrent ? 'text' : 'password'}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter your current password"
                className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                required
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 transition"
                onClick={() => setShowCurrent((prev) => !prev)}
              >
                {showCurrent ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type={showNew ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                required
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 transition"
                onClick={() => setShowNew((prev) => !prev)}
              >
                {showNew ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type={showConfirm ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your new password"
                className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                required
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 transition"
                onClick={() => setShowConfirm((prev) => !prev)}
              >
                {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition font-medium flex items-center justify-center shadow-md hover:shadow-lg"
          >
            <Lock className="mr-2" size={18} />
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}