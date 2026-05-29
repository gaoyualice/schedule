import React from 'react';
import { Volume2, CheckCircle, AlertCircle } from 'lucide-react';

const TranscriptDisplay = ({ transcript, isListening, lastCommand }) => {
  if (!transcript && !lastCommand) return null;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
      <div className="flex items-center mb-3">
        <Volume2 className="w-5 h-5 text-blue-500 mr-2" />
        <h3 className="font-semibold text-gray-800">语音转录</h3>
      </div>
      
      {transcript && (
        <div className="mb-4">
          <p className="text-gray-700 bg-gray-50 p-3 rounded-lg border-l-4 border-blue-500">
            {transcript}
          </p>
          {isListening && (
            <div className="flex items-center mt-2 text-blue-600">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
              </div>
              <span className="ml-2 text-sm">正在识别中...</span>
            </div>
          )}
        </div>
      )}
      
      {lastCommand && (
        <div className="flex items-center text-green-600">
          <CheckCircle className="w-4 h-4 mr-2" />
          <span className="text-sm">
            已执行: {lastCommand}
          </span>
        </div>
      )}
    </div>
  );
};

export default TranscriptDisplay;
