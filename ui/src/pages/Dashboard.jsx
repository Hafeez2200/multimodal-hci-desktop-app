import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Video, VideoOff, Power, PowerOff, Activity, Cpu, Eye, Volume2, History, Settings, BookOpen } from 'lucide-react';

// Dashboard Component
const Dashboard = () => {
  const [isActive, setIsActive] = useState(false);
  const [isMicActive, setIsMicActive] = useState(true);
  const [isCameraActive, setIsCameraActive] = useState(true);
  const [mode, setMode] = useState('both');
  const [currentGesture, setCurrentGesture] = useState({ label: 'None', confidence: 0 });
  const [lastVoiceCommand, setLastVoiceCommand] = useState({ text: '', intent: '', confidence: 0 });
  const [audioLevel, setAudioLevel] = useState(0);
  const [activityLog, setActivityLog] = useState([
    { id: 1, type: 'VOICE', command: 'open chrome', intent: 'open_chrome', timestamp: '10:23:45' },
    { id: 2, type: 'GESTURE', command: 'swipe_left', intent: 'go_back', timestamp: '10:23:47' },
    { id: 3, type: 'ACTION', command: 'Execution success', intent: '', timestamp: '10:23:48' },
  ]);

  useEffect(() => {
    if (isActive && isMicActive) {
      const interval = setInterval(() => {
        setAudioLevel(Math.random() * 100);
      }, 100);
      return () => clearInterval(interval);
    } else {
      setAudioLevel(0);
    }
  }, [isActive, isMicActive]);

  const toggleAssistant = () => {
    setIsActive(!isActive);
    if (!isActive) {
      addLog('SYSTEM', 'Assistant started', 'system_start');
    } else {
      addLog('SYSTEM', 'Assistant stopped', 'system_stop');
    }
  };

  const addLog = (type, command, intent) => {
    const newLog = {
      id: Date.now(),
      type,
      command,
      intent,
      timestamp: new Date().toLocaleTimeString()
    };
    setActivityLog(prev => [newLog, ...prev].slice(0, 20));
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Control Bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
        <div className="flex items-center gap-3">
          {/* Mode Selector */}
          <div className="flex bg-slate-700 rounded-lg p-0.5">
            <button
              onClick={() => setMode('voice')}
              className={`px-3 py-1.5 rounded transition-all ${mode === 'voice' ? 'bg-blue-500' : 'hover:bg-slate-600'}`}
              title="Voice Only"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setMode('gesture')}
              className={`px-3 py-1.5 rounded transition-all ${mode === 'gesture' ? 'bg-blue-500' : 'hover:bg-slate-600'}`}
              title="Gesture Only"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setMode('both')}
              className={`px-3 py-1.5 rounded transition-all ${mode === 'both' ? 'bg-blue-500' : 'hover:bg-slate-600'}`}
              title="Both"
            >
              <Activity className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={() => setIsMicActive(!isMicActive)}
            className={`p-2 rounded-lg transition-all ${isMicActive ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}
            title={isMicActive ? 'Mute Microphone' : 'Unmute Microphone'}
          >
            {isMicActive ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setIsCameraActive(!isCameraActive)}
            className={`p-2 rounded-lg transition-all ${isCameraActive ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}`}
            title={isCameraActive ? 'Disable Camera' : 'Enable Camera'}
          >
            {isCameraActive ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
          </button>
        </div>

        <button
          onClick={toggleAssistant}
          className={`px-5 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 ${
            isActive ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isActive ? (
            <>
              <PowerOff className="w-4 h-4" />
              Stop
            </>
          ) : (
            <>
              <Power className="w-4 h-4" />
              Start
            </>
          )}
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex gap-3 p-3 overflow-hidden">
        {/* Webcam Panel */}
        <div className="flex-1 bg-slate-800 rounded-lg p-3 border border-slate-700 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold flex items-center gap-2">
              <Video className="w-4 h-4 text-blue-400" />
              Gesture Detection
            </h2>
            <div className={`px-2 py-0.5 rounded-full text-xs font-medium ${
              isCameraActive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
            }`}>
              {isCameraActive ? 'Active' : 'Inactive'}
            </div>
          </div>

          <div className="flex-1 bg-slate-900 rounded-lg mb-2 flex items-center justify-center border border-slate-700 min-h-0">
            {isCameraActive ? (
              <div className="text-center">
                <Video className="w-10 h-10 text-slate-600 mx-auto mb-1" />
                <p className="text-slate-500 text-xs">Webcam feed</p>
              </div>
            ) : (
              <div className="text-center">
                <VideoOff className="w-10 h-10 text-slate-600 mx-auto mb-1" />
                <p className="text-slate-500 text-xs">Camera disabled</p>
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Gesture:</span>
              <span className="font-semibold text-blue-400">{currentGesture.label}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Confidence:</span>
              <span className="font-mono text-green-400">{(currentGesture.confidence * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-linear-to-r from-blue-500 to-green-400 h-full transition-all duration-300"
                style={{ width: `${currentGesture.confidence * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Audio Panel */}
        <div className="flex-1 bg-slate-800 rounded-lg p-3 border border-slate-700 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold flex items-center gap-2">
              <Mic className="w-4 h-4 text-green-400" />
              Voice Recognition
            </h2>
            <div className={`px-2 py-0.5 rounded-full text-xs font-medium ${
              isMicActive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
            }`}>
              {isMicActive ? 'Listening' : 'Muted'}
            </div>
          </div>

          <div className="flex-1 bg-slate-900 rounded-lg p-2 mb-2 border border-slate-700 min-h-0">
            <div className="flex items-end justify-center gap-0.5 h-full">
              {Array.from({ length: 40 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-linear-to-t from-green-500 to-green-400 w-1 rounded-full transition-all duration-100"
                  style={{
                    height: isMicActive && isActive
                      ? `${Math.max(10, audioLevel * Math.sin((i + Date.now() / 100) * 0.5))}%`
                      : '10%'
                  }}
                />
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div>
              <span className="text-slate-400 text-xs">Last Command:</span>
              <p className="font-medium text-sm text-white mt-0.5 truncate">
                {lastVoiceCommand.text || 'Waiting for input...'}
              </p>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Intent:</span>
              <span className="font-mono text-purple-400">{lastVoiceCommand.intent || 'N/A'}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Confidence:</span>
              <span className="font-mono text-green-400">
                {lastVoiceCommand.confidence ? `${(lastVoiceCommand.confidence * 100).toFixed(1)}%` : '0%'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Log */}
      <div className="bg-slate-800 mx-3 mb-3 rounded-lg p-2 border border-slate-700" style={{ height: '180px' }}>
        <h2 className="text-xs font-semibold mb-1.5 flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-purple-400" />
          Live Activity Log
        </h2>
        <div className="space-y-1 overflow-y-auto" style={{ height: '145px' }}>
          {activityLog.map((log) => (
            <div
              key={log.id}
              className="flex items-center gap-2 bg-slate-900 px-2 py-1 rounded border border-slate-700 text-xs"
            >
              <span className="text-slate-500 font-mono min-w-[55px] text-[10px]">{log.timestamp}</span>
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] font-semibold min-w-[60px] text-center ${
                  log.type === 'VOICE'
                    ? 'bg-green-500/20 text-green-400'
                    : log.type === 'GESTURE'
                    ? 'bg-blue-500/20 text-blue-400'
                    : log.type === 'ACTION'
                    ? 'bg-purple-500/20 text-purple-400'
                    : 'bg-slate-500/20 text-slate-400'
                }`}
              >
                {log.type}
              </span>
              <span className="text-white flex-1 truncate">{log.command}</span>
              {log.intent && (
                <>
                  <span className="text-slate-500">→</span>
                  <span className="text-slate-400 font-mono text-[10px]">{log.intent}</span>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};



export default Dashboard