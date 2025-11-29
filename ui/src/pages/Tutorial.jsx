import { BookOpen } from 'lucide-react';
import React from 'react'

const Tutorial = () => (
  <div className="flex-1 flex items-center justify-center">
    <div className="text-center">
      <BookOpen className="w-16 h-16 text-slate-600 mx-auto mb-4" />
      <h2 className="text-2xl font-bold mb-2">Tutorial & Guide</h2>
      <p className="text-slate-400">Learn how to use the assistant</p>
    </div>
  </div>
);

export default Tutorial