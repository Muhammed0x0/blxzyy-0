
import React from 'react';

interface ClockProps {
  time: Date;
}

const Clock: React.FC<ClockProps> = ({ time }) => {
  const formatTime = (date: Date) => {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return { hours, minutes, seconds };
  };

  const { hours, minutes, seconds } = formatTime(time);

  return (
    <div className="text-center my-8">
      <div className="font-orbitron text-6xl md:text-7xl font-bold tracking-widest text-cyan-300" style={{ textShadow: '0 0 10px #22d3ee, 0 0 20px #22d3ee' }}>
        <span>{hours}</span>
        <span className="animate-pulse">:</span>
        <span>{minutes}</span>
        <span className="animate-pulse">:</span>
        <span>{seconds}</span>
      </div>
      <div className="text-gray-400 mt-2 tracking-wider">
        {time.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
      </div>
    </div>
  );
};

export default Clock;
