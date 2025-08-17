import React from 'react';
import { Mic, MicOff } from 'lucide-react';

interface AvatarSectionProps {
  isListening: boolean;
  isSpeaking: boolean;
  isSupported: boolean;
  onStartListening: () => void;
  onStopListening: () => void;
  spokenText: string;
}

const AvatarSection: React.FC<AvatarSectionProps> = ({
  isListening,
  isSpeaking,
  isSupported,
  onStartListening,
  onStopListening,
  spokenText
}) => {
  return (
    <div className="flex flex-col items-center space-y-6">
      {/* Avatar Video/Image Container */}
      <div className={`relative w-80 h-96 rounded-lg overflow-hidden bg-gradient-to-b from-slate-700 to-slate-800 border-2 transition-all duration-300 ${
        isListening ? 'border-blue-400 shadow-lg shadow-blue-400/50' : 
        isSpeaking ? 'border-green-400 shadow-lg shadow-green-400/50' : 
        'border-white/20'
      }`}>
        {/* Avatar placeholder - in real implementation this would be a video element */}
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center">
            <div className="w-32 h-32 bg-gradient-to-b from-pink-200 to-pink-300 rounded-full flex items-center justify-center mb-4 mx-auto">
              <div className="text-6xl">👩‍💼</div>
            </div>
            <p className="text-white/80 text-sm">Lisa - Virtual Assistant</p>
          </div>
        </div>
        
        {/* Status Indicator */}
        {(isListening || isSpeaking) && (
          <div className="absolute bottom-4 left-4 right-4">
            <div className={`text-center text-xs font-medium px-3 py-2 rounded-full ${
              isListening ? 'bg-blue-500 text-white' : 'bg-green-500 text-white'
            }`}>
              {isListening ? '🎤 Listening...' : '🗣️ Speaking...'}
            </div>
          </div>
        )}
      </div>

      {/* Voice Control Card */}
      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 text-center min-w-80">
        <div className="mb-4">
          {isSupported ? (
            <button
              onClick={isListening ? onStopListening : onStartListening}
              className={`relative rounded-full p-4 inline-flex items-center justify-center transition-all duration-300 ${
                isListening 
                  ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
                  : 'bg-blue-500 hover:bg-blue-600 hover:scale-105'
              }`}
            >
              <Mic className="w-6 h-6 text-white" />
              
              {isListening && (
                <div className="absolute inset-0 rounded-full border-4 border-red-300 animate-ping"></div>
              )}
            </button>
          ) : (
            <div className="bg-gray-500 rounded-full p-4 inline-flex items-center justify-center">
              <MicOff className="w-6 h-6 text-white" />
            </div>
          )}
        </div>
        
        <p className="text-white/90 text-sm font-medium">
          {!isSupported ? 
            'Voice recognition not supported in this browser' :
            isListening ? 
            'Listening... Click to stop' : 
            spokenText || 'Press the mic to start talking'
          }
        </p>
      </div>
    </div>
  );
};

export default AvatarSection;