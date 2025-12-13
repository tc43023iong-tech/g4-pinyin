export enum GameMode {
  MENU = 'MENU',
  QUIZ = 'QUIZ',
  TONGUE_TWISTER = 'TONGUE_TWISTER',
  GAME_OVER = 'GAME_OVER'
}

export enum DifficultyGroup {
  BPMF = 'b p m f',
  DTNL = 'd t n l',
  GKH = 'g k h',
  NL_CHALLENGE = 'n l',
  HF_CHALLENGE = 'h f',
  HK_CHALLENGE = 'h k',
  RANDOM = 'random'
}

export interface QuizQuestion {
  id: string;
  wordCharacter: string; // The Chinese character (e.g., 爸爸)
  pinyinFull: string;    // Full Pinyin (e.g., bà ba)
  correctInitial: string; // The correct answer (e.g., b)
  options: string[];     // Array of initials options (e.g., ['b', 'p', 'm'])
  englishMeaning: string; // Used for extra context/meaning in Chinese
}

export interface TongueTwister {
  title: string;
  content: string;
  pinyin: string;
  focus: string; // e.g., "n vs l"
}

export interface GameState {
  score: number;
  totalQuestions: number;
  currentQuestionIndex: number;
  streak: number;
}