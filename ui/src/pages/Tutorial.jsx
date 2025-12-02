import { BookOpen } from "lucide-react";
import React, { useEffect, useState } from "react";

const gestureList = [
  {
    gesture: "Swipe Left",
    action: "Go Back",
    how: "Hold your hand at chest level and move it smoothly from right to left across your body.",
    icon: "⬅️",
    color: "from-sky-500 to-blue-500",
  },
  {
    gesture: "Swipe Right",
    action: "Go Forward",
    how: "Hold your hand at chest level and move it smoothly from left to right across your body.",
    icon: "➡️",
    color: "from-emerald-500 to-teal-500",
  },
  {
    gesture: "Open Palm",
    action: "Pause / Stop",
    how: "Raise your hand with fingers fully open, facing the camera, and hold for about 1–2 seconds.",
    icon: "✋",
    color: "from-amber-400 to-orange-500",
  },
  {
    gesture: "Closed Fist",
    action: "Play / Confirm",
    how: "Raise a closed fist toward the camera and hold briefly to confirm or resume.",
    icon: "✊",
    color: "from-violet-500 to-fuchsia-500",
  },
  // add more gestures here if you define them
];

// NOTE: These are *general examples*, not a fixed whitelist.
// The NLP layer is intended to handle many natural variations.
const voiceExamples = [
  {
    phrase: `“open my browser” / “start Spotify” / “launch Visual Studio Code”`,
    intent: "Launch or switch to applications",
    example:
      "The assistant detects the application name and opens or focuses the corresponding window.",
  },
  {
    phrase: `“turn the volume down a bit” / “mute the sound” / “make it louder”`,
    intent: "Control system volume",
    example:
      "Adjusts system volume up or down, or mutes it completely based on the user’s intent.",
  },
  {
    phrase: `“increase the screen brightness” / “make the display dimmer”`,
    intent: "Adjust display / brightness",
    example:
      "Changes the screen brightness to be higher or lower according to the request.",
  },
  
  {
    phrase: `“scroll down a little” / “scroll to the top” / “move to the bottom of this page”`,
    intent: "Content navigation",
    example:
      "Scrolls within the active window or document in the requested direction and amount.",
  },
  {
    phrase: `“open my downloads folder” / “show me the pictures folder”`,
    intent: "Open system locations",
    example:
      "Opens common system folders (e.g., Downloads, Documents, Pictures) by name.",
  },
];

export default function Tutorial() {
  const [showOnStartup, setShowOnStartup] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("showTutorialOnStartup");
    if (saved !== null) setShowOnStartup(saved === "true");
  }, []);

  useEffect(() => {
    localStorage.setItem("showTutorialOnStartup", String(showOnStartup));
  }, [showOnStartup]);

  return (
    <div className="h-full w-full overflow-y-auto px-6 py-5 space-y-4 bg-slate-950/60">
      {/* HEADER */}
      <header className="flex flex-col gap-2">
        <h1 className="text-xl md:text-2xl font-semibold text-slate-50">
          Tutorial / Guide
        </h1>
        <p className="text-xs md:text-sm text-slate-400 max-w-2xl">
          Learn what the Capstone Assistant can do, which gestures and natural
          language voice commands are supported, and how to use the app
          correctly during demos or user studies.
        </p>
      </header>

      {/* A. INTRODUCTION */}
      <section className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 md:p-5 space-y-4">
        <h2 className="text-sm font-semibold text-slate-100">A. Introduction</h2>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wide">
              What the assistant can do
            </h3>
            <ul className="list-disc pl-5 text-xs md:text-sm text-slate-300 space-y-1">
              <li>
                Combine <span className="font-semibold">voice</span> and{" "}
                <span className="font-semibold">gesture</span> input to control
                the system.
              </li>
              <li>
                Detect gestures from the{" "}
                <span className="font-semibold">webcam feed</span> and map them
                to actions.
              </li>
              <li>
                Recognise spoken commands and infer the user&apos;s intent using{" "}
                <span className="font-semibold">NLP</span> (natural language
                processing), not just a fixed list of keywords.
              </li>
              <li>
                Log all activity in the{" "}
                <span className="font-semibold">Live Activity Log</span> for
                evaluation.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="space-y-1">
              <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wide">
                Voice command basics
              </h3>
              <ul className="list-disc pl-5 text-xs md:text-sm text-slate-300 space-y-1">
                <li>Speak clearly in a calm, normal pace.</li>
                <li>
                  You don&apos;t have to remember exact phrases —{" "}
                  <span className="font-semibold">speak naturally</span> and the
                  assistant will try to infer your intent.
                </li>
                <li>Wait for feedback before issuing a new command.</li>
              </ul>
            </div>

            <div className="space-y-1">
              <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wide">
                Gesture basics
              </h3>
              <ul className="list-disc pl-5 text-xs md:text-sm text-slate-300 space-y-1">
                <li>Keep your upper body fully inside the camera frame.</li>
                <li>Perform gestures in a deliberate, visible way.</li>
                <li>Use only the gestures defined for this prototype.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* B. GESTURE CARDS */}
      <section className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 md:p-5 space-y-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-semibold text-slate-100">
            B. Gestures & Mapped Actions
          </h2>
          <p className="text-xs md:text-sm text-slate-400 max-w-3xl">
            Each card shows a gesture, the action it controls, and a short guide
            on how the participant should perform it in front of the camera.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {gestureList.map((g) => (
            <div
              key={g.gesture}
              className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950/60 p-3 flex flex-col gap-2"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r ${g.color}`}
              />

              <div className="flex items-center justify-between mt-1">
                <div className="flex items-center gap-2">
                  <div
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br ${g.color} text-base`}
                  >
                    {g.icon}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-slate-100">
                      {g.gesture}
                    </span>
                    <span className="text-[0.7rem] text-slate-400">
                      Gesture → {g.action}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-1 text-[0.72rem] text-slate-300 leading-relaxed">
                <span className="font-semibold text-slate-200">
                  How to do it:{" "}
                </span>
                {g.how}
              </div>

              <div className="mt-auto pt-1 flex justify-between items-center text-[0.7rem] text-slate-400">
                <span className="uppercase tracking-wide text-[0.65rem] text-slate-500">
                  Action:{" "}
                  <span className="text-slate-200 font-medium">
                    {g.action}
                  </span>
                </span>
                <span className="rounded-full border border-slate-700 px-2 py-0.5 text-[0.65rem] text-slate-300">
                  Gesture mode
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* C. VOICE COMMANDS (GENERAL / NLP-BASED) */}
      <section className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 md:p-5 space-y-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-semibold text-slate-100">
            C. Examples of Voice Interactions (NLP-based)
          </h2>
          <p className="text-xs md:text-sm text-slate-400">
            The assistant uses natural language processing (NLP) to understand
            what you mean, not just specific keywords. The examples below are{" "}
            <span className="font-semibold">illustrative</span> — users can say
            similar phrases in their own words.
          </p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-800/80 bg-slate-950/40">
          <table className="min-w-full text-xs md:text-sm">
            <thead className="bg-slate-900/90">
              <tr className="text-left text-slate-400">
                <th className="px-3 py-2 font-medium">What you might say</th>
                <th className="px-3 py-2 font-medium">Interpreted intent</th>
                <th className="px-3 py-2 font-medium">Example outcome</th>
              </tr>
            </thead>
            <tbody>
              {voiceExamples.map((c, idx) => (
                <tr
                  key={idx}
                  className="border-t border-slate-800/60 text-slate-200"
                >
                  <td className="px-3 py-2 text-slate-200">{c.phrase}</td>
                  <td className="px-3 py-2">{c.intent}</td>
                  <td className="px-3 py-2 text-slate-300">{c.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* D. HOW TO USE */}
      <section className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 md:p-5 space-y-3">
        <h2 className="text-sm font-semibold text-slate-100">
          D. How to Use the App
        </h2>
        <ol className="list-decimal pl-5 text-xs md:text-sm text-slate-300 space-y-1.5">
          <li>
            <span className="font-semibold">Start the assistant:</span> run the
            backend and open the Dashboard, then press{" "}
            <span className="italic">Start</span>.
          </li>
          <li>
            <span className="font-semibold">Allow permissions:</span> accept mic
            and camera access.
          </li>
          <li>
            <span className="font-semibold">Check conditions:</span> quiet room,
            decent lighting.
          </li>
          <li>
            <span className="font-semibold">Example voice command:</span> say
            something like{" "}
            <code className="bg-slate-800/80 px-1 rounded text-[0.7rem]">
              &quot;open my browser&quot;
            </code>{" "}
            or{" "}
            <code className="bg-slate-800/80 px-1 rounded text-[0.7rem]">
              &quot;turn the volume down a bit&quot;
            </code>
            .
          </li>
          <li>
            <span className="font-semibold">Example gesture:</span> perform{" "}
            <code className="bg-slate-800/80 px-1 rounded text-[0.7rem]">
              Swipe Left
            </code>{" "}
            to go back.
          </li>
          <li>
            <span className="font-semibold">Observe feedback:</span> always
            verify in Dashboard + Live Activity Log.
          </li>
        </ol>
      </section>

      {/* E. CHECKBOX */}
      <section className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 md:p-5 space-y-3 mb-4">
        <h2 className="text-sm font-semibold text-slate-100">
          E. Show this guide at startup?
        </h2>
        <div className="flex flex-col md:flex-row gap-3 md:items-start">
          <label className="inline-flex items-center gap-2 text-xs md:text-sm text-slate-200">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-blue-500 focus:ring-blue-500"
              checked={showOnStartup}
              onChange={(e) => setShowOnStartup(e.target.checked)}
            />
            <span>Show this tutorial when the app starts</span>
          </label>
          <p className="text-xs md:text-sm text-slate-400 max-w-xl">
            Use this for first-time users or usability testing. Turn it off for
            faster access to the Dashboard once users are familiar.
          </p>
        </div>
      </section>
    </div>
  );
}
