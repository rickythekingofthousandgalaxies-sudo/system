
import React, { useState, useEffect, useRef } from 'react';
import { useSystem } from '../store';

const FocusPage: React.FC<{ system: ReturnType<typeof useSystem> }> = ({ system }) => {
  const { addMessage } = system;
  const [seconds, setSeconds] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = (mins: number) => {
    setSeconds(mins * 60);
    setIsActive(true);
    addMessage(`FOCUS PROTOCOL: ${mins}M INITIATED.`);
  };

  useEffect(() => {
    if (isActive && seconds > 0) {
      timerRef.current = setInterval(() => {
        setSeconds(s => s - 1);
      }, 1000);
    } else if (seconds === 0) {
      setIsActive(false);
      addMessage("FOCUS SESSION COMPLETED.");
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, seconds, addMessage]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-full flex flex-col items-center pt-10 animate-in zoom-in duration-500">
      <h1 className="text-[10px] font-system font-black text-purple-600 dark:text-purple-400 tracking-[0.5em] mb-12 uppercase">Deep Focus Protocol</h1>
      
      <div className="relative mb-20">
        <div className={`text-8xl font-system font-black tracking-tighter ${isActive ? 'text-slate-900 dark:text-white' : 'text-slate-200 dark:text-slate-900'} transition-colors duration-1000 italic`}>
          {formatTime(seconds)}
        </div>
        <div className="absolute -top-6 -left-6 w-12 h-12 border-t-4 border-l-4 border-purple-600 dark:border-purple-500 rounded-tl-2xl"></div>
        <div className="absolute -bottom-6 -right-6 w-12 h-12 border-b-4 border-r-4 border-purple-600 dark:border-purple-500 rounded-br-2xl"></div>
      </div>

      {!isActive ? (
        <div className="grid grid-cols-1 gap-4 w-full px-6">
          {[25, 50, 90].map(m => (
            <button 
              key={m}
              onClick={() => startTimer(m)}
              className="glass-card py-5 rounded-2xl text-xs font-system font-black text-slate-900 dark:text-white hover:bg-slate-900 dark:hover:bg-purple-600 hover:text-white transition-all active:scale-95 tracking-[0.3em] uppercase"
            >
              {m} MINUTES
            </button>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <p className="text-purple-600 dark:text-purple-400 font-system text-[10px] font-black tracking-widest animate-pulse mb-10 uppercase">Total Concentration Required.</p>
          <button 
            onClick={() => setIsActive(false)}
            className="text-slate-400 dark:text-slate-600 text-[9px] font-system font-black hover:text-red-500 transition-all uppercase tracking-[0.2em] underline underline-offset-4"
          >
            Abort Protocol
          </button>
        </div>
      )}
    </div>
  );
};

export default FocusPage;
