
import React, { useState, useEffect } from 'react';
import type { Challenge } from '../types';

interface RingingModalProps {
  challenge: Challenge | null;
  onSubmit: (answer: string) => Promise<boolean>;
  isLoading: boolean;
}

const RingingModal: React.FC<RingingModalProps> = ({ challenge, onSubmit, isLoading }) => {
  const [answer, setAnswer] = useState('');
  const [isWrong, setIsWrong] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const isCorrect = await onSubmit(answer);
    if (!isCorrect) {
      setIsWrong(true);
      setTimeout(() => setIsWrong(false), 820); // Corresponds to Tailwind shake animation duration
    }
  };
  
  // Custom shake animation
  const shakeAnimation = `
    @keyframes shake {
      10%, 90% { transform: translate3d(-1px, 0, 0); }
      20%, 80% { transform: translate3d(2px, 0, 0); }
      30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
      40%, 60% { transform: translate3d(4px, 0, 0); }
    }
    .animate-shake {
      animation: shake 0.82s cubic-bezier(.36,.07,.19,.97) both;
    }
  `;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4">
       <style>{shakeAnimation}</style>
      <div className={`bg-gray-800 border border-cyan-500/50 rounded-2xl p-8 shadow-2xl shadow-cyan-500/20 w-full max-w-md text-center transform transition-all ${isWrong ? 'animate-shake' : ''}`}>
        <h2 className="text-3xl font-bold text-cyan-300 animate-pulse mb-4">Time to Wake Up!</h2>
        
        {isLoading || !challenge ? (
          <div>
            <div className="w-12 h-12 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto my-6"></div>
            <p className="text-gray-300">Generating your wake-up challenge...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <p className="text-lg text-gray-200 mb-6">{challenge.question}</p>
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Your answer..."
              autoFocus
              className="w-full bg-gray-700 text-white p-3 rounded-lg border-2 border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition"
            />
            {isWrong && <p className="text-red-400 mt-2">Try again!</p>}
            <button
              type="submit"
              className="mt-6 w-full bg-cyan-500 hover:bg-cyan-600 text-gray-900 font-bold py-3 px-4 rounded-lg transition-colors duration-200 disabled:opacity-50"
              disabled={!answer}
            >
              Dismiss Alarm
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default RingingModal;
