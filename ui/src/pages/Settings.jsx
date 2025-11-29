import React from 'react'
import { Settings as SettingsIcon } from 'lucide-react';

const Settings = () => (
  <div className="flex-1 flex items-center justify-center">
    <div className="text-center">
      <SettingsIcon className="w-16 h-16 text-slate-600 mx-auto mb-4" />
      <h2 className="text-2xl font-bold mb-2">Settings</h2>
      <p className="text-slate-400">Configure your assistant</p>
    </div>
  </div>
);

export default Settings