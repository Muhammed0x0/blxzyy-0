
import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Challenge, Briefing, AlarmState } from './types';
import { generateDismissalChallenge, generateMorningBriefing } from './services/geminiService';
import Clock from './components/Clock';
import AlarmSetter from './components/AlarmSetter';
import RingingModal from './components/RingingModal';
import BriefingDisplay from './components/BriefingDisplay';

const App: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [alarmTime, setAlarmTime] = useState<string | null>(null);
  const [alarmState, setAlarmState] = useState<AlarmState>('idle');
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [briefing, setBriefing] = useState<Briefing | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const timerId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timerId);
  }, []);

  const triggerAlarm = useCallback(async () => {
    setAlarmState('ringing');
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    }
    setIsLoading(true);
    setError(null);
    try {
      const newChallenge = await generateDismissalChallenge();
      setChallenge(newChallenge);
    } catch (err) {
      setError('Failed to generate challenge. Dismissing automatically.');
      setChallenge({ question: "Error: Could not load challenge.", answer: "ok" });
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  useEffect(() => {
    if (alarmState === 'set' && alarmTime) {
      const now = new Date();
      const currentFormattedTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      if (currentFormattedTime === alarmTime) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        triggerAlarm();
      }
    }
  }, [currentTime, alarmState, alarmTime, triggerAlarm]);


  const handleSetAlarm = (time: string) => {
    setAlarmTime(time);
    setAlarmState('set');
    setBriefing(null);
  };

  const handleClearAlarm = () => {
    setAlarmTime(null);
    setAlarmState('idle');
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const handleDismissAlarm = async (answer: string): Promise<boolean> => {
    if (challenge && answer.trim().toLowerCase() === challenge.answer.trim().toLowerCase()) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      setAlarmState('dismissed');
      setIsLoading(true);
      setError(null);
      try {
        const newBriefing = await generateMorningBriefing();
        setBriefing(newBriefing);
      } catch (err) {
        setError('Failed to generate morning briefing.');
      } finally {
        setIsLoading(false);
      }
      return true;
    }
    return false;
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center p-4 selection:bg-cyan-400 selection:text-gray-900">
      <div className="w-full max-w-md mx-auto bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl shadow-cyan-500/10 p-6 border border-gray-700">
        <header className="text-center mb-6">
          <h1 className="text-2xl font-bold text-cyan-300 tracking-wider">AI Alarm Clock</h1>
          <p className="text-gray-400">Your smart wake-up assistant</p>
        </header>

        <main>
          <Clock time={currentTime} />
          <AlarmSetter
            onSetAlarm={handleSetAlarm}
            onClearAlarm={handleClearAlarm}
            isAlarmSet={alarmState === 'set' || alarmState === 'ringing'}
            alarmTime={alarmTime}
          />
          {alarmState === 'dismissed' && (
            <BriefingDisplay briefing={briefing} isLoading={isLoading} error={error} />
          )}
        </main>
      </div>

      {alarmState === 'ringing' && (
        <RingingModal
          challenge={challenge}
          onSubmit={handleDismissAlarm}
          isLoading={isLoading}
        />
      )}
      
      <audio ref={audioRef} src="https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg" loop />

      <footer className="absolute bottom-4 text-gray-500 text-sm">
        Built with React, Tailwind CSS, and Gemini API
      </footer>
    </div>
  );
};

export default App;
