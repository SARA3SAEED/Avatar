import React, { useState } from 'react';

interface LoginOverlayProps {
  onLogin: (avatar: string, voice: string) => void;
}

const LoginOverlay: React.FC<LoginOverlayProps> = ({ onLogin }) => {
  const [selectedAvatar, setSelectedAvatar] = useState('Lisa');
  const [selectedVoice, setSelectedVoice] = useState('en-US-AvaMultilingualNeural');

  const handleLogin = () => {
    onLogin(selectedAvatar, selectedVoice);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900"></div>
      
      <div className="relative bg-white rounded-lg shadow-2xl p-8 max-w-md w-full mx-4">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Login</h2>
        </div>

        <div className="space-y-4 mb-6">
          <input
            type="email"
            placeholder="user@email.com"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
          <input
            type="password"
            placeholder="****************"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
        </div>

        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-3">Pick an avatar and voice</p>
          <div className="flex gap-3">
            <select
              value={selectedAvatar}
              onChange={(e) => setSelectedAvatar(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            >
              <option value="Lisa">Lisa</option>
              <option value="Meg">Meg</option>
              <option value="Max">Max</option>
            </select>
            
            <select
              value={selectedVoice}
              onChange={(e) => setSelectedVoice(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            >
              <option value="en-US-AvaMultilingualNeural">Ava</option>
              <option value="en-US-AmandaMultilingualNeural">Amanda</option>
              <option value="en-US-AndrewMultilingualNeural">Andrew</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default LoginOverlay;