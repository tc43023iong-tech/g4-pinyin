import React from 'react';

interface PinyinCardProps {
  initial: string;
  onClick: () => void;
  disabled?: boolean;
  status?: 'default' | 'correct' | 'incorrect';
}

const PinyinCard: React.FC<PinyinCardProps> = ({ initial, onClick, disabled, status = 'default' }) => {
  
  // Base: White card, rounded, shadow
  let cardColor = "bg-white border-slate-200 text-slate-700 hover:border-pop-blue hover:text-pop-blue";
  let transform = "hover:-translate-y-1"; // Reduced hover movement
  
  if (status === 'correct') {
    cardColor = "bg-candy-mint border-green-400 text-green-700";
    transform = "scale-105";
  } else if (status === 'incorrect') {
    cardColor = "bg-candy-pink border-red-400 text-white";
    transform = "shake"; 
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full h-24 sm:h-28 rounded-3xl text-4xl sm:text-5xl font-zcool shadow-[0_6px_0_0_rgba(0,0,0,0.1)]
        border-b-4 border-x-2 border-t-2 transition-all duration-200 flex items-center justify-center
        ${cardColor}
        ${transform}
        active:shadow-none active:translate-y-2 active:border-b-0
        ${disabled ? 'cursor-default active:translate-y-0 active:shadow-[0_6px_0_0_rgba(0,0,0,0.1)]' : 'cursor-pointer'}
      `}
    >
      {initial}
    </button>
  );
};

export default PinyinCard;