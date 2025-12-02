import React, { useState, useEffect, useRef } from "react";
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  Power,
  PowerOff,
  Activity,
  Eye,
  Volume2,
} from "lucide-react";
import { useSettings } from "../contexts/SettingsContext";

const LOGS_KEY = "capstone-activity-log";

const Dashboard = () => {
    const {
    microphone,
    webcam,
    autoStart,
    gestureEnabled,
    recordAudio,
    dashboardState,
    setDashboardState,
  } = useSettings();

  // pull individual values from shared state
  const { isActive, isMicActive, isCameraActive, mode } = dashboardState;

  // helper to update dashboardState in context
  const updateDashboardState = (patch) => {
    setDashboardState((prev) => ({
      ...prev,
      ...patch,
    }));
  };

  // re-create the "setters" so the rest of your code works the same
  const setIsActive = (valueOrFn) => {
    setDashboardState((prev) => ({
      ...prev,
      isActive:
        typeof valueOrFn === "function"
          ? valueOrFn(prev.isActive)
          : valueOrFn,
    }));
  };

  const setIsMicActive = (valueOrFn) => {
    setDashboardState((prev) => ({
      ...prev,
      isMicActive:
        typeof valueOrFn === "function"
          ? valueOrFn(prev.isMicActive)
          : valueOrFn,
    }));
  };

  const setIsCameraActive = (valueOrFn) => {
    setDashboardState((prev) => ({
      ...prev,
      isCameraActive:
        typeof valueOrFn === "function"
          ? valueOrFn(prev.isCameraActive)
          : valueOrFn,
    }));
  };

  const setMode = (valueOrFn) => {
    setDashboardState((prev) => ({
      ...prev,
      mode:
        typeof valueOrFn === "function"
          ? valueOrFn(prev.mode)
          : valueOrFn,
    }));
  };

  const [currentGesture, setCurrentGesture] = useState({
    label: "None",
    confidence: 0,
  });
  const [lastVoiceCommand, setLastVoiceCommand] = useState({
    text: "",
    intent: "",
    confidence: 0,
  });
  const [audioLevel, setAudioLevel] = useState(0);

  const [micStream, setMicStream] = useState(null);
  const [camStream, setCamStream] = useState(null);
  const camStreamRef = useRef(null);

  // video element ref for real camera feed
  const videoRef = useRef(null);

  const [activityLog, setActivityLog] = useState(() => {
    try {
      const raw = localStorage.getItem(LOGS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.error("log parse error", e);
    }
    return [
      {
        id: 1,
        type: "VOICE",
        command: "open chrome",
        intent: "open_chrome",
        timestamp: "10:23:45",
      },
      {
        id: 2,
        type: "GESTURE",
        command: "swipe_left",
        intent: "go_back",
        timestamp: "10:23:47",
      },
      {
        id: 3,
        type: "ACTION",
        command: "Execution success",
        intent: "",
        timestamp: "10:23:48",
      },
    ];
  });

  // persist logs
  useEffect(() => {
    try {
      localStorage.setItem(LOGS_KEY, JSON.stringify(activityLog));
    } catch (e) {
      console.error("log persist error", e);
    }
  }, [activityLog]);

  const addLog = (type, command, intent) => {
    const newLog = {
      id: Date.now(),
      type,
      command,
      intent,
      timestamp: new Date().toLocaleTimeString(),
    };
    setActivityLog((prev) => [newLog, ...prev].slice(0, 50));
  };

  // auto-start from settings
  useEffect(() => {
    if (autoStart && !isActive) {
      setIsActive(true);
      addLog("SYSTEM", "Assistant auto-started", "auto_start");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStart]);

  // fake audio visualizer (still random for now)
  useEffect(() => {
    if (isActive && isMicActive && mode !== "gesture") {
      const interval = setInterval(() => {
        setAudioLevel(Math.random() * 100);
      }, 100);
      return () => clearInterval(interval);
    } else {
      setAudioLevel(0);
    }
  }, [isActive, isMicActive, mode]);

  const toggleAssistant = () => {
    setIsActive((prev) => {
      const next = !prev;
      addLog(
        "SYSTEM",
        next ? "Assistant started" : "Assistant stopped",
        next ? "system_start" : "system_stop"
      );
      return next;
    });
  };

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    addLog("SYSTEM", `Mode changed to ${nextMode}`, `mode_${nextMode}`);
  };

  // MIC STREAM (logic same, just used for visualiser / future)
  useEffect(() => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      return;
    }

    if (!isActive || !isMicActive || mode === "gesture") {
      if (micStream) {
        micStream.getTracks().forEach((t) => t.stop());
        setMicStream(null);
      }
      return;
    }

    const constraints = {
      audio:
        microphone && microphone !== "default"
          ? { deviceId: { exact: microphone } }
          : true,
      video: false,
    };

    navigator.mediaDevices
      .getUserMedia(constraints)
      .then((stream) => {
        if (micStream) {
          micStream.getTracks().forEach((t) => t.stop());
        }
        setMicStream(stream);
        addLog("SYSTEM", "Microphone stream started", "mic_stream_on");
      })
      .catch((err) => {
        console.error("Mic getUserMedia error", err);
        addLog("SYSTEM", "Microphone error / permission denied", "mic_error");
      });

    return () => {
      if (micStream) {
        micStream.getTracks().forEach((t) => t.stop());
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive, isMicActive, mode, microphone]);

  // CAMERA STREAM
  useEffect(() => {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    return;
  }

  const cameraShouldBeOn =
    isActive && isCameraActive && gestureEnabled && mode !== "voice";

  // If we shouldn't be using the camera, make sure to fully stop any existing stream
  if (!cameraShouldBeOn) {
    if (camStreamRef.current) {
      camStreamRef.current.getTracks().forEach((t) => t.stop());
      camStreamRef.current = null;
    }
    if (camStream) {
      setCamStream(null);
    }
    return;
  }

  const constraints = {
    audio: false,
    video:
      webcam && webcam !== "default"
        ? { deviceId: { exact: webcam } }
        : true,
  };

  let cancelled = false;

  navigator.mediaDevices
    .getUserMedia(constraints)
    .then((stream) => {
      if (cancelled) {
        // if the effect was cleaned up before this resolved, immediately stop this stream
        stream.getTracks().forEach((t) => t.stop());
        return;
      }

      // stop any previous live stream
      if (camStreamRef.current) {
        camStreamRef.current.getTracks().forEach((t) => t.stop());
      }

      camStreamRef.current = stream;
      setCamStream(stream);
      addLog("SYSTEM", "Camera stream started", "camera_stream_on");
    })
    .catch((err) => {
      console.error("Camera getUserMedia error", err);
      addLog("SYSTEM", "Camera error / permission denied", "camera_error");
    });

  // Cleanup for dependency changes / unmount
  return () => {
    cancelled = true;
    if (camStreamRef.current && !cameraShouldBeOn) {
      // if we are turning camera off, make sure it is stopped
      camStreamRef.current.getTracks().forEach((t) => t.stop());
      camStreamRef.current = null;
    }
  };
  // camStream is not in deps on purpose; we use camStreamRef for latest stream
}, [isActive, isCameraActive, gestureEnabled, mode, webcam]);


  // attach camStream to <video>
  useEffect(() => {
    if (!videoRef.current) return;

    if (camStream) {
      videoRef.current.srcObject = camStream;
      videoRef.current
        .play()
        .catch((err) => console.log("video play error", err));
    } else {
      videoRef.current.srcObject = null;
    }
  }, [camStream]);

  // sync camera with gestureEnabled
  useEffect(() => {
    if (!gestureEnabled && isCameraActive) {
      setIsCameraActive(false);
    }
  }, [gestureEnabled, isCameraActive]);

  const toggleMic = () => {
    setIsMicActive((prev) => {
      const next = !prev;
      addLog(
        "SYSTEM",
        next ? "Microphone unmuted" : "Microphone muted",
        next ? "mic_on" : "mic_off"
      );
      return next;
    });
  };

  const toggleCamera = () => {
    setIsCameraActive((prev) => {
      const next = !prev;
      addLog(
        "SYSTEM",
        next ? "Camera enabled" : "Camera disabled",
        next ? "camera_on" : "camera_off"
      );
      return next;
    });
  };

  // Final safety: if Dashboard unmounts for any reason, stop any leftover camera stream
useEffect(() => {
  return () => {
    if (camStreamRef.current) {
      camStreamRef.current.getTracks().forEach((t) => t.stop());
      camStreamRef.current = null;
    }
  };
}, []);


  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Control Bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
        <div className="flex items-center gap-3">
          {/* Mode Selector */}
          <div className="flex bg-slate-700 rounded-lg p-0.5">
            <button
              onClick={() => handleModeChange("voice")}
              className={`px-3 py-1.5 rounded transition-all ${
                mode === "voice" ? "bg-blue-500" : "hover:bg-slate-600"
              }`}
              title="Voice Only"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => handleModeChange("gesture")}
              className={`px-3 py-1.5 rounded transition-all ${
                mode === "gesture" ? "bg-blue-500" : "hover:bg-slate-600"
              }`}
              title="Gesture Only"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => handleModeChange("both")}
              className={`px-3 py-1.5 rounded transition-all ${
                mode === "both" ? "bg-blue-500" : "hover:bg-slate-600"
              }`}
              title="Both"
            >
              <Activity className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mic toggle */}
          <button
            onClick={toggleMic}
            className={`p-2 rounded-lg transition-all ${
              isMicActive
                ? "bg-green-600 hover:bg-green-700"
                : "bg-red-600 hover:bg-red-700"
            }`}
            title={isMicActive ? "Mute Microphone" : "Unmute Microphone"}
          >
            {isMicActive ? (
              <Mic className="w-4 h-4" />
            ) : (
              <MicOff className="w-4 h-4" />
            )}
          </button>

          {/* Camera toggle */}
          <button
            onClick={toggleCamera}
            className={`p-2 rounded-lg transition-all ${
              isCameraActive
                ? "bg-green-600 hover:bg-green-700"
                : "bg-red-600 hover:bg-red-700"
            }`}
            title={isCameraActive ? "Disable Camera" : "Enable Camera"}
            disabled={!gestureEnabled}
          >
            {isCameraActive ? (
              <Video className="w-4 h-4" />
            ) : (
              <VideoOff className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Start / Stop */}
        <button
          onClick={toggleAssistant}
          className={`px-5 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 ${
            isActive ? "bg-red-600 hover:bg-red-700" : "bg-blue-600 hover:bg-blue-700"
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
        {/* Webcam / Gesture Panel */}
        <div className="flex-1 bg-slate-800 rounded-lg p-3 border border-slate-700 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold flex items-center gap-2">
              <Video className="w-4 h-4 text-blue-400" />
              Gesture Detection
            </h2>
            <div
              className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                isCameraActive && gestureEnabled && isActive && mode !== "voice"
                  ? "bg-green-500/20 text-green-400"
                  : "bg-red-500/20 text-red-400"
              }`}
            >
              {isCameraActive && gestureEnabled && isActive && mode !== "voice"
                ? "Active"
                : "Inactive"}
            </div>
          </div>

          {/* REAL VIDEO FEED */}
          <div className="flex-1 bg-slate-900 rounded-lg mb-2 flex items-center justify-center border border-slate-700 min-h-0 overflow-hidden">
            {isCameraActive && gestureEnabled && camStream ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center">
                <VideoOff className="w-10 h-10 text-slate-600 mx-auto mb-1" />
                <p className="text-slate-500 text-xs">
                  Camera disabled or not started
                </p>
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Gesture:</span>
              <span className="font-semibold text-blue-400">
                {currentGesture.label}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Confidence:</span>
              <span className="font-mono text-green-400">
                {(currentGesture.confidence * 100).toFixed(1)}%
              </span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-linear-to-r from-blue-500 to-green-400 h-full transition-all duration-300"
                style={{ width: `${currentGesture.confidence * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Audio / Voice Panel (still random visualiser) */}
        <div className="flex-1 bg-slate-800 rounded-lg p-3 border border-slate-700 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold flex items-center gap-2">
              <Mic className="w-4 h-4 text-green-400" />
              Voice Recognition
            </h2>
            <div
              className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                isMicActive && isActive && mode !== "gesture"
                  ? "bg-green-500/20 text-green-400"
                  : "bg-red-500/20 text-red-400"
              }`}
            >
              {isMicActive && isActive && mode !== "gesture"
                ? "Listening"
                : "Muted"}
            </div>
          </div>

          <div className="flex-1 bg-slate-900 rounded-lg p-2 mb-2 border border-slate-700 min-h-0">
            <div className="flex items-end justify-center gap-0.5 h-full ">
              {Array.from({ length: 70 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-linear-to-t from-green-500 to-green-400 w-1 rounded-full transition-all duration-100"
                  style={{
                    height:
                      isMicActive && isActive && mode !== "gesture"
                        ? `${Math.max(
                            15,
                            audioLevel *
                              Math.abs(
                                Math.sin((i + Date.now() / 100) * 0.5)
                              )
                          )}%`
                        : "10%",
                  }}
                />
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div>
              <span className="text-slate-400 text-xs">Last Command:</span>
              <p className="font-medium text-sm text-white mt-0.5 truncate">
                {lastVoiceCommand.text || "Waiting for input..."}
              </p>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Intent:</span>
              <span className="font-mono text-purple-400">
                {lastVoiceCommand.intent || "N/A"}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Confidence:</span>
              <span className="font-mono text-green-400">
                {lastVoiceCommand.confidence
                  ? `${(lastVoiceCommand.confidence * 100).toFixed(1)}%`
                  : "0%"}
              </span>
            </div>
            <p className="text-[0.65rem] text-slate-500">
              Mic device: {microphone || "default"}{" "}
              {recordAudio ? "(recording enabled)" : ""}
            </p>
          </div>
        </div>
      </div>

      {/* Activity Log */}
      <div
        className="bg-slate-800 mx-3 mb-3 rounded-lg p-2 border border-slate-700"
        style={{ height: "180px" }}
      >
        <h2 className="text-xs font-semibold mb-1.5 flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-purple-400" />
          Live Activity Log
        </h2>
        <div
          className="space-y-1 overflow-y-auto"
          style={{ height: "145px" }}
        >
          {activityLog.map((log) => (
            <div
              key={log.id}
              className="flex items-center gap-2 bg-slate-900 px-2 py-1 rounded border border-slate-700 text-xs"
            >
              <span className="text-slate-500 font-mono min-w-[55px] text-[10px]">
                {log.timestamp}
              </span>
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] font-semibold min-w-[60px] text-center ${
                  log.type === "VOICE"
                    ? "bg-green-500/20 text-green-400"
                    : log.type === "GESTURE"
                    ? "bg-blue-500/20 text-blue-400"
                    : log.type === "ACTION"
                    ? "bg-purple-500/20 text-purple-400"
                    : log.type === "SYSTEM"
                    ? "bg-amber-500/20 text-amber-300"
                    : "bg-slate-500/20 text-slate-400"
                }`}
              >
                {log.type}
              </span>
              <span className="text-white flex-1 truncate">{log.command}</span>
              {log.intent && (
                <>
                  <span className="text-slate-500">→</span>
                  <span className="text-slate-400 font-mono text-[10px]">
                    {log.intent}
                  </span>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
