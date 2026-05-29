import React from 'react';
import { Mic, MicOff } from 'lucide-react';

const VoiceButton = ({ isListening, onStart, onStop, disabled }) => {
  return (
    <div className="flex flex-col items-center space-y-2">
      <button
        onClick={isListening ? onStop : onStart}
        disabled={disabled}
        className={`
          w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300
          ${isListening 
            ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
            : 'bg-blue-500 hover:bg-blue-600'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}
          shadow-lg
        `}
      >
        {isListening ? (
          <MicOff className="w-8 h-8 text-white" />
        ) : (
          <Mic className="w-8 h-8 text-white" />
        )}
      </button>
      
      <div className="text-center">
        <p className="text-sm font-medium text-gray-700">
          {isListening ? '正在聆听...' : '点击开始语音'}
        </p>
        {isListening && (
          <div className="flex space-x-1 mt-1">
            <div className="w-1 h-1 bg-red-500 rounded-full animate-bounce"></div>
            <div className="w-1 h-1 bg-red-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
            <div className="w-1 h-1 bg-red-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VoiceButton;
