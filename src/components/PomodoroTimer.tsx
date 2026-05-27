import { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Flame, CheckCircle, Sparkles, Coffee } from "lucide-react";

interface PomodoroTimerProps {
  onSessionComplete: (durationMinutes: number) => void;
  sessionsCompleted: number;
}

export default function PomodoroTimer({ onSessionComplete, sessionsCompleted }: PomodoroTimerProps) {
  // Session lengths in minutes
  const [studyLength, setStudyLength] = useState<number>(25);
  const [breakLength, setBreakLength] = useState<number>(5);

  const [isBreak, setIsBreak] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(25 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  // Sound effect fallback (using standard Web Audio API oscillators so it works natively without file dependencies)
  const playSound = (freq: number, duration: number) => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.warn("Audio playback not supported or user interaction restricted", e);
    }
  };

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Standard total seconds based on current mode
  const totalSeconds = (isBreak ? breakLength : studyLength) * 60;

  // Track changes in settings when not running
  useEffect(() => {
    if (!isRunning) {
      setTimeLeft((isBreak ? breakLength : studyLength) * 60);
    }
  }, [studyLength, breakLength, isBreak]);

  // Main countdown logic
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            // Timer finished!
            setIsRunning(false);
            if (timerRef.current) clearInterval(timerRef.current);
            
            // Trigger sound: Success chime
            playSound(660, 0.25);
            setTimeout(() => playSound(880, 0.4), 180);

            if (!isBreak) {
              onSessionComplete(studyLength);
              // Auto switch to break
              setIsBreak(true);
            } else {
              // Auto switch to study
              setIsBreak(false);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, isBreak, studyLength, breakLength]);

  const toggleTimer = () => {
    // Play subtle interface click audio
    playSound(440, 0.05);
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    playSound(330, 0.08);
    setIsRunning(false);
    setIsBreak(false);
    setTimeLeft(studyLength * 60);
  };

  const skipSession = () => {
    playSound(520, 0.1);
    setIsBreak(!isBreak);
  };

  // Helper formatting mm:ss
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // SVG Progress calculation
  const percentage = totalSeconds > 0 ? (timeLeft / totalSeconds) * 100 : 100;
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-white rounded-[32px] border border-brand-border p-8 shadow-sm transition-all duration-300">
      {/* Title Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-brand-muted-light font-mono font-bold">Focus Engine</span>
          <h2 className="text-xl font-serif text-brand-charcoal flex items-center gap-2 mt-0.5">
            {isBreak ? (
              <>
                <Coffee className="w-5 h-5 text-brand-sage animate-pulse" />
                Time to Recharge
              </>
            ) : (
              <>
                <Flame className="w-5 h-5 text-amber-700 animate-pulse" />
                Deep Work Session
              </>
            )}
          </h2>
        </div>
        <div className="flex items-center gap-1.5 bg-brand-stone/40 border border-brand-border px-3 py-1.5 rounded-full text-brand-sage text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-brand-sage" />
          <span>{sessionsCompleted} Done</span>
        </div>
      </div>

      {/* Main Timer Display and SVG Ring */}
      <div className="relative flex flex-col items-center justify-center my-6">
        <svg className="w-56 h-56 transform -rotate-90" id="pomodoro_svg">
          {/* Inner ambient ring */}
          <circle
            cx="112"
            cy="112"
            r={radius}
            className="stroke-brand-sand fill-transparent"
            strokeWidth="8"
          />
          {/* Active progress colored ring */}
          <circle
            cx="112"
            cy="112"
            r={radius}
            className={`fill-transparent transition-all duration-100 [stroke-linecap:round] ${
              isBreak ? "stroke-brand-muted-light" : "stroke-brand-sage"
            }`}
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>

        {/* Time Text Overlays */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-serif font-semibold tracking-tight text-brand-charcoal" id="timer_clock_display">
            {formatTime(timeLeft)}
          </span>
          <span className="text-[10px] font-mono font-bold text-brand-muted-light mt-1.5 uppercase tracking-widest">
            {isBreak ? "Break Mode" : "Focus Mode"}
          </span>
        </div>
      </div>

      {/* Quick Play/Pause/Reset Controls */}
      <div className="flex items-center justify-center gap-4 mb-8">
        <button
          onClick={resetTimer}
          className="p-3 text-brand-muted hover:text-brand-charcoal hover:bg-brand-cream border border-brand-border rounded-xl transition duration-250 cursor-pointer"
          title="Reset session"
          id="btn_reset_timer"
        >
          <RotateCcw className="w-5 h-5" />
        </button>

        <button
          onClick={toggleTimer}
          className={`px-8 py-3.5 rounded-xl text-white font-semibold flex items-center gap-2 shadow-sm cursor-pointer transition-all active:scale-95 duration-200 ${
            isBreak
              ? "bg-brand-muted hover:bg-brand-muted-light hover:shadow-brand-sand"
              : "bg-brand-sage hover:bg-brand-sage-dark hover:shadow-brand-stone"
          }`}
          id="btn_toggle_timer"
        >
          {isRunning ? (
            <>
              <Pause className="w-5 h-5 fill-current" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="w-5 h-5 fill-current" />
              <span>Start</span>
            </>
          )}
        </button>

        <button
          onClick={skipSession}
          className="px-4 py-3 text-xs font-semibold text-brand-muted hover:text-brand-charcoal hover:bg-brand-cream border border-brand-border rounded-xl transition duration-250 cursor-pointer"
          id="btn_skip_timer"
        >
          Skip
        </button>
      </div>

      {/* Customizable Adjusters */}
      <div className="border-t border-brand-border pt-6 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-brand-muted flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-brand-sage"></span>
            Focus Length: {studyLength}m
          </span>
          <input
            type="range"
            min="5"
            max="60"
            step="5"
            disabled={isRunning}
            value={studyLength}
            onChange={(e) => setStudyLength(Number(e.target.value))}
            className="w-1/2 h-1 bg-brand-sand rounded-lg appearance-none cursor-pointer accent-brand-sage"
            id="slider_focus_length"
          />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-brand-muted flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-brand-muted"></span>
            Break Length: {breakLength}m
          </span>
          <input
            type="range"
            min="1"
            max="30"
            step="1"
            disabled={isRunning}
            value={breakLength}
            onChange={(e) => setBreakLength(Number(e.target.value))}
            className="w-1/2 h-1 bg-brand-sand rounded-lg appearance-none cursor-pointer accent-brand-muted"
            id="slider_break_length"
          />
        </div>
      </div>
    </div>
  );
}
