import React, { useEffect, useState } from "react";
import { Settings as SettingsIcon } from "lucide-react";
import { useSettings } from "../contexts/SettingsContext";

export default function Settings() {
  const {
    theme,
    setTheme,
    autoStart,
    setAutoStart,
    microphone,
    setMicrophone,
    webcam,
    setWebcam,
    gestureEnabled,
    setGestureEnabled,
    recordAudio,
    setRecordAudio,
    saveSnapshots,
    setSaveSnapshots,
    clearLogs,
  } = useSettings();

  const [micOptions, setMicOptions] = useState([]);
  const [camOptions, setCamOptions] = useState([]);

  // Load devices
  useEffect(() => {
    async function load() {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        setMicOptions(devices.filter((d) => d.kind === "audioinput"));
        setCamOptions(devices.filter((d) => d.kind === "videoinput"));
      } catch (err) {
        console.log("Cannot load devices", err);
      }
    }
    load();
  }, []);

  return (
    <div className="h-full w-full overflow-y-auto px-6 py-5 space-y-4 bg-slate-950/60">
      <header className="flex flex-col gap-2">
        <h1 className="text-xl md:text-2xl font-semibold text-slate-50 flex items-center gap-2">
          <SettingsIcon className="w-5 h-5 text-slate-400" />
          Settings
        </h1>
      </header>

      {/* GENERAL */}
      <section className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 md:p-5 space-y-3">
        <h2 className="text-sm font-semibold text-slate-100">A. General</h2>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Theme */}
          <div>
            <label className="text-xs text-slate-200">Theme</label>
            <div className="inline-flex mt-1 rounded-md border border-slate-700 bg-slate-950/70 p-1">
              <button
                onClick={() => setTheme("light")}
                className={`px-3 py-1 rounded-md ${
                  theme === "light" ? "bg-white text-black" : "text-white"
                }`}
              >
                Light
              </button>
              <button
                onClick={() => setTheme("dark")}
                className={`px-3 py-1 rounded-md ${
                  theme === "dark" ? "bg-slate-800 text-white" : "text-white"
                }`}
              >
                Dark
              </button>
            </div>
          </div>

          {/* Auto start */}
          <div>
            <label className="text-xs text-slate-200">Auto-start</label>
            <label className="flex gap-2 items-center mt-1 text-slate-100 text-xs">
              <input
                type="checkbox"
                checked={autoStart}
                onChange={(e) => setAutoStart(e.target.checked)}
              />
              Start assistant on launch
            </label>
          </div>
        </div>
      </section>

      {/* DEVICES */}
      <section className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 md:p-5 space-y-3">
        <h2 className="text-sm font-semibold text-slate-100">B. Devices</h2>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Microphone */}
          <div>
            <label className="text-xs text-slate-200">Microphone</label>
            <select
              className="w-full mt-1 rounded-md border border-slate-700 bg-slate-950/70 px-2 py-1 text-xs"
              value={microphone}
              onChange={(e) => setMicrophone(e.target.value)}
            >
              {micOptions.map((m) => (
                <option key={m.deviceId} value={m.deviceId}>
                  {m.label || "Microphone"}
                </option>
              ))}
            </select>
          </div>

          {/* Webcam */}
          <div>
            <label className="text-xs text-slate-200">Webcam</label>
            <select
              className="w-full mt-1 rounded-md border border-slate-700 bg-slate-950/70 px-2 py-1 text-xs"
              value={webcam}
              onChange={(e) => setWebcam(e.target.value)}
            >
              {camOptions.map((c) => (
                <option key={c.deviceId} value={c.deviceId}>
                  {c.label || "Camera"}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* GESTURES */}
      <section className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 md:p-5">
        <h2 className="text-sm font-semibold text-slate-100">D. Gesture Settings</h2>

        <label className="flex gap-2 items-center mt-1 text-xs text-slate-200">
          <input
            type="checkbox"
            checked={gestureEnabled}
            onChange={(e) => setGestureEnabled(e.target.checked)}
          />
          Enable gesture detection
        </label>
      </section>

      {/* LOGS */}
      <section className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 md:p-5 mb-6">
        <h2 className="text-sm font-semibold text-slate-100">F. Logs</h2>

        <button
          onClick={clearLogs}
          className="mt-2 px-3 py-1 border border-red-500 text-red-300 rounded-md text-xs"
        >
          Clear activity logs
        </button>

        <div className="mt-3 flex flex-col gap-2 text-xs text-slate-200">
          <label className="flex gap-2 items-center">
            <input
              type="checkbox"
              checked={recordAudio}
              onChange={(e) => setRecordAudio(e.target.checked)}
            />
            Record audio snippets
          </label>

          <label className="flex gap-2 items-center">
            <input
              type="checkbox"
              checked={saveSnapshots}
              onChange={(e) => setSaveSnapshots(e.target.checked)}
            />
            Save camera snapshots
          </label>
        </div>
      </section>
    </div>
  );
}
