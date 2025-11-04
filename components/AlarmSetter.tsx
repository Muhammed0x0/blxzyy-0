
import React, { useState } from 'react';
import BellIcon from './icons/BellIcon';

interface AlarmSetterProps {
  onSetAlarm: (time: string) => void;
  onClearAlarm: () => void;
  isAlarmSet: boolean;
  alarmTime: string | null;
}

const AlarmSetter: React.FC<AlarmSetterProps> = ({ onSetAlarm, onClearAlarm, isAlarmSet, alarmTime }) => {
  const now = new Date();
  const [hour, setHour] = useState(String(now.getHours()).padStart(2, '0'));
  const [minute, setMinute] = useState(String(now.getMinutes()).padStart(2, '0'));

  const handleSetAlarm = (e: React.FormEvent) => {
    e.preventDefault();
    onSetAlarm(`${hour}:${minute}`);
  };

  return (
    <div className="mt-6 p-4 bg-gray-900/50 rounded-lg border border-gray-700">
      {isAlarmSet && alarmTime ? (
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 text-lg text-cyan-300">
            <BellIcon className="w-5 h-5 animate-pulse" />
            <span>Alarm set for {alarmTime}</span>
          </div>
          <button
            onClick={onClearAlarm}
            className="mt-4 w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200"
          >
            Clear Alarm
          </button>
        </div>
      ) : (
        <form onSubmit={handleSetAlarm}>
          <div className="flex items-center justify-center gap-2">
            <select
              value={hour}
              onChange={(e) => setHour(e.target.value)}
              className="bg-gray-700 text-white text-2xl p-2 rounded-md appearance-none text-center focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              {[...Array(24).keys()].map(h => (
                <option key={h} value={String(h).padStart(2, '0')}>
                  {String(h).padStart(2, '0')}
                </option>
              ))}
            </select>
            <span className="text-2xl font-bold">:</span>
            <select
              value={minute}
              onChange={(e) => setMinute(e.target.value)}
              className="bg-gray-700 text-white text-2xl p-2 rounded-md appearance-none text-center focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              {[...Array(60).keys()].map(m => (
                <option key={m} value={String(m).padStart(2, '0')}>
                  {String(m).padStart(2, '0')}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="mt-4 w-full bg-cyan-500 hover:bg-cyan-600 text-gray-900 font-bold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
          >
            <BellIcon className="w-5 h-5" />
            Set Alarm
          </button>
        </form>
      )}
    </div>
  );
};

export default AlarmSetter;
