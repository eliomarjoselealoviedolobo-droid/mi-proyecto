
import React, { useState, useEffect, useRef } from 'react';
import { 
  Book, Lightbulb, Lock, Star, 
  Gift, Volume2, VolumeX, ArrowRight, Play, Trophy, Sparkles, 
  CheckCircle, Home, Zap, Award, Map as MapIcon, HelpCircle, X,
  Gamepad2, Timer, Crown, Key, Shield, Sun, Moon, User, Music, Upload, Bird,
  Info, AlertCircle, Cloud, Mountain, Flame, Cross, Scroll, Mail, Settings, RefreshCw, Calendar, AlertTriangle,
  Wind, DollarSign, Lock as LockedIcon, Clock
} from 'lucide-react';
import { GAME_DATA, ACHIEVEMENTS, AVATARS, DAILY_VERSES } from './constants';
import { Achievement, Level, UserState, FlyingItemData, Avatar, DailyVerse } from './types';

/**
 * --- MOTOR DE AUDIO (PREMIUM SFX) ---
 */
const SoundEngine = {
  ctx: null as AudioContext | null,
  init: () => {
    if (!SoundEngine.ctx) {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      SoundEngine.ctx = new AudioContext();
    }
    if (SoundEngine.ctx.state === 'suspended') {
      SoundEngine.ctx.resume().catch(() => {});
    }
  },
  playTone: (freq: number, type: OscillatorType, duration: number, vol = 0.1) => {
    if (!SoundEngine.ctx) return;
    try {
      const osc = SoundEngine.ctx.createOscillator();
      const gain = SoundEngine.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, SoundEngine.ctx.currentTime);
      gain.gain.setValueAtTime(vol, SoundEngine.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, SoundEngine.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(SoundEngine.ctx.destination);
      osc.start();
      osc.stop(SoundEngine.ctx.currentTime + duration);
    } catch (e) {}
  },
  sounds: {
    click: () => SoundEngine.playTone(600, 'sine', 0.05, 0.05),
    type: () => SoundEngine.playTone(800, 'sine', 0.03, 0.02),
    success: () => {
      // Acorde Mayor (C Major) - Sonido Celestial
      SoundEngine.playTone(523.25, 'sine', 0.3, 0.1); // C5
      setTimeout(() => SoundEngine.playTone(659.25, 'sine', 0.3, 0.1), 100); // E5
      setTimeout(() => SoundEngine.playTone(783.99, 'sine', 0.5, 0.1), 200); // G5
      setTimeout(() => SoundEngine.playTone(1046.50, 'sine', 0.6, 0.05), 300); // C6
    },
    error: () => {
      SoundEngine.playTone(150, 'sawtooth', 0.2, 0.1);
      setTimeout(() => SoundEngine.playTone(100, 'sawtooth', 0.3, 0.1), 100);
    },
    chestPop: () => {
      SoundEngine.playTone(800, 'sine', 0.1, 0.1);
      setTimeout(() => SoundEngine.playTone(1200, 'sine', 0.3, 0.1), 100);
    },
    achievement: () => {
      SoundEngine.playTone(440, 'triangle', 0.1, 0.1);
      setTimeout(() => SoundEngine.playTone(554, 'triangle', 0.1, 0.1), 100);
      setTimeout(() => SoundEngine.playTone(659, 'triangle', 0.4, 0.1), 200);
    },
    coin: () => SoundEngine.playTone(2000 + Math.random()*500, 'sine', 0.08, 0.03),
    openChest: () => {
      SoundEngine.playTone(300, 'square', 0.2, 0.05);
      setTimeout(() => SoundEngine.playTone(500, 'sine', 0.4, 0.1), 150);
      setTimeout(() => SoundEngine.playTone(800, 'sine', 0.6, 0.1), 300);
    },
    cardFlip: () => SoundEngine.playTone(900, 'sine', 0.05, 0.05),
    match: () => {
      SoundEngine.playTone(880, 'sine', 0.1, 0.1);
      setTimeout(() => SoundEngine.playTone(1760, 'sine', 0.2, 0.1), 100);
    },
    buy: () => {
      SoundEngine.playTone(600, 'sine', 0.1, 0.1);
      setTimeout(() => SoundEngine.playTone(1200, 'sine', 0.3, 0.1), 150);
    },
    jump: () => SoundEngine.playTone(400, 'sine', 0.1, 0.1),
    crash: () => SoundEngine.playTone(100, 'sawtooth', 0.3, 0.2)
  }
};

/**
 * --- COMPONENTES UI PREMIUM ---
 */

const Toast: React.FC<{ message: string, type: 'info' | 'error' | 'success', onClose: () => void }> = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const styles = {
    info: 'bg-blue-600 shadow-blue-300/50',
    error: 'bg-rose-500 shadow-rose-300/50',
    success: 'bg-emerald-500 shadow-emerald-300/50'
  };

  const icons = {
    info: <Info size={18} />,
    error: <AlertCircle size={18} />,
    success: <CheckCircle size={18} />
  };

  return (
    <div className={`fixed top-4 left-4 right-4 z-[120] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-xl text-white font-bold text-sm tracking-wide animate-slide-up ${styles[type]} backdrop-blur-md bg-opacity-95`}>
      {icons[type]}
      <span className="flex-1 text-center">{message}</span>
    </div>
  );
};

// --- CONFETI SIMPLE ---
const Confetti: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {[...Array(30)].map((_, i) => (
        <div 
          key={i}
          className="absolute w-3 h-3 rounded-sm animate-fall"
          style={{
            left: `${Math.random() * 100}%`,
            top: `-5%`,
            backgroundColor: ['#fbbf24', '#3b82f6', '#f43f5e', '#10b981'][Math.floor(Math.random() * 4)],
            animationDuration: `${Math.random() * 2 + 2}s`,
            animationDelay: `${Math.random() * 2}s`,
            transform: `rotate(${Math.random() * 360}deg)`
          }}
        />
      ))}
      <style>{`
        @keyframes fall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        .animate-fall { animation: fall linear forwards; }
      `}</style>
    </div>
  );
};

// --- TUTORIAL INTERACTIVO CON JESÚS ---
const TutorialModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "¡Bienvenido, hijo mío!",
      text: "Soy tu guía en este camino de sabiduría. ¿Estás listo para aprender de la Palabra?",
      icon: <Book className="text-blue-500" size={32} />
    },
    {
      title: "Cómo Jugar",
      text: "Lee la pista bíblica y completa la palabra. Si aciertas, ganarás bendiciones.",
      icon: <Lightbulb className="text-yellow-500" size={32} />
    },
    {
      title: "Fe y Monedas",
      text: "La Fe (Paloma) te permite seguir jugando. Las Monedas de Oro te dan pistas.",
      icon: <Bird className="text-sky-500" size={32} />
    },
    {
      title: "La Tienda",
      text: "Usa tu Fe para obtener Avatares especiales que te darán ventajas únicas en el juego.",
      icon: <Crown className="text-purple-500" size={32} />
    }
  ];

  const handleNext = () => {
    SoundEngine.sounds.click();
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end justify-center sm:items-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl relative mb-4 sm:mb-0">
        <div className="h-32 bg-gradient-to-r from-blue-500 to-cyan-400 relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
            <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm shadow-lg">
               {steps[step].icon}
            </div>
        </div>
        <div className="p-6 pt-12 relative text-center">
           <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 w-24 h-24 rounded-full border-4 border-white shadow-xl bg-blue-50 overflow-hidden">
              <img src="https://i.ibb.co/4ZWXjdq1/jesus-2.png" alt="Jesus" className="w-full h-full object-cover" />
           </div>
           <h3 className="text-2xl font-black text-gray-800 mb-2 animate-slide-up">{steps[step].title}</h3>
           <div className="bg-blue-50 p-4 rounded-2xl rounded-tr-none border border-blue-100 mb-6 relative animate-slide-up">
              <p className="text-gray-600 font-medium leading-relaxed">"{steps[step].text}"</p>
              <div className="absolute -top-2 right-4 w-4 h-4 bg-blue-50 border-t border-l border-blue-100 transform rotate-45"></div>
           </div>
           <div className="flex gap-2">
             <div className="flex-1 flex justify-center gap-1.5 py-3">
               {steps.map((_, i) => (
                 <div key={i} className={`w-2 h-2 rounded-full transition-all ${i === step ? 'bg-blue-500 w-6' : 'bg-gray-200'}`} />
               ))}
             </div>
             <button onClick={handleNext} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold text-sm shadow-lg shadow-blue-200 active:scale-95 transition-transform flex items-center gap-2">
               {step === steps.length - 1 ? 'COMENZAR' : 'SIGUIENTE'} <ArrowRight size={16}/>
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

// --- MODAL DE RECOMPENSA DIARIA (MANÁ) ---
const DailyRewardModal: React.FC<{ verse: DailyVerse, onClose: () => void }> = ({ verse, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md flex items-center justify-center p-6 animate-zoom-in">
       <div className="bg-white w-full max-w-sm rounded-[2rem] overflow-hidden shadow-2xl relative">
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-yellow-300 to-yellow-100"></div>
          <div className="relative z-10 p-6 pt-10 text-center flex flex-col items-center">
             <div className="w-24 h-24 bg-white rounded-full shadow-xl flex items-center justify-center mb-4 animate-bounce-slow">
                <Gift size={48} className="text-yellow-500" />
             </div>
             <h2 className="text-2xl font-black text-gray-800 mb-1">Maná Diario</h2>
             <p className="text-xs font-bold text-yellow-600 uppercase tracking-widest mb-6">Bendición del Día</p>
             <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 mb-6 w-full">
                <p className="font-serif italic text-slate-600 text-lg mb-2">"{verse.text}"</p>
                <p className="text-right text-xs font-black text-slate-400 uppercase">— {verse.reference}</p>
             </div>
             <div className="flex gap-4 justify-center w-full mb-6">
                <div className="flex flex-col items-center">
                   <div className="bg-yellow-100 text-yellow-600 w-12 h-12 rounded-xl flex items-center justify-center mb-1 font-black shadow-sm">+50</div>
                   <span className="text-[10px] font-bold text-gray-400">Oro</span>
                </div>
                <div className="flex flex-col items-center">
                   <div className="bg-sky-100 text-sky-600 w-12 h-12 rounded-xl flex items-center justify-center mb-1 font-black shadow-sm">+3</div>
                   <span className="text-[10px] font-bold text-gray-400">Fe</span>
                </div>
             </div>
             <button onClick={onClose} className="w-full bg-yellow-400 text-yellow-900 py-4 rounded-xl font-black text-lg shadow-lg shadow-yellow-200 active:scale-95 transition-transform">
               RECIBIR BENDICIÓN
             </button>
          </div>
       </div>
    </div>
  );
};

const ChestModal: React.FC<{ onOpen: () => void }> = ({ onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    setIsOpening(true);
    SoundEngine.sounds.openChest();
    setTimeout(onOpen, 600);
  };

  return (
    <div className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-md flex items-center justify-center p-6 animate-fade-in">
      <div className="bg-white w-full max-w-sm rounded-[2.5rem] p-8 flex flex-col items-center text-center shadow-2xl relative overflow-hidden border-4 border-yellow-100">
        <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
             <div className={`w-[200%] h-[200%] bg-[conic-gradient(from_0deg,transparent_0_20deg,#fbbf24_20_40deg,transparent_40_60deg,#fbbf24_60_80deg,transparent_80_100deg,#fbbf24_100_120deg,transparent_120_140deg,#fbbf24_140_160deg,transparent_160_180deg,#fbbf24_180_200deg,transparent_200_220deg,#fbbf24_220_240deg,transparent_240_260deg,#fbbf24_260_280deg,transparent_280_300deg,#fbbf24_300_320deg,transparent_320_340deg,#fbbf24_340_360deg)] animate-[spin_10s_linear_infinite]`}></div>
        </div>
        <h2 className="text-3xl font-black text-gray-800 mb-2 relative z-10">Cofre de Oro</h2>
        <p className="text-gray-500 mb-8 text-sm relative z-10 font-medium">¡Dios premia tu constancia!</p>
        <button 
          onClick={handleOpen}
          disabled={isOpening}
          className={`relative z-10 transition-all duration-300 ${isOpening ? 'scale-110 opacity-0' : 'hover:scale-105 active:scale-95'}`}
        >
           <div className={`w-48 h-48 relative ${isOpening ? 'animate-shake' : 'animate-chest-shake'}`}>
             <Gift size={192} className="text-yellow-400 drop-shadow-2xl filter" strokeWidth={1.5} />
             <div className="absolute inset-0 bg-yellow-400 blur-3xl opacity-30 rounded-full"></div>
           </div>
           <div className="mt-8 bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-black py-4 px-10 rounded-full shadow-xl shadow-orange-200 text-xl animate-bounce tracking-wider border-2 border-white/20">
             ABRIR AHORA
           </div>
        </button>
      </div>
    </div>
  );
}

const FlyingItem: React.FC<{ data: FlyingItemData, onComplete: () => void }> = ({ data, onComplete }) => {
  const [style, setStyle] = useState<React.CSSProperties>({
    top: data.startPos.y,
    left: data.startPos.x,
    transform: 'scale(0) translate(0,0)',
    opacity: 0
  });

  useEffect(() => {
    const targetEl = document.getElementById(data.targetId);
    if (!targetEl) {
      onComplete();
      return;
    }

    const targetRect = targetEl.getBoundingClientRect();
    const randomX = (Math.random() - 0.5) * 200; 
    const randomY = (Math.random() - 0.5) * 200;

    requestAnimationFrame(() => {
      setStyle({
        top: data.startPos.y,
        left: data.startPos.x,
        transform: `translate(${randomX}px, ${randomY}px) scale(1.5)`,
        opacity: 1,
        transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
      });

      setTimeout(() => {
        const endX = targetRect.left + (targetRect.width / 2) - 16;
        const endY = targetRect.top + (targetRect.height / 2) - 16;

        setStyle({
          top: endY,
          left: endX,
          transform: 'scale(0.5) rotate(720deg)',
          opacity: 0.8,
          transition: 'all 0.7s cubic-bezier(0.6, -0.28, 0.735, 0.045)'
        });
      }, 550);

      setTimeout(onComplete, 1300);
    });
  }, []);

  return (
    <div 
      className={`fixed w-8 h-8 rounded-full flex items-center justify-center shadow-lg z-[100] font-bold border-2 pointer-events-none
        ${data.type === 'coin' ? 'bg-yellow-400 text-yellow-900 border-yellow-200 shadow-yellow-400/50' : 'bg-sky-400 text-white border-sky-300 shadow-sky-400/50'}
      `} 
      style={style}
    >
      {data.type === 'coin' ? '$' : <Bird size={20} fill="currentColor" />}
    </div>
  );
};

const BottomNav: React.FC<{ currentView: string, setView: (v: string) => void }> = ({ currentView, setView }) => (
  <div className="bg-white/90 backdrop-blur-md border-t border-gray-100 flex justify-around items-center py-3 pb-safe z-40 animate-slide-up shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.05)]">
    <button onClick={() => setView('HOME')} className={`flex flex-col items-center gap-1 transition-all duration-300 ${currentView === 'HOME' ? 'text-blue-600 -translate-y-1' : 'text-gray-400'}`}>
      <div className={`p-1.5 rounded-xl ${currentView === 'HOME' ? 'bg-blue-50' : 'bg-transparent'}`}>
        <Home size={24} strokeWidth={currentView === 'HOME' ? 2.5 : 2} />
      </div>
      <span className={`text-[10px] font-bold ${currentView === 'HOME' ? 'opacity-100' : 'opacity-70'}`}>Inicio</span>
    </button>
    <button onClick={() => setView('MAP')} className={`flex flex-col items-center gap-1 transition-all duration-300 ${currentView === 'MAP' ? 'text-blue-600 -translate-y-1' : 'text-gray-400'}`}>
      <div className={`p-1.5 rounded-xl ${currentView === 'MAP' ? 'bg-blue-50' : 'bg-transparent'}`}>
         <MapIcon size={24} strokeWidth={currentView === 'MAP' ? 2.5 : 2} />
      </div>
      <span className={`text-[10px] font-bold ${currentView === 'MAP' ? 'opacity-100' : 'opacity-70'}`}>Mapa</span>
    </button>
    <button onClick={() => setView('ACHIEVEMENTS')} className={`flex flex-col items-center gap-1 transition-all duration-300 ${currentView === 'ACHIEVEMENTS' ? 'text-blue-600 -translate-y-1' : 'text-gray-400'}`}>
      <div className={`p-1.5 rounded-xl ${currentView === 'ACHIEVEMENTS' ? 'bg-blue-50' : 'bg-transparent'}`}>
         <Trophy size={24} strokeWidth={currentView === 'ACHIEVEMENTS' ? 2.5 : 2} />
      </div>
      <span className={`text-[10px] font-bold ${currentView === 'ACHIEVEMENTS' ? 'opacity-100' : 'opacity-70'}`}>Logros</span>
    </button>
    <button onClick={() => setView('PROFILE')} className={`flex flex-col items-center gap-1 transition-all duration-300 ${currentView === 'PROFILE' ? 'text-blue-600 -translate-y-1' : 'text-gray-400'}`}>
      <div className={`p-1.5 rounded-xl ${currentView === 'PROFILE' ? 'bg-blue-50' : 'bg-transparent'}`}>
         <User size={24} strokeWidth={currentView === 'PROFILE' ? 2.5 : 2} />
      </div>
      <span className={`text-[10px] font-bold ${currentView === 'PROFILE' ? 'opacity-100' : 'opacity-70'}`}>Perfil</span>
    </button>
  </div>
);

const SettingsModal: React.FC<{ onClose: () => void, onOpenReset: () => void }> = ({ onClose, onOpenReset }) => {
  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
       <div className="bg-white w-full max-w-xs rounded-3xl p-6 shadow-2xl">
          <div className="flex justify-between items-center mb-6">
             <h3 className="font-black text-xl text-gray-800">Ajustes</h3>
             <button onClick={onClose}><X className="text-gray-400 hover:text-gray-600" /></button>
          </div>
          <div className="space-y-4">
             <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <p className="text-xs font-bold text-gray-400 uppercase mb-2">Zona de Peligro</p>
                <button 
                  onClick={onOpenReset}
                  className="w-full bg-white border-2 border-rose-100 text-rose-500 py-3 rounded-xl font-bold text-sm hover:bg-rose-50 flex items-center justify-center gap-2 transition-colors"
                >
                   <RefreshCw size={16}/> Reiniciar Progreso
                </button>
             </div>
             <div className="text-center text-xs text-gray-400 mt-4">
                Versión Premium v2.0
             </div>
          </div>
       </div>
    </div>
  );
};

const ResetWarningModal: React.FC<{ onConfirm: () => void, onCancel: () => void }> = ({ onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 z-[130] bg-black/80 backdrop-blur-md flex items-center justify-center p-6 animate-zoom-in">
      <div className="bg-white w-full max-w-xs rounded-3xl p-6 shadow-2xl text-center border-4 border-rose-100">
        <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4 text-rose-500 animate-bounce">
          <AlertTriangle size={32} />
        </div>
        <h3 className="text-xl font-black text-gray-800 mb-2">¿Estás seguro?</h3>
        <p className="text-sm text-gray-500 mb-6 font-medium leading-relaxed">
          Se borrarán todas tus <span className="text-yellow-600 font-bold">Monedas</span>, <span className="text-sky-500 font-bold">Avatares</span> y <span className="text-blue-600 font-bold">Logros</span>.<br/>
          <span className="text-rose-500 font-black block mt-2">Esta acción no se puede deshacer.</span>
        </p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 py-3 rounded-xl font-bold text-gray-500 bg-gray-100 hover:bg-gray-200 transition-colors">
            Cancelar
          </button>
          <button onClick={onConfirm} className="flex-1 py-3 rounded-xl font-bold text-white bg-rose-500 shadow-lg shadow-rose-200 hover:bg-rose-600 transition-colors active:scale-95">
            Sí, Borrar
          </button>
        </div>
      </div>
    </div>
  );
};

const SplashScreen: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2500);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-[100] bg-gradient-to-br from-blue-600 to-indigo-600 flex flex-col items-center justify-center text-white text-center p-4">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <div className="relative mb-8 animate-zoom-in">
         <div className="bg-white/10 backdrop-blur-md p-6 rounded-full shadow-2xl border border-white/20">
            <Book size={80} className="text-white drop-shadow-md" />
         </div>
         <Sparkles className="absolute -top-4 -right-4 text-yellow-300 animate-bounce-slow filter drop-shadow-lg" size={48} />
      </div>
      <h1 className="text-5xl font-black tracking-tighter animate-slide-up drop-shadow-lg" style={{animationDelay: '0.3s'}}>BIBLIA<span className="text-yellow-300">QUIZ</span></h1>
      <div className="w-16 h-1 bg-white/30 rounded-full mx-auto my-4 animate-scale-x"></div>
      <p className="text-blue-100 font-medium tracking-wide text-sm animate-slide-up opacity-90 max-w-xs mx-auto" style={{animationDelay: '0.5s'}}>Demuestra tu conocimiento y comparte la Fe</p>
    </div>
  );
};

interface MemoryCard {
  id: number;
  iconId: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export default function App() {
  const [user, setUser] = useState<UserState>({ 
    coins: 100, 
    lives: 1, 
    completedLevels: [], 
    chestProgress: 0, 
    unlockedAchievements: [], 
    tutorialSeen: false,
    ownedAvatars: ['default'],
    equippedAvatar: 'default',
    lastDailyClaim: '',
    lastPlayedMemory: '',
    lastPlayedFlappy: '',
    minigameStats: { memoryWins: 0, flappyHighScore: 0, totalFlappyCoins: 0 }
  });
  
  const [view, setView] = useState('SPLASH'); 
  const [currentLevel, setCurrentLevel] = useState<Level | null>(null);
  const [guess, setGuess] = useState<string[]>([]);
  const [status, setStatus] = useState<'playing' | 'won'>('playing'); 
  const [revealed, setRevealed] = useState<number[]>([]);
  
  const [shake, setShake] = useState(false);
  const [flyingItems, setFlyingItems] = useState<FlyingItemData[]>([]);
  const [chestModalOpen, setChestModalOpen] = useState(false);
  const [newAchievement, setNewAchievement] = useState<Achievement | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  // --- MUSICA PERSONALIZABLE ---
  const DEFAULT_MUSIC = "https://cdn.pixabay.com/audio/2022/05/05/audio_1339400990.mp3"; 
  const [musicSource, setMusicSource] = useState(DEFAULT_MUSIC);
  const [musicEnabled, setMusicEnabled] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  if (!audioRef.current) {
    audioRef.current = new Audio(DEFAULT_MUSIC);
  }
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [showTutorial, setShowTutorial] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false); // Estado para el modal de confirmación
  const [dailyReward, setDailyReward] = useState<DailyVerse | null>(null);
  const [toast, setToast] = useState<{message: string, type: 'info' | 'error' | 'success'} | null>(null);
  const [bump, setBump] = useState({ coins: false, lives: false });

  // Memory Game State
  const [memoryCards, setMemoryCards] = useState<MemoryCard[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [memoryTimer, setMemoryTimer] = useState(60);
  const [memoryStatus, setMemoryStatus] = useState<'idle' | 'playing' | 'won' | 'lost'>('idle');

  // Flappy Game State
  const [flappyBirdY, setFlappyBirdY] = useState(250);
  const [flappyVelocity, setFlappyVelocity] = useState(0);
  const [flappyObstacles, setFlappyObstacles] = useState<{x: number, gapTop: number}[]>([]);
  const [flappyCoins, setFlappyCoins] = useState<{id: number, x: number, y: number}[]>([]);
  const [flappyCollectedCoins, setFlappyCollectedCoins] = useState(0);
  const [flappyScore, setFlappyScore] = useState(0);
  const [flappyState, setFlappyState] = useState<'ready' | 'playing' | 'gameover'>('ready');
  const flappyRef = useRef<HTMLDivElement>(null);

  // Cooldown State
  const [minigameCooldowns, setMinigameCooldowns] = useState({ memory: '', flappy: '' });

  const coinCounterRef = useRef<HTMLDivElement>(null);
  const livesCounterRef = useRef<HTMLDivElement>(null);

  // --- COOLDOWN TIMER ---
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      
      const checkCooldown = (lastPlayed: string, minutes: number) => {
        if (!lastPlayed) return '';
        const diff = now - new Date(lastPlayed).getTime();
        const cooldownMs = minutes * 60 * 1000;
        if (diff < cooldownMs) {
          const remaining = cooldownMs - diff;
          const m = Math.floor(remaining / 60000);
          const s = Math.floor((remaining % 60000) / 1000);
          return `${m}:${s.toString().padStart(2, '0')}`;
        }
        return '';
      };

      setMinigameCooldowns({
        memory: checkCooldown(user.lastPlayedMemory, 10),
        flappy: checkCooldown(user.lastPlayedFlappy, 5)
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [user.lastPlayedMemory, user.lastPlayedFlappy]);

  // --- LOGICA DE MUSICA ---
  useEffect(() => {
    if (!audioRef.current) return;
    
    audioRef.current.src = musicSource;
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4;
    
    if (musicEnabled) {
      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log("Esperando interacción del usuario para reproducir audio.");
        });
      }
    } else {
      audioRef.current.pause();
    }
    return () => { audioRef.current?.pause(); };
  }, [musicEnabled, musicSource]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const fileUrl = URL.createObjectURL(file);
      setMusicSource(fileUrl);
      setMusicEnabled(true);
      showToast("Música personalizada cargada", "success");
    }
  };

  const initializeAudioContext = () => {
    SoundEngine.init();
    if (musicEnabled && audioRef.current?.paused) {
      audioRef.current.play().catch(e => console.error(e));
    }
  };

  // --- INICIALIZACIÓN Y CARGA ---
  useEffect(() => {
    const saved = localStorage.getItem('biblio_final_v14_fixed_premium');
    if (saved) {
      try { 
        const parsed = JSON.parse(saved);
        // Migration logic for old saves
        if (!parsed.ownedAvatars) parsed.ownedAvatars = ['default'];
        if (!parsed.equippedAvatar) parsed.equippedAvatar = 'default';
        if (!parsed.lastDailyClaim) parsed.lastDailyClaim = '';
        if (!parsed.lastPlayedMemory) parsed.lastPlayedMemory = '';
        if (!parsed.lastPlayedFlappy) parsed.lastPlayedFlappy = '';
        if (!parsed.minigameStats) parsed.minigameStats = { memoryWins: 0, flappyHighScore: 0, totalFlappyCoins: 0 };
        
        setUser(parsed);
        if (!parsed.tutorialSeen) setShowTutorial(true);
        else checkDailyReward(parsed);
      } catch (e) {
        checkDailyReward(user);
      }
    } else {
      setShowTutorial(true);
    }
  }, []);

  const checkDailyReward = (currentUser: UserState) => {
    const today = new Date().toDateString();
    if (currentUser.lastDailyClaim !== today) {
       // Seleccionar verso aleatorio
       const verse = DAILY_VERSES[Math.floor(Math.random() * DAILY_VERSES.length)];
       setTimeout(() => setDailyReward(verse), 1000);
    }
  };

  const claimDailyReward = () => {
    if (!dailyReward) return;
    playSfx('success');
    const today = new Date().toDateString();
    setUser(u => ({
      ...u,
      coins: u.coins + 50,
      lives: Math.min(100, u.lives + 3),
      lastDailyClaim: today
    }));
    setDailyReward(null);
    showToast("¡Bendición diaria recibida!", "success");
  };

  const resetProgress = () => {
    const freshUser: UserState = { 
      coins: 100, 
      lives: 1, 
      completedLevels: [], 
      chestProgress: 0, 
      unlockedAchievements: [], 
      tutorialSeen: false,
      ownedAvatars: ['default'],
      equippedAvatar: 'default',
      lastDailyClaim: '',
      lastPlayedMemory: '',
      lastPlayedFlappy: '',
      minigameStats: { memoryWins: 0, flappyHighScore: 0, totalFlappyCoins: 0 }
    };
    setUser(freshUser);
    localStorage.removeItem('biblio_final_v14_fixed_premium');
    setShowTutorial(true);
    setShowResetConfirm(false);
    setShowSettings(false);
    setView('HOME');
    showToast("Progreso reiniciado", "info");
    playSfx('chestPop');
  };

  useEffect(() => {
    localStorage.setItem('biblio_final_v14_fixed_premium', JSON.stringify(user));
    ACHIEVEMENTS.forEach(ach => {
      if (!user.unlockedAchievements.includes(ach.id) && ach.condition(user)) {
        setNewAchievement(ach);
        playSfx('achievement');
        setUser(u => ({ ...u, unlockedAchievements: [...u.unlockedAchievements, ach.id] }));
        setTimeout(() => setNewAchievement(null), 3000);
      }
    });
  }, [user]);

  useEffect(() => {
    if (view !== 'SPLASH') {
      setBump(b => ({ ...b, coins: true }));
      const t = setTimeout(() => setBump(b => ({ ...b, coins: false })), 300);
      return () => clearTimeout(t);
    }
  }, [user.coins, view]);

  useEffect(() => {
    if (view !== 'SPLASH') {
      setBump(b => ({ ...b, lives: true }));
      const t = setTimeout(() => setBump(b => ({ ...b, lives: false })), 300);
      return () => clearTimeout(t);
    }
  }, [user.lives, view]);

  // --- MEMORY GAME LOGIC ---
  useEffect(() => {
    let interval: any;
    if (view === 'MINIGAME' && memoryStatus === 'playing') {
      interval = setInterval(() => {
        setMemoryTimer(prev => {
          if (prev <= 1) {
            setMemoryStatus('lost');
            playSfx('error');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [view, memoryStatus]);

  useEffect(() => {
    if (flippedIndices.length === 2) {
      const [first, second] = flippedIndices;
      if (memoryCards[first].iconId === memoryCards[second].iconId) {
        playSfx('match');
        setMemoryCards(prev => prev.map((card, idx) => 
          idx === first || idx === second ? { ...card, isMatched: true } : card
        ));
        setFlippedIndices([]);
        
        const allMatched = memoryCards.filter(c => c.isMatched).length + 2 === memoryCards.length;
        if (allMatched) {
          setMemoryStatus('won');
          playSfx('success');
        }
      } else {
        setTimeout(() => {
          setMemoryCards(prev => prev.map((card, idx) => 
            idx === first || idx === second ? { ...card, isFlipped: false } : card
          ));
          setFlippedIndices([]);
        }, 800);
      }
    }
  }, [flippedIndices]);

  // --- FLAPPY GAME LOGIC ---
  useEffect(() => {
    let interval: any;
    if (view === 'FLAPPY' && flappyState === 'playing') {
      interval = setInterval(() => {
        setFlappyBirdY(y => Math.min(y + flappyVelocity, 500)); // Gravity
        setFlappyVelocity(v => v + 0.6); // Acceleration

        // Move obstacles
        setFlappyObstacles(obs => {
          const moved = obs.map(o => ({ ...o, x: o.x - 3 }));
          
          // Generate new
          if (moved.length === 0 || moved[moved.length - 1].x < 200) {
             const newGap = 100 + Math.random() * 200;
             moved.push({ x: 400, gapTop: newGap });
             
             // Spawn coin 50% chance
             if (Math.random() > 0.5) {
                setFlappyCoins(prev => [...prev, { 
                   id: Date.now(), 
                   x: 425, // Center of pipe gap
                   y: newGap + 45 // Middle of gap
                }]);
             }
          }
          
          return moved.filter(o => o.x > -50);
        });

        // Move Coins
        setFlappyCoins(coins => coins.map(c => ({ ...c, x: c.x - 3 })).filter(c => c.x > -50));

        // Score
        setFlappyScore(s => s + 0.05); // Approx based on frames

        // Collision with Ground/Ceiling
        if (flappyBirdY > 480 || flappyBirdY < 0) {
           setFlappyState('gameover');
           playSfx('crash');
        }
      }, 20);
    }
    return () => clearInterval(interval);
  }, [view, flappyState, flappyVelocity, flappyBirdY]);

  // Collision Check Effect (Separated for clarity)
  useEffect(() => {
    if (flappyState !== 'playing') return;
    const birdLeft = 50;
    const birdRight = 74;
    const birdTop = flappyBirdY;
    const birdBottom = flappyBirdY + 24;

    // Pipe Collision
    flappyObstacles.forEach(obs => {
       const obsLeft = obs.x;
       const obsRight = obs.x + 50;
       const gapTop = obs.gapTop;
       const gapBottom = obs.gapTop + 120;

       if (birdRight > obsLeft && birdLeft < obsRight) {
          if (birdTop < gapTop || birdBottom > gapBottom) {
             setFlappyState('gameover');
             playSfx('crash');
          }
       }
    });

    // Coin Collection
    const birdCenterX = 62; // 50 + 12
    const birdCenterY = flappyBirdY + 12;
    
    setFlappyCoins(coins => {
       const remaining = coins.filter(coin => {
          const coinCenterX = coin.x + 12;
          const coinCenterY = coin.y + 12;
          const dist = Math.hypot(coinCenterX - birdCenterX, coinCenterY - birdCenterY);
          
          if (dist < 30) { // Collision radius
             setFlappyCollectedCoins(c => c + 1);
             playSfx('coin');
             return false; // Remove coin
          }
          return true;
       });
       return remaining;
    });

  }, [flappyBirdY, flappyObstacles, flappyState]);


  const startFlappy = () => {
    if (minigameCooldowns.flappy) {
        showToast("Juego en enfriamiento. Espera un poco.", "info");
        return;
    }
    playSfx('click');
    setFlappyBirdY(200);
    setFlappyVelocity(0);
    setFlappyObstacles([{ x: 400, gapTop: 200 }]);
    setFlappyCoins([]);
    setFlappyCollectedCoins(0);
    setFlappyScore(0);
    setFlappyState('ready');
    setView('FLAPPY');
  };

  const handleFlap = () => {
    if (flappyState === 'ready') setFlappyState('playing');
    if (flappyState !== 'playing') return;
    setFlappyVelocity(-8);
    playSfx('jump');
  };

  const claimFlappyReward = () => {
    const scoreReward = Math.floor(flappyScore);
    const totalReward = (scoreReward * 2) + (flappyCollectedCoins * 5); // 2 per distance, 5 per coin
    setUser(u => ({ 
      ...u, 
      coins: u.coins + totalReward,
      lastPlayedFlappy: new Date().toISOString(),
      minigameStats: { 
        ...u.minigameStats, 
        flappyHighScore: Math.max(u.minigameStats.flappyHighScore, scoreReward),
        totalFlappyCoins: u.minigameStats.totalFlappyCoins + flappyCollectedCoins
      }
    })); 
    showToast(`+${totalReward} Monedas ganadas`, 'success');
    playSfx('chestPop');
    setView('HOME');
  };

  // ... (Other functions: showToast, buyAvatar, etc.) are same as before
  const showToast = (message: string, type: 'info' | 'error' | 'success') => {
    setToast({ message, type });
  };

  const buyAvatar = (avatar: Avatar) => {
    if (user.ownedAvatars.includes(avatar.id)) {
      playSfx('click');
      setUser(u => ({ ...u, equippedAvatar: avatar.id }));
      showToast("¡Avatar equipado!", "success");
      return;
    }

    if (user.lives < avatar.cost) {
      playSfx('error');
      setShake(true);
      setTimeout(() => setShake(false), 300);
      showToast("No tienes suficiente Fe", "error");
      return;
    }

    playSfx('buy');
    setUser(u => ({
      ...u,
      lives: u.lives - avatar.cost,
      ownedAvatars: [...u.ownedAvatars, avatar.id],
      equippedAvatar: avatar.id
    }));
    showToast("¡Avatar comprado y equipado!", "success");
  };

  const startMemoryGame = () => {
    if (minigameCooldowns.memory) {
        showToast("Juego en enfriamiento. Espera un poco.", "info");
        return;
    }
    playSfx('click');
    initializeAudioContext();
    const selectedAvatars = AVATARS.slice(0, 8);
    const shuffledCards = [...selectedAvatars, ...selectedAvatars]
      .sort(() => Math.random() - 0.5)
      .map((avatar, index) => ({
        id: index,
        iconId: avatar.id,
        isFlipped: false,
        isMatched: false
      }));
    
    setMemoryCards(shuffledCards);
    setMemoryTimer(60);
    setMemoryStatus('playing');
    setFlippedIndices([]);
    setView('MINIGAME');
  };

  const handleCardClick = (index: number) => {
    if (memoryStatus !== 'playing' || flippedIndices.length >= 2 || memoryCards[index].isFlipped || memoryCards[index].isMatched) return;
    
    playSfx('cardFlip');
    setMemoryCards(prev => prev.map((c, i) => i === index ? { ...c, isFlipped: true } : c));
    setFlippedIndices(prev => [...prev, index]);
  };

  const claimMemoryReward = () => {
    const items: FlyingItemData[] = [];
    const startX = window.innerWidth / 2 - 16;
    const startY = window.innerHeight / 2 - 16;
    
    for(let i=0; i<10; i++) {
      items.push({ 
        id: Date.now() + i, 
        type: 'coin', 
        startPos: { x: startX, y: startY },
        targetId: 'coin-counter'
      });
    }
    setFlyingItems(items);
    playSfx('chestPop');

    setTimeout(() => {
      playSfx('success');
      setUser(u => ({ 
        ...u, 
        coins: u.coins + 100,
        lastPlayedMemory: new Date().toISOString(),
        minigameStats: { ...u.minigameStats, memoryWins: u.minigameStats.memoryWins + 1 }
      }));
      showToast("+100 Monedas de Oro ganadas", "success");
      setView('HOME');
    }, 1000);
  };

  const closeTutorial = () => {
    setShowTutorial(false);
    setUser(u => ({ ...u, tutorialSeen: true }));
    initializeAudioContext();
    SoundEngine.sounds.click();
    checkDailyReward(user); // Check reward after tutorial
  };

  const playSfx = (name: keyof typeof SoundEngine.sounds) => {
    if (!soundEnabled) return;
    SoundEngine.init();
    if (SoundEngine.sounds[name]) SoundEngine.sounds[name]();
  };

  const startGame = (level: Level) => {
    initializeAudioContext();
    if (user.lives <= 0) {
      playSfx('achievement');
      alert("¡Gracia Divina! Has recibido 1 punto de Fe para continuar tu camino.");
      setUser(u => ({ ...u, lives: 1 }));
      return;
    }
    playSfx('click');
    setCurrentLevel(level);

    const equipped = AVATARS.find(a => a.id === user.equippedAvatar);
    let initialRevealed: number[] = [];
    let initialGuess = Array(level.answer.length).fill("");

    if (equipped && equipped.effect === 'reveal_start' && equipped.effectValue > 0) {
      const indices = Array.from({length: level.answer.length}, (_, i) => i);
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
      }
      
      const toReveal = indices.slice(0, equipped.effectValue);
      initialRevealed = toReveal;
      
      toReveal.forEach(idx => {
        initialGuess[idx] = level.answer[idx];
      });
      showToast(`Bonus: ${equipped.effectValue} letra(s) revelada(s)`, "info");
    }

    setGuess(initialGuess);
    setRevealed(initialRevealed);
    setStatus('playing');
    setView('GAME');
  };

  const handleKey = (char: string) => {
    if (status !== 'playing' || !currentLevel) return;
    playSfx('type');
    const idx = guess.findIndex((c, i) => c === "" && !revealed.includes(i));
    if (idx !== -1) {
      const newGuess = [...guess];
      newGuess[idx] = char;
      setGuess(newGuess);
      if (newGuess.join("").length === currentLevel.answer.length) checkWin(newGuess);
    }
  };

  const handleBackspace = () => {
    playSfx('click');
    const newGuess = [...guess];
    for (let i = newGuess.length - 1; i >= 0; i--) {
      if (newGuess[i] !== "" && !revealed.includes(i)) {
        newGuess[i] = "";
        setGuess(newGuess);
        return;
      }
    }
  };

  const buyHint = () => {
    if (user.coins < 30 || !currentLevel) { 
      setShake(true);
      setTimeout(() => setShake(false), 300);
      showToast("No tienes suficientes Monedas de Oro (30)", "error");
      return;
    }
    const available = currentLevel.answer.split('').map((_, i) => i).filter(i => !revealed.includes(i));
    if (available.length === 0) return;

    playSfx('chestPop');
    const idx = available[Math.floor(Math.random() * available.length)];
    setRevealed(prev => [...prev, idx]);
    const g = [...guess];
    g[idx] = currentLevel.answer[idx];
    setGuess(g);
    setUser(u => ({ ...u, coins: u.coins - 30 })); 
    if (g.join("").length === currentLevel.answer.length) checkWin(g);
  };

  const checkWin = (finalGuess: string[]) => {
    if (!currentLevel) return;

    if (finalGuess.join("") === currentLevel.answer) {
      playSfx('success');
      setStatus('won');
      const isNew = !user.completedLevels.includes(currentLevel.id);
      
      const equipped = AVATARS.find(a => a.id === user.equippedAvatar);
      let bonusGold = 0;
      if (equipped && equipped.effect === 'extra_gold') {
        bonusGold = equipped.effectValue;
      }

      let newProgress = user.chestProgress + 1;
      let shouldOpenChest = false;
      if (newProgress >= 3) { 
        newProgress = 3; 
        shouldOpenChest = true; 
      }

      setUser(u => ({
        ...u,
        completedLevels: isNew ? [...u.completedLevels, currentLevel.id] : u.completedLevels,
        coins: u.coins + (isNew ? 20 : 5) + bonusGold,
        chestProgress: newProgress
      }));

      if (bonusGold > 0) {
        showToast(`Bonus de Avatar: +${bonusGold} Oro`, "success");
      }

      if (shouldOpenChest) {
        setTimeout(() => setChestModalOpen(true), 2500); 
      }

    } else {
      playSfx('error');
      setShake(true);
      setTimeout(() => setShake(false), 400);
      setUser(u => ({ ...u, lives: Math.max(0, u.lives - 1) }));
      showToast("¡Incorrecto! Tu Fe disminuye", "error");
      setTimeout(() => setGuess(prev => prev.map((char, i) => revealed.includes(i) ? char : "")), 600);
    }
  };

  const handleChestOpen = () => {
    playSfx('chestPop');
    setChestModalOpen(false);

    const startX = window.innerWidth / 2 - 16;
    const startY = window.innerHeight / 2 - 16;
    const items: FlyingItemData[] = [];
    const coinsReward = Math.floor(Math.random() * 101) + 50; 
    const livesReward = Math.floor(Math.random() * 5) + 1; 

    const visualCoins = Math.min(12, Math.floor(coinsReward / 10));
    
    for(let i=0; i<visualCoins; i++) {
      items.push({ id: Date.now() + i, type: 'coin', startPos: { x: startX, y: startY }, targetId: 'coin-counter' });
    }
    for(let i=0; i<livesReward; i++) {
      items.push({ id: Date.now() + i + 50, type: 'life', startPos: { x: startX, y: startY }, targetId: 'lives-counter' });
    }

    setFlyingItems(items);

    setTimeout(() => {
      playSfx('success'); 
      setUser(u => ({ 
        ...u, 
        coins: u.coins + coinsReward, 
        lives: Math.min(100, u.lives + livesReward), 
        chestProgress: 0 
      }));
      showToast(`+${coinsReward} Monedas de Oro, +${livesReward} Fe`, "success");
    }, 1000);
  };

  if (view === 'SPLASH') {
    return <SplashScreen onFinish={() => setView('HOME')} />;
  }

  const currentAvatarObj = AVATARS.find(a => a.id === user.equippedAvatar) || AVATARS[0];

  return (
    <div className="h-[100dvh] bg-slate-50 flex flex-col font-sans max-w-md mx-auto shadow-2xl relative overflow-hidden text-gray-800 border-x border-gray-100">
      
      {/* GLOBAL OVERLAYS */}
      {status === 'won' && <Confetti />}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      {/* MODALS */}
      {showTutorial && <TutorialModal onClose={closeTutorial} />}
      {dailyReward && <DailyRewardModal verse={dailyReward} onClose={claimDailyReward} />}
      {chestModalOpen && <ChestModal onOpen={handleChestOpen} />}
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} onOpenReset={() => setShowResetConfirm(true)} />}
      {showResetConfirm && <ResetWarningModal onConfirm={resetProgress} onCancel={() => setShowResetConfirm(false)} />}

      {flyingItems.map(item => (
        <FlyingItem 
          key={item.id} 
          data={item}
          onComplete={() => setFlyingItems(p => p.filter(i => i.id !== item.id))} 
        />
      ))}

      {newAchievement && (
        <div className="absolute top-24 left-4 right-4 bg-white/90 backdrop-blur-md shadow-xl rounded-2xl p-4 flex items-center gap-4 z-[80] animate-slide-up border border-yellow-200">
          <div className="bg-yellow-100 p-3 rounded-full text-yellow-500 shadow-sm">{newAchievement.icon}</div>
          <div>
            <div className="text-[10px] font-bold uppercase text-yellow-500 tracking-wider">¡Nuevo Logro!</div>
            <div className="font-bold text-gray-800 text-lg">{newAchievement.title}</div>
          </div>
        </div>
      )}

      {/* HEADER */}
      <div className="bg-white/90 backdrop-blur-md px-4 pt-4 pb-2 z-50 sticky top-0 shadow-sm border-b border-gray-100 animate-fade-in">
        <div className="flex justify-between items-center mb-2">
          <div 
            id="lives-counter"
            ref={livesCounterRef}
            className={`flex items-center gap-1.5 bg-sky-50 text-sky-600 px-4 py-1.5 rounded-full border border-sky-100 shadow-sm transition-transform ${bump.lives ? 'scale-110 border-sky-300 bg-sky-100' : ''}`}
          >
            <Bird size={18} className={`fill-sky-500 transition-transform ${bump.lives ? 'scale-125' : ''}`} />
            <span className="font-black text-sm">{user.lives}</span>
          </div>

          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('HOME')}>
            <span className="text-xl font-black text-gray-800 tracking-tight drop-shadow-sm">BIBLIA<span className="text-blue-600">QUIZ</span></span>
          </div>

          <div 
            id="coin-counter"
            ref={coinCounterRef}
            className={`flex items-center gap-1.5 bg-yellow-50 text-yellow-700 px-4 py-1.5 rounded-full border border-yellow-100 shadow-sm transition-transform ${bump.coins ? 'scale-110 border-yellow-300 bg-yellow-100' : ''}`}
          >
            <div className={`w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-sm transition-transform ${bump.coins ? 'rotate-12 scale-110' : ''}`}>$</div>
            <span className="font-black text-sm">{user.coins}</span>
          </div>
        </div>

        <div className="relative h-10 bg-gray-50 rounded-xl mt-2 border border-gray-200 p-1 flex items-center overflow-hidden cursor-pointer active:scale-[0.99] transition-transform" onClick={() => setView('ACHIEVEMENTS')}>
          <div className="absolute inset-0 flex w-full opacity-10">
              <div className="flex-1 border-r border-gray-300"></div>
              <div className="flex-1 border-r border-gray-300"></div>
              <div className="flex-1"></div>
          </div>
          <div 
             className="h-full rounded-lg bg-gradient-to-r from-yellow-300 to-orange-400 transition-all duration-700 ease-out relative overflow-hidden shadow-inner"
             style={{ width: `${(user.chestProgress / 3) * 100}%` }}
          >
             <div className="absolute top-0 left-0 bottom-0 w-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-between px-3 z-10 pointer-events-none">
            <span className="text-[10px] font-black text-gray-400 tracking-widest uppercase">COFRE DE ORO</span>
            <Gift size={20} className={`text-gray-300 ${user.chestProgress >= 3 ? 'text-yellow-500 animate-bounce' : ''}`} />
          </div>
        </div>
      </div>

      {/* CUERPO PRINCIPAL */}
      <div className="flex-1 overflow-y-auto relative scroll-smooth bg-slate-50 no-scrollbar pb-24">
        
        {view === 'HOME' && (
          <div className="flex flex-col items-center justify-center min-h-full p-6 space-y-6 animate-zoom-in relative">
             
             {/* Settings Gear */}
             <button onClick={() => setShowSettings(true)} className="absolute top-4 right-4 text-gray-300 hover:text-gray-500 transition-colors">
                <Settings size={24} />
             </button>

             <div className="text-center space-y-3">
                <div className="inline-block relative group cursor-pointer" onClick={() => setView('PROFILE')}>
                   <div className="w-28 h-28 rounded-full bg-white border-[5px] border-blue-50 shadow-xl flex items-center justify-center overflow-hidden transition-transform group-hover:scale-105">
                      {currentAvatarObj.imgUrl ? (
                        <img src={currentAvatarObj.imgUrl} alt={currentAvatarObj.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="text-blue-500 scale-150">{currentAvatarObj.icon}</div>
                      )}
                   </div>
                   <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-black px-3 py-1 rounded-full shadow-lg border border-white">
                      NVL {user.completedLevels.length}
                   </div>
                </div>
                <div>
                   <h2 className="text-3xl font-black text-gray-800">¡Hola, {currentAvatarObj.name}!</h2>
                   <p className="text-gray-500 text-sm font-medium">¿Listo para bendecir tu mente hoy?</p>
                </div>
             </div>

             <div className="w-full space-y-3 max-w-xs">
                <button 
                  onClick={() => {
                    initializeAudioContext();
                    setView('MAP');
                  }}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-4 rounded-2xl font-black text-lg shadow-lg shadow-blue-300 active:scale-95 transition-transform flex items-center justify-center gap-3 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  <Play fill="currentColor" /> APRENDER AHORA
                </button>
                
                <div className="flex gap-2">
                  <button 
                    onClick={startMemoryGame}
                    disabled={!!minigameCooldowns.memory}
                    className={`flex-1 border py-3.5 rounded-2xl font-black text-sm shadow-md active:scale-95 transition-transform flex flex-col items-center justify-center gap-1 
                      ${minigameCooldowns.memory 
                        ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed' 
                        : 'bg-white border-yellow-200 text-yellow-700 hover:bg-yellow-50 shadow-yellow-100'}`}
                  >
                     {minigameCooldowns.memory ? (
                        <><Clock size={20}/> {minigameCooldowns.memory}</>
                     ) : (
                        <><Gamepad2 size={24} className="text-yellow-500"/> Memoria</>
                     )}
                  </button>
                  <button 
                    onClick={() => {
                        startFlappy();
                        initializeAudioContext();
                    }}
                    disabled={!!minigameCooldowns.flappy}
                    className={`flex-1 border py-3.5 rounded-2xl font-black text-sm shadow-md active:scale-95 transition-transform flex flex-col items-center justify-center gap-1 
                      ${minigameCooldowns.flappy
                        ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed' 
                        : 'bg-white border-sky-200 text-sky-700 hover:bg-sky-50 shadow-sky-100'}`}
                  >
                     {minigameCooldowns.flappy ? (
                        <><Clock size={20}/> {minigameCooldowns.flappy}</>
                     ) : (
                        <><Wind size={24} className="text-sky-500"/> Vuelo de Fe</>
                     )}
                  </button>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                   <button onClick={() => setView('ACHIEVEMENTS')} className="bg-white border border-gray-200 text-gray-600 py-3 rounded-xl font-bold shadow-sm active:scale-95 transition-transform flex flex-col items-center gap-1 hover:border-blue-200">
                      <Trophy size={20} className="text-yellow-500"/> <span className="text-[10px]">Logros</span>
                   </button>
                   <button onClick={() => setSoundEnabled(!soundEnabled)} className="bg-white border border-gray-200 text-gray-600 py-3 rounded-xl font-bold shadow-sm active:scale-95 transition-transform flex flex-col items-center gap-1 hover:border-blue-200">
                      {soundEnabled ? <Volume2 size={20} className="text-blue-500"/> : <VolumeX size={20} className="text-gray-400"/>} <span className="text-[10px]">{soundEnabled ? 'Sonido ON' : 'Sonido OFF'}</span>
                   </button>
                </div>

                {/* Music Control */}
                <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
                   <div className="flex items-center gap-2 text-gray-500 text-xs font-bold">
                      <div className="p-1.5 bg-purple-50 rounded-lg text-purple-500"><Music size={14}/></div>
                      <span>Música de Fondo</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <button onClick={() => fileInputRef.current?.click()} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400"><Upload size={14}/></button>
                      <button 
                         onClick={() => {
                           setMusicEnabled(!musicEnabled);
                           initializeAudioContext();
                         }}
                         className={`w-10 h-6 rounded-full flex items-center transition-all px-1 ${musicEnabled ? 'bg-purple-500 justify-end' : 'bg-gray-200 justify-start'}`}
                      >
                         <div className="w-4 h-4 bg-white rounded-full shadow-sm"></div>
                      </button>
                   </div>
                   <input type="file" ref={fileInputRef} accept="audio/*" className="hidden" onChange={handleFileUpload} />
                </div>
             </div>
          </div>
        )}

        {view === 'ACHIEVEMENTS' && (
          <div className="flex flex-col items-center animate-slide-up px-4 pt-6 pb-8">
             <div className="w-full bg-white p-6 rounded-[2rem] shadow-xl border border-gray-100 mb-6 flex items-center justify-between relative overflow-hidden">
                <div className="absolute right-0 top-0 w-32 h-32 bg-yellow-100 rounded-full translate-x-10 -translate-y-10 opacity-50"></div>
                <div className="relative z-10">
                   <h2 className="text-2xl font-black text-gray-800 mb-1">Tus Bendiciones</h2>
                   <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">
                     {user.unlockedAchievements.length} / {ACHIEVEMENTS.length} Desbloqueados
                   </p>
                </div>
                <div className="relative z-10 bg-yellow-50 p-4 rounded-2xl border border-yellow-100 text-yellow-600">
                   <Trophy size={32} />
                </div>
             </div>

             <div className="w-full space-y-3">
               {ACHIEVEMENTS.map(ach => {
                 const unlocked = user.unlockedAchievements.includes(ach.id);
                 return (
                   <div 
                     key={ach.id} 
                     className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 ${unlocked ? 'bg-white border-yellow-200 shadow-sm scale-100' : 'bg-slate-50 border-slate-100 opacity-60 grayscale'}`}
                   >
                      <div className={`p-3 rounded-xl shrink-0 ${unlocked ? 'bg-gradient-to-br from-yellow-100 to-orange-100 text-yellow-600 shadow-inner' : 'bg-slate-200 text-slate-400'}`}>
                        {ach.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className={`font-bold text-sm mb-0.5 truncate ${unlocked ? 'text-gray-800' : 'text-gray-500'}`}>{ach.title}</h4>
                        <p className="text-[10px] text-gray-500 leading-tight">{ach.desc}</p>
                      </div>
                      {unlocked && (
                        <div className="bg-green-100 p-1.5 rounded-full text-green-600 animate-pop">
                           <CheckCircle size={16} />
                        </div>
                      )}
                   </div>
                 )
               })}
             </div>
          </div>
        )}

        {view === 'PROFILE' && (
          <div className="flex flex-col items-center animate-slide-up pb-8">
            <div className="w-full bg-gradient-to-b from-blue-600 to-blue-500 pt-8 pb-12 px-6 rounded-b-[3rem] shadow-lg text-white text-center mb-6 relative">
              <div className="w-32 h-32 mx-auto bg-white/20 backdrop-blur-md rounded-full p-2 mb-4">
                 <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center bg-white border-4 border-white shadow-inner">
                    {currentAvatarObj.imgUrl ? (
                      <img src={currentAvatarObj.imgUrl} alt={currentAvatarObj.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-blue-500 scale-150">{currentAvatarObj.icon}</div>
                    )}
                 </div>
              </div>
              <h2 className="text-3xl font-black tracking-tight">{currentAvatarObj.name}</h2>
              <div className="inline-block mt-2 px-3 py-1 bg-white/20 rounded-full backdrop-blur-sm text-xs font-bold border border-white/30">
                 {currentAvatarObj.description}
              </div>
              
              <div className="flex justify-center gap-4 mt-6">
                 <div className="bg-black/10 rounded-2xl px-5 py-3 flex flex-col items-center min-w-[80px]">
                    <span className="font-black text-2xl">{user.completedLevels.length}</span>
                    <span className="text-[9px] font-bold uppercase tracking-wider opacity-80">Niveles</span>
                 </div>
                 <div className="bg-black/10 rounded-2xl px-5 py-3 flex flex-col items-center min-w-[80px]">
                    <span className="font-black text-2xl">{user.unlockedAchievements.length}</span>
                    <span className="text-[9px] font-bold uppercase tracking-wider opacity-80">Logros</span>
                 </div>
              </div>
            </div>

            <div className="w-full px-4">
              <h3 className="font-black text-gray-700 mb-4 flex items-center gap-2 text-lg">
                <div className="p-1.5 bg-yellow-100 rounded-lg text-yellow-600"><Crown size={20}/></div>
                Tienda de Bendiciones
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {AVATARS.map(avatar => {
                  const isOwned = user.ownedAvatars.includes(avatar.id);
                  const isEquipped = user.equippedAvatar === avatar.id;
                  
                  return (
                    <button 
                      key={avatar.id}
                      onClick={() => buyAvatar(avatar)}
                      className={`relative p-3 rounded-2xl border transition-all text-left flex gap-3 items-center group
                        ${isEquipped 
                           ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' 
                           : isOwned 
                             ? 'border-gray-100 bg-white hover:border-blue-200 hover:shadow-md' 
                             : 'border-slate-100 bg-slate-50 opacity-80 hover:opacity-100'
                        }
                      `}
                    >
                      <div className={`w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center bg-white shadow-sm border ${isEquipped ? 'border-blue-200' : 'border-gray-100'} overflow-hidden`}>
                           {avatar.imgUrl ? <img src={avatar.imgUrl} className="w-full h-full object-cover"/> : <div className="text-gray-400">{avatar.icon}</div>}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center mb-0.5">
                            <div className="font-bold text-sm text-gray-800 truncate">{avatar.name}</div>
                            {isEquipped && <CheckCircle size={16} className="text-blue-500" />}
                        </div>
                        <div className="text-[10px] text-gray-500 leading-tight line-clamp-2 mb-2">{avatar.description}</div>
                        
                        <div>
                        {isOwned ? (
                          <span className={`text-[10px] font-black uppercase tracking-wider ${isEquipped ? 'text-blue-600' : 'text-gray-400 group-hover:text-blue-500'}`}>
                            {isEquipped ? 'Equipado' : 'Equipar'}
                          </span>
                        ) : (
                          <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black bg-white border shadow-sm ${user.lives >= avatar.cost ? 'text-sky-600 border-sky-100' : 'text-rose-400 border-rose-100'}`}>
                             <Bird size={10} fill="currentColor" /> {avatar.cost} Fe
                          </div>
                        )}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {view === 'MINIGAME' && (
          <div className="flex flex-col h-full animate-zoom-in p-4">
             <div className="flex justify-between items-center mb-6 bg-white p-3 rounded-2xl shadow-sm border border-gray-100">
               <div className="flex items-center gap-2 text-blue-600 font-black">
                 <div className="p-1.5 bg-blue-50 rounded-lg"><Timer size={18} /></div>
                 <span className={`text-xl ${memoryTimer <= 10 ? 'text-rose-500 animate-pulse' : ''}`}>{memoryTimer}s</span>
               </div>
               <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Memoria Bíblica</div>
               <button onClick={() => setView('HOME')} className="text-gray-400 hover:text-gray-600 p-1 bg-gray-50 rounded-lg"><X size={18}/></button>
             </div>

             {memoryStatus === 'won' ? (
                <div className="flex flex-col items-center justify-center flex-1 text-center animate-slide-up bg-white rounded-[2rem] p-8 shadow-xl border border-gray-50 m-2">
                   <div className="mb-6 bg-yellow-50 p-8 rounded-full border-4 border-yellow-100 animate-bounce">
                     <Crown size={64} className="text-yellow-500 drop-shadow-sm" />
                   </div>
                   <h2 className="text-3xl font-black text-gray-800 mb-2">¡Victoria!</h2>
                   <p className="text-gray-500 mb-8 font-medium">Tu memoria es bendecida.</p>
                   <button onClick={claimMemoryReward} className="w-full bg-yellow-400 text-yellow-900 py-4 rounded-xl font-black text-lg shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2">
                     <Sparkles size={20}/> RECLAMAR 100 ORO
                   </button>
                </div>
             ) : memoryStatus === 'lost' ? (
                <div className="flex flex-col items-center justify-center flex-1 text-center animate-shake bg-white rounded-[2rem] p-8 shadow-xl border border-gray-50 m-2">
                   <div className="mb-6 bg-rose-50 p-8 rounded-full border-4 border-rose-100">
                     <VolumeX size={64} className="text-rose-400" />
                   </div>
                   <h2 className="text-3xl font-black text-gray-800 mb-2">Se acabó el tiempo</h2>
                   <p className="text-gray-500 mb-8 font-medium">No te rindas, inténtalo de nuevo.</p>
                   <button onClick={startMemoryGame} className="w-full bg-blue-600 text-white py-4 rounded-xl font-black text-lg shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2">
                     <RefreshCw size={20}/> INTENTAR DE NUEVO
                   </button>
                </div>
             ) : (
                <div className="grid grid-cols-4 gap-2.5 flex-1 content-start max-w-sm mx-auto w-full">
                   {memoryCards.map((card, idx) => {
                     const avatar = AVATARS.find(a => a.id === card.iconId);
                     return (
                       <button 
                         key={idx}
                         onClick={() => handleCardClick(idx)}
                         disabled={card.isFlipped || card.isMatched}
                         className={`aspect-square rounded-xl flex items-center justify-center shadow-sm transition-all duration-300 transform perspective-1000 active:scale-95
                           ${card.isFlipped || card.isMatched 
                             ? 'bg-white border-2 border-blue-200 rotate-y-180 shadow-md' 
                             : 'bg-gradient-to-br from-blue-500 to-blue-600 border-b-4 border-blue-800'}`}
                       >
                         {(card.isFlipped || card.isMatched) ? (
                           <div className="w-full h-full p-1.5 flex items-center justify-center rotate-y-180 animate-pop">
                             {avatar?.imgUrl ? (
                               <img src={avatar.imgUrl} alt={avatar.name} className="w-full h-full object-contain drop-shadow-sm rounded-lg" />
                             ) : (
                               <div className="text-blue-500">{avatar?.icon}</div>
                             )}
                           </div>
                         ) : (
                           <span className="text-white/20 font-black text-3xl">?</span>
                         )}
                       </button>
                     )
                   })}
                </div>
             )}
          </div>
        )}

        {view === 'FLAPPY' && (
          <div 
            className="flex flex-col h-full relative overflow-hidden bg-sky-300 cursor-pointer select-none"
            onMouseDown={handleFlap}
            onTouchStart={handleFlap}
            ref={flappyRef}
          >
             {/* Background Elements */}
             <div className="absolute inset-0 pointer-events-none">
                <Cloud className="text-white opacity-60 absolute top-10 left-10 animate-bounce-slow" size={64} />
                <Cloud className="text-white opacity-40 absolute top-32 right-20" size={48} />
                <div className="absolute bottom-0 w-full h-16 bg-green-600 border-t-4 border-green-800"></div>
             </div>

             {/* Header */}
             <div className="flex justify-between items-center p-4 z-20">
               <div className="bg-white/50 backdrop-blur-sm px-4 py-1 rounded-full flex items-center gap-2">
                 <span className="font-black text-white text-xl drop-shadow-md">Puntuación: {Math.floor(flappyScore)}</span>
                 <div className="flex items-center gap-1 bg-yellow-400 text-yellow-900 px-2 py-0.5 rounded-full text-xs font-bold">
                    <DollarSign size={12} /> {flappyCollectedCoins}
                 </div>
               </div>
               <button onClick={(e) => { e.stopPropagation(); setView('HOME'); }} className="bg-white/50 p-2 rounded-full text-white hover:bg-white/80"><X size={20}/></button>
             </div>

             {/* Game Elements */}
             {flappyState !== 'ready' && (
               <>
                 {/* Bird */}
                 <div 
                    className="absolute z-20 text-white transition-transform duration-75"
                    style={{ 
                      left: '50px', 
                      top: `${flappyBirdY}px`,
                      transform: `rotate(${Math.min(Math.max(flappyVelocity * 3, -25), 90)}deg)`
                    }}
                 >
                    <Bird size={32} fill="white" strokeWidth={2} className="drop-shadow-lg" />
                 </div>

                 {/* Coins */}
                 {flappyCoins.map(coin => (
                    <div 
                       key={coin.id}
                       className="absolute z-10 w-6 h-6 bg-yellow-400 rounded-full border-2 border-yellow-500 flex items-center justify-center shadow-md animate-pulse"
                       style={{ left: `${coin.x}px`, top: `${coin.y}px` }}
                    >
                       <span className="text-[10px] font-black text-yellow-900">$</span>
                    </div>
                 ))}

                 {/* Obstacles */}
                 {flappyObstacles.map((obs, i) => (
                   <React.Fragment key={i}>
                      {/* Top Pipe */}
                      <div 
                        className="absolute bg-green-600 border-x-4 border-b-4 border-green-800 rounded-b-xl"
                        style={{
                          left: `${obs.x}px`,
                          top: '0',
                          width: '50px',
                          height: `${obs.gapTop}px`
                        }}
                      />
                      {/* Bottom Pipe */}
                      <div 
                        className="absolute bg-green-600 border-x-4 border-t-4 border-green-800 rounded-t-xl"
                        style={{
                          left: `${obs.x}px`,
                          top: `${obs.gapTop + 120}px`, // Gap is 120px
                          width: '50px',
                          bottom: '0'
                        }}
                      />
                   </React.Fragment>
                 ))}
               </>
             )}

             {/* Start Screen */}
             {flappyState === 'ready' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center z-30 bg-black/20 backdrop-blur-sm">
                   <Wind size={64} className="text-white mb-4 animate-bounce" />
                   <h2 className="text-4xl font-black text-white drop-shadow-lg mb-2">Vuelo de Fe</h2>
                   <p className="text-white font-bold text-lg mb-8 animate-pulse">Toca para volar</p>
                </div>
             )}

             {/* Game Over Screen */}
             {flappyState === 'gameover' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center z-40 bg-black/60 backdrop-blur-md p-6">
                   <div className="bg-white w-full max-w-xs rounded-3xl p-6 text-center shadow-2xl animate-pop">
                      <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                         <AlertTriangle size={40} className="text-rose-500" />
                      </div>
                      <h2 className="text-2xl font-black text-gray-800 mb-1">¡Caíste!</h2>
                      <p className="text-gray-500 text-sm mb-4">"Siete veces cae el justo, y vuelve a levantarse."</p>
                      
                      <div className="bg-blue-50 p-4 rounded-xl mb-6 space-y-2">
                         <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Distancia</span>
                            <span className="font-bold text-blue-600">{Math.floor(flappyScore)}</span>
                         </div>
                         <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Monedas Recogidas</span>
                            <span className="font-bold text-yellow-600">+{flappyCollectedCoins}</span>
                         </div>
                         <div className="border-t border-blue-200 pt-2 mt-2">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Recompensa Total</p>
                            <p className="text-4xl font-black text-green-500">
                               +{(Math.floor(flappyScore) * 2) + (flappyCollectedCoins * 5)}
                            </p>
                         </div>
                      </div>

                      <div className="flex gap-3">
                        <button onClick={(e) => { e.stopPropagation(); startFlappy(); }} className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg active:scale-95">Reintentar</button>
                        <button onClick={(e) => { e.stopPropagation(); claimFlappyReward(); }} className="flex-1 bg-yellow-400 text-yellow-900 py-3 rounded-xl font-bold shadow-lg active:scale-95">Salir</button>
                      </div>
                   </div>
                </div>
             )}
          </div>
        )}

        {/* ... (Map and Game Views logic remains consistent) ... */}
        {view === 'MAP' && (
          <div className="flex flex-col items-center py-8 animate-slide-up relative min-h-full">
             <div className="flex justify-between items-center w-full px-4 mb-4 z-10 sticky top-0 bg-white/0">
                <div className="bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-gray-100">
                    <h2 className="text-lg font-black text-gray-800 flex items-center gap-2"><MapIcon size={18} className="text-blue-500"/> Senda de Fe</h2>
                </div>
                <button onClick={() => setShowTutorial(true)} className="bg-white/80 backdrop-blur-md p-2 rounded-full text-blue-500 font-bold text-xs shadow-sm border border-gray-100 hover:scale-105 transition-transform"><HelpCircle size={20}/></button>
             </div>
             
             {/* Fondo Decorativo Dinámico */}
             <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-10 left-10 text-yellow-400 opacity-20 animate-bounce-slow"><Sun size={80}/></div>
                <div className="absolute top-40 right-10 text-blue-200 opacity-30"><Cloud size={60}/></div>
                <div className="absolute top-[40%] left-5 text-amber-200 opacity-20"><Mountain size={120}/></div>
                <div className="absolute bottom-20 right-5 text-purple-200 opacity-20"><Moon size={60}/></div>
             </div>

             <div className="relative w-full max-w-sm px-4 z-10 pb-16">
                {/* SVG Path Connecting Nodes */}
                <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-0" style={{ overflow: 'visible' }}>
                  <path
                    d={GAME_DATA.map((_, i) => {
                      const y = i * 140 + 60;
                      const xPercent = 50 + 35 * Math.sin(i * 1.5); 
                      return `${i === 0 ? 'M' : 'L'} ${xPercent}% ${y}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#cbd5e1"
                    strokeWidth="6"
                    strokeDasharray="12 12"
                    strokeLinecap="round"
                    className="opacity-50"
                  />
                </svg>

                {GAME_DATA.map((book, idx) => {
                  const prevBook = idx > 0 ? GAME_DATA[idx-1] : null;
                  const isUnlocked = idx === 0 || (!!prevBook && prevBook.levels.every(l => user.completedLevels.includes(l.id)));
                  const isCompleted = book.levels.every(l => user.completedLevels.includes(l.id));
                  const completedCount = book.levels.filter(l => user.completedLevels.includes(l.id)).length;
                  
                  const yPos = idx * 140;
                  const xOffset = 35 * Math.sin(idx * 1.5); 
                  
                  let DecorIcon = Book;
                  if (idx === 0) DecorIcon = Cloud;
                  if (idx === 1) DecorIcon = Mountain;
                  if (idx === 2) DecorIcon = Crown;
                  if (idx === 3) DecorIcon = Music;
                  if (idx === 4) DecorIcon = Scroll;
                  if (idx === 5) DecorIcon = Cross;
                  if (idx === 6) DecorIcon = Flame;
                  if (idx === 7) DecorIcon = Mail;
                  if (idx === 8) DecorIcon = Star;

                  return (
                    <div 
                      key={book.bookId} 
                      className="absolute w-full flex justify-center"
                      style={{ 
                        top: `${yPos}px`, 
                        transform: `translateX(${xOffset}%)` 
                      }}
                    >
                       <div 
                          className={`
                            relative w-28 h-28 rounded-full flex flex-col items-center justify-center text-center p-2 shadow-2xl border-4 transition-all duration-300 transform active:scale-95 cursor-pointer z-10
                            ${isUnlocked 
                               ? `bg-gradient-to-br ${book.color} border-white text-white scale-100 hover:scale-105` 
                               : 'bg-slate-100 border-slate-200 text-gray-300 grayscale scale-95'}
                          `}
                          onClick={() => {
                             if(isUnlocked) {
                               const next = book.levels.find(l => !user.completedLevels.includes(l.id));
                               startGame(next || book.levels[0]);
                             } else {
                               playSfx('error');
                               setShake(true);
                               setTimeout(() => setShake(false), 300);
                               const prevTitle = prevBook ? prevBook.title.split(':')[0] : "el libro anterior";
                               showToast(`Completa ${prevTitle} primero.`, 'error');
                             }
                          }}
                       >
                          <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                             <DecorIcon size={60} fill="currentColor" />
                          </div>

                          <div className="relative z-10 flex flex-col items-center">
                            {isCompleted ? <Star size={32} className="fill-yellow-300 text-yellow-300 drop-shadow-sm mb-1 animate-pulse"/> : 
                             !isUnlocked ? <Lock size={24} className="mb-1"/> : <span className="text-3xl font-black mb-0 drop-shadow-md">{idx + 1}</span>}
                            
                            <span className="text-[9px] font-black uppercase leading-tight max-w-[80px] drop-shadow-sm">{book.title.split(':')[0]}</span>
                          </div>
                          
                          {isUnlocked && (
                            <div className="absolute -bottom-3 bg-white text-gray-800 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md border border-gray-100 flex items-center gap-1">
                               <span>{completedCount}/{book.levels.length}</span>
                            </div>
                          )}
                       </div>
                    </div>
                  )
                })}
                
                <div style={{ height: `${GAME_DATA.length * 140 + 100}px` }}></div>
             </div>
          </div>
        )}

        {view === 'GAME' && currentLevel && (
          <div className="flex flex-col min-h-full items-center animate-zoom-in p-4 sm:p-6">
             <div className="mb-6 sm:mb-8 text-center w-full max-w-sm">
               <div className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-black tracking-widest uppercase mb-4">
                 NIVEL {currentLevel.id}
               </div>
               
               <div className="bg-white rounded-[2rem] p-6 sm:p-8 shadow-xl border-b-8 border-blue-50 w-full text-center relative group">
                 <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white p-3 rounded-full border-4 border-white shadow-lg group-hover:scale-110 transition-transform">
                   <Lightbulb size={24} className="fill-white"/>
                 </div>
                 <p className="text-lg sm:text-xl font-bold text-gray-700 mt-4 leading-relaxed tracking-tight">"{currentLevel.clue}"</p>
               </div>
             </div>

             <div className={`flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-6 sm:mb-8 transition-transform ${shake ? 'animate-shake' : ''}`}>
               {Array.from({ length: currentLevel.answer.length }).map((_, i) => (
                 <div key={i} className={`w-10 h-12 sm:w-12 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center text-lg sm:text-xl font-black shadow-sm transition-all duration-300 border-b-4
                    ${status === 'won' 
                      ? 'bg-green-500 text-white border-green-700 scale-110 -translate-y-2' 
                      : guess[i] 
                        ? 'bg-blue-500 text-white border-blue-700 transform -translate-y-1' 
                        : 'bg-white text-gray-400 border-gray-200'}
                 `}>
                   {guess[i]}
                 </div>
               ))}
             </div>

             {status === 'playing' && (
               <button 
                  onClick={buyHint} 
                  disabled={user.coins < 30} 
                  className={`flex items-center gap-2 px-6 py-4 rounded-2xl text-xs font-black tracking-wide transition-all active:scale-95 mb-auto shadow-sm border-2
                    ${user.coins >= 30 
                       ? 'bg-white text-blue-600 border-blue-100 hover:bg-blue-50 hover:shadow-md' 
                       : 'bg-gray-100 text-gray-400 border-transparent cursor-not-allowed opacity-70'}
                  `}
               >
                 <Zap size={16} className={user.coins >= 30 ? "fill-blue-500 text-blue-500" : ""}/> 
                 <span>REVELAR LETRA</span>
                 <span className="bg-yellow-100 text-yellow-700 px-1.5 py-0.5 rounded text-[10px]">30</span>
               </button>
             )}

             <div className="w-full mt-auto max-w-sm">
                {status === 'won' ? (
                  <div className="bg-white p-8 rounded-[2rem] shadow-2xl border-2 border-green-100 text-center animate-slide-up relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-green-400"></div>
                    <div className="inline-block p-4 bg-green-50 rounded-full mb-4 animate-bounce">
                       <CheckCircle className="text-green-500" size={48}/>
                    </div>
                    <h2 className="text-3xl font-black text-gray-800 mb-2">¡Correcto!</h2>
                    
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mb-6">
                        <p className="text-blue-700 font-serif italic text-lg leading-snug">"{currentLevel.verse}"</p>
                    </div>

                    <button onClick={() => {
                        const book = GAME_DATA.find(b => b.levels.find(l => l.id === currentLevel.id));
                        if (book) {
                          const next = book.levels.find(l => l.id === currentLevel.id + 1);
                          if(next) startGame(next);
                          else setView('MAP');
                        } else {
                          setView('MAP');
                        }
                    }} className="w-full bg-blue-600 text-white py-4 rounded-xl font-black text-lg shadow-lg shadow-blue-200 active:scale-95 transition-transform flex items-center justify-center gap-2 group">
                      SIGUIENTE NIVEL <ArrowRight className="group-hover:translate-x-1 transition-transform"/>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1.5 sm:space-y-2 select-none pb-6">
                    {["QWERTYUIOP", "ASDFGHJKLÑ", "ZXCVBNM"].map((row, r) => (
                      <div key={r} className="flex justify-center gap-1 sm:gap-1.5">
                        {row.split("").map(char => (
                          <button 
                            key={char} 
                            onClick={() => handleKey(char)}
                            className="flex-1 h-11 sm:h-12 bg-white rounded-xl shadow-[0_2px_0_0_rgba(0,0,0,0.1)] border border-b-4 border-gray-200 text-gray-600 font-bold text-base sm:text-lg active:bg-gray-50 active:translate-y-1 active:border-b-0 active:shadow-none transition-all hover:bg-gray-50"
                          >
                            {char}
                          </button>
                        ))}
                        {r === 2 && (
                          <button onClick={handleBackspace} className="w-12 sm:w-14 h-11 sm:h-12 bg-rose-50 rounded-xl shadow-[0_2px_0_0_rgba(0,0,0,0.1)] border border-b-4 border-rose-200 text-rose-400 flex items-center justify-center active:translate-y-1 active:border-b-0 active:shadow-none transition-all hover:bg-rose-100">⌫</button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
             </div>
          </div>
        )}
      </div>

      <BottomNav currentView={view} setView={setView} />
    </div>
  );
}