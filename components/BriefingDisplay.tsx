
import React from 'react';
import type { Briefing } from '../types';
import SunIcon from './icons/SunIcon';

interface BriefingDisplayProps {
  briefing: Briefing | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingSkeleton: React.FC = () => (
  <div className="space-y-4 animate-pulse">
    <div className="h-4 bg-gray-600 rounded w-3/4"></div>
    <div className="h-4 bg-gray-600 rounded w-full"></div>
    <div className="h-4 bg-gray-600 rounded w-5/6"></div>
  </div>
);

const BriefingDisplay: React.FC<BriefingDisplayProps> = ({ briefing, isLoading, error }) => {
  return (
    <div className="mt-6 p-4 bg-gray-900/50 rounded-lg border border-gray-700">
      <h3 className="text-xl font-semibold text-cyan-300 mb-4 flex items-center gap-2">
        <SunIcon className="w-6 h-6" />
        Your Morning Briefing
      </h3>
      {isLoading ? (
        <LoadingSkeleton />
      ) : error ? (
        <p className="text-red-400">{error}</p>
      ) : briefing ? (
        <div className="space-y-3 text-gray-300">
          <p><strong>Weather:</strong> {briefing.weather}</p>
          <p><strong>Top News:</strong> {briefing.news}</p>
          <p><strong>Quote:</strong> <em>"{briefing.quote}"</em></p>
        </div>
      ) : null}
    </div>
  );
};

export default BriefingDisplay;
