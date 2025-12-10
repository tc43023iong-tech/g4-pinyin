import React, { useState } from 'react';
import { GameMode, DifficultyGroup, QuizQuestion, TongueTwister, GameState } from './types';
import { generateQuizQuestions, generateTongueTwister } from './services/geminiService';
import Button from './components/Button';
import PinyinCard from './components/PinyinCard';

// Cute SVG Icons
const HomeIcon = () => (
  <span className="text-2xl">🏠</span>
);

const StarIcon = () => (
  <span className="text-2xl drop-shadow-md">⭐</span>
);

export default function App() {
  const [mode, setMode] = useState<GameMode>(GameMode.MENU);
  const [selectedGroup, setSelectedGroup] = useState<DifficultyGroup | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentTwister, setCurrentTwister] = useState<TongueTwister | null>(null);
  
  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    totalQuestions: 0,
    currentQuestionIndex: 0,
    streak: 0
  });
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  // --- Game Flow Handlers ---

  const startGame = async (group: DifficultyGroup, isTwister: boolean = false) => {
    setSelectedGroup(group);
    
    setGameState({ score: 0, totalQuestions: 0, currentQuestionIndex: 0, streak: 0 });
    setSelectedOption(null);
    setFeedback(null);

    if (isTwister) {
      const twister = await generateTongueTwister(group);
      setCurrentTwister(twister);
      setMode(GameMode.TONGUE_TWISTER);
    } else {
      const qs = await generateQuizQuestions(group);
      setQuestions(qs);
      setGameState(prev => ({ ...prev, totalQuestions: qs.length }));
      setMode(GameMode.QUIZ);
    }
  };

  const handleOptionClick = (option: string) => {
    if (feedback !== null) return; 

    const currentQ = questions[gameState.currentQuestionIndex];
    const isCorrect = option === currentQ.correctInitial;

    setSelectedOption(option);
    setFeedback(isCorrect ? 'correct' : 'incorrect');

    if (isCorrect) {
      setGameState(prev => ({
        ...prev,
        score: prev.score + 10,
        streak: prev.streak + 1
      }));
    } else {
      setGameState(prev => ({
        ...prev,
        streak: 0
      }));
    }

    // Next question delay
    setTimeout(() => {
      if (gameState.currentQuestionIndex < questions.length - 1) {
        setGameState(prev => ({
          ...prev,
          currentQuestionIndex: prev.currentQuestionIndex + 1
        }));
        setSelectedOption(null);
        setFeedback(null);
      } else {
        setMode(GameMode.GAME_OVER);
      }
    }, 800);
  };

  const goHome = () => {
    setMode(GameMode.MENU);
    setQuestions([]);
    setCurrentTwister(null);
  };

  // --- Renders ---

  const renderMainMenu = () => (
    <div className="flex flex-col items-center min-h-screen p-4 max-w-md mx-auto">
      {/* Hero Section */}
      <div className="text-center mt-6 mb-6 relative animate-float">
        <div className="absolute -top-6 -left-6 text-4xl opacity-50">☁️</div>
        <div className="absolute top-0 -right-8 text-4xl opacity-50 delay-700">🎈</div>
        <h1 className="text-5xl md:text-6xl font-zcool text-pop-blue drop-shadow-lg stroke-white text-stroke-3">
          拼音<br/>大冒險
        </h1>
      </div>

      {/* Menu Cards */}
      <div className="w-full space-y-4">
        {/* Basic Level Card */}
        <div className="bg-white p-5 rounded-[1.5rem] shadow-[0_8px_0_0_#E2E8F0] border-4 border-slate-100 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity text-5xl">🚂</div>
          <h2 className="text-xl font-zcool text-pop-text mb-3 flex items-center gap-2">
            <span className="bg-candy-mint text-green-700 px-2 py-0.5 rounded-lg text-sm">LEVEL 1</span>
            基礎練習
          </h2>
          <div className="grid gap-2">
            <Button size="sm" fullWidth variant="primary" onClick={() => startGame(DifficultyGroup.BPMF)}>
              🎈 b p m f
            </Button>
            <Button size="sm" fullWidth variant="secondary" onClick={() => startGame(DifficultyGroup.DTNL)}>
              🚂 d t n l
            </Button>
            <Button size="sm" fullWidth variant="success" onClick={() => startGame(DifficultyGroup.GKH)}>
              🐸 g k h
            </Button>
          </div>
        </div>

        {/* Challenge Level Card */}
        <div className="bg-white p-5 rounded-[1.5rem] shadow-[0_8px_0_0_#E2E8F0] border-4 border-slate-100 relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity text-5xl">🏆</div>
           <h2 className="text-xl font-zcool text-pop-text mb-3 flex items-center gap-2">
            <span className="bg-candy-pink text-red-700 px-2 py-0.5 rounded-lg text-sm">LEVEL 2</span>
            大挑戰
          </h2>
          <div className="grid gap-2">
            <Button size="sm" fullWidth variant="warning" onClick={() => startGame(DifficultyGroup.NL_CHALLENGE)}>
              🐮 鼻音挑戰 (n/l)
            </Button>
            <Button size="sm" fullWidth variant="danger" onClick={() => startGame(DifficultyGroup.HF_CHALLENGE)}>
              🌬️ 大風吹 (h/f)
            </Button>
            <Button size="sm" fullWidth variant="danger" onClick={() => startGame(DifficultyGroup.HK_CHALLENGE)}>
              🐯 老虎卡片 (h/k)
            </Button>
          </div>
        </div>

        {/* Bonus Level Card */}
        <div className="bg-candy-yellow/50 p-4 rounded-[1.5rem] border-4 border-candy-yellow border-dashed text-center">
           <h3 className="text-lg font-zcool text-orange-400 mb-2">休息一下</h3>
           <Button size="sm" fullWidth variant="primary" onClick={() => startGame(DifficultyGroup.NL_CHALLENGE, true)}>
             🎤 繞口令挑戰
           </Button>
        </div>
      </div>
    </div>
  );

  const renderQuiz = () => {
    if (!questions.length) return null;
    
    const currentQ = questions[gameState.currentQuestionIndex];
    // Simple segmented progress bar
    const totalSegments = gameState.totalQuestions;
    const currentSegment = gameState.currentQuestionIndex;

    return (
      <div className="min-h-screen flex flex-col p-4 max-w-md mx-auto">
        {/* Top Bar */}
        <div className="flex justify-between items-center mb-4">
          <button onClick={goHome} className="bg-white p-2 rounded-xl shadow-sm hover:scale-105 transition-transform text-slate-400 hover:text-pop-blue border-b-4 border-slate-200 active:border-b-0 active:translate-y-1">
            <HomeIcon />
          </button>
          <div className="bg-white px-4 py-1 rounded-full shadow-sm border-2 border-yellow-100 flex items-center gap-2">
            <StarIcon />
            <span className="text-2xl font-zcool text-yellow-500">{gameState.score}</span>
          </div>
        </div>

        {/* Cute Progress Bar (Caterpillar) */}
        <div className="flex gap-1 mb-6 justify-center">
          {Array.from({ length: totalSegments }).map((_, idx) => (
             <div 
               key={idx}
               className={`h-3 rounded-full transition-all duration-300 ${
                 idx <= currentSegment ? 'w-6 bg-candy-mint border-2 border-green-200' : 'w-3 bg-white border-2 border-slate-100'
               }`}
             />
          ))}
        </div>

        {/* Main Game Area */}
        <div className="flex-1 flex flex-col animate-pop-in">
          
          {/* Question Card */}
          <div className="bg-white p-6 rounded-[2rem] shadow-[0_8px_0_0_#E2E8F0] border-4 border-slate-50 mb-6 text-center relative overflow-visible">
            {/* Mascot hanging over */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-5xl animate-bounce-sm">
              🐼
            </div>
            
            <div className="mt-4 mb-1 text-slate-400 font-zcool text-lg">猜猜看，聲母是什麼？</div>
            
            {/* The Word */}
            <div className="text-6xl md:text-7xl font-zcool text-slate-800 mb-4 drop-shadow-sm">
              {currentQ.wordCharacter}
            </div>
            
            {/* Hint Box */}
            <div className="inline-block bg-blue-50 border-2 border-blue-100 px-6 py-2 rounded-xl">
              <div className="text-2xl font-bold text-pop-blue font-mono tracking-widest">
                 <span className="text-candy-pink">?</span>
                 {currentQ.pinyinFull.split(' ').slice(0,1)[0].substring(1)} {currentQ.pinyinFull.split(' ').slice(1).join(' ')}
              </div>
              <div className="text-slate-400 mt-1 font-bold text-sm">{currentQ.englishMeaning}</div>
            </div>
          </div>

          {/* Answer Grid - Compact */}
          <div className="grid grid-cols-2 gap-3">
            {currentQ.options.map((opt, idx) => {
               let status: 'default' | 'correct' | 'incorrect' = 'default';
               if (selectedOption === opt) {
                 status = feedback === 'correct' ? 'correct' : 'incorrect';
               } else if (feedback !== null && opt === currentQ.correctInitial) {
                 status = 'correct'; 
               }

               return (
                <PinyinCard 
                  key={`${currentQ.id}-${idx}`}
                  initial={opt}
                  onClick={() => handleOptionClick(opt)}
                  disabled={feedback !== null}
                  status={status}
                />
               );
            })}
          </div>
          
          {/* Feedback Overlay */}
          {feedback === 'correct' && (
             <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
                <div className="bg-white/90 backdrop-blur p-6 rounded-[2rem] text-center animate-pop-in border-8 border-green-200 shadow-xl">
                  <div className="text-7xl mb-2">🎉</div>
                  <div className="text-4xl font-zcool text-green-500">答對了！</div>
                </div>
             </div>
          )}
          {feedback === 'incorrect' && (
             <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
               <div className="bg-white/90 backdrop-blur p-6 rounded-[2rem] text-center animate-pop-in border-8 border-red-200 shadow-xl">
                  <div className="text-7xl mb-2">🐷</div>
                  <div className="text-4xl font-zcool text-red-400">再加油！</div>
               </div>
             </div>
          )}
        </div>
      </div>
    );
  };

  const renderTongueTwister = () => {
    if (!currentTwister) return null;

    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-[2rem] shadow-[0_12px_0_0_#FDE68A] border-4 border-yellow-100 relative animate-pop-in p-6">
          <button onClick={goHome} className="absolute top-4 left-4 text-slate-300 hover:text-yellow-500 transition-colors text-2xl">
             <HomeIcon />
          </button>

          <div className="text-center mt-6">
            <div className="inline-block bg-yellow-100 text-yellow-600 px-3 py-1 rounded-full font-bold mb-4 text-sm">
              練習: {currentTwister.focus}
            </div>
          </div>

          <h2 className="text-3xl font-zcool text-center text-slate-700 mb-6 leading-relaxed">
            繞口令<br/>大挑戰
          </h2>

          <div className="bg-slate-50 rounded-2xl p-6 mb-6 border-2 border-slate-100">
             <div className="text-2xl md:text-3xl font-bold text-slate-800 leading-loose text-center font-zcool">
               {currentTwister.content}
             </div>
             <div className="mt-4 text-lg text-center text-slate-400 font-mono">
               {currentTwister.pinyin}
             </div>
          </div>

          <div className="flex justify-center">
             <Button size="md" variant="success" onClick={() => startGame(selectedGroup!, true)}>
                換下一題 🎲
             </Button>
          </div>
        </div>
      </div>
    );
  };

  const renderGameOver = () => (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-[2rem] shadow-[0_15px_0_0_#C7CEEA] border-4 border-indigo-50 text-center max-w-sm w-full animate-pop-in relative">
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-8xl drop-shadow-xl animate-float">
          🏆
        </div>
        
        <div className="mt-10 space-y-2">
          <h2 className="text-4xl font-zcool text-pop-blue">太棒了！</h2>
          <p className="text-slate-400 font-bold text-lg">關卡完成</p>
        </div>

        <div className="bg-indigo-50 rounded-2xl p-6 my-6 border-2 border-indigo-100">
          <div className="text-indigo-300 font-bold mb-2">最終得分</div>
          <div className="text-6xl font-zcool text-indigo-500">{gameState.score}</div>
        </div>

        <div className="space-y-3">
          <Button fullWidth variant="primary" onClick={() => startGame(selectedGroup!)}>
            再玩一次 🎮
          </Button>
          <Button fullWidth variant="secondary" onClick={goHome}>
            回到主選單 🏠
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen font-sans selection:bg-candy-pink selection:text-white pb-6">
      {mode === GameMode.MENU && renderMainMenu()}
      {mode === GameMode.QUIZ && renderQuiz()}
      {mode === GameMode.TONGUE_TWISTER && renderTongueTwister()}
      {mode === GameMode.GAME_OVER && renderGameOver()}
    </div>
  );
}