import { History as HistoryIcon } from 'lucide-react';
import React from 'react'

const History = () => (
  <div className="flex-1 flex items-center justify-center">
    <div className="text-center">
      <HistoryIcon className="w-16 h-16 text-slate-600 mx-auto mb-4" />
      <h2 className="text-2xl font-bold mb-2">History & Logs</h2>
      <p className="text-slate-400">View past interactions and events</p>
    </div>
  </div>
);


export default History