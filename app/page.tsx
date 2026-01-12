"use client";
import React, { useState, useRef } from 'react';
import { 
  Users, Sparkles, Dices, Crown, Trash2, 
  UserPlus, Target, MousePointer2, RefreshCcw
} from 'lucide-react';

// Типтерді анықтаймыз
interface Group {
  id: number;
  title: string;
  items: string[];
  leader: string;
}

interface Asyk {
  id: number;
  name: string;
  group: number;
  isOpened: boolean;
  isKhan: boolean;
}

export default function UltimateAsykDivider() {
  const [students, setStudents] = useState('');
  const [groupCount, setGroupCount] = useState(2);
  const [method, setMethod] = useState<'khan' | 'random'>('khan'); 
  const [asyks, setAsyks] = useState<Asyk[]>([]);
  const [result, setResult] = useState<Group[]>([]);
  const [isGameStarted, setIsGameStarted] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const divideGroups = () => {
    const list = students.split('\n').filter(s => s.trim() !== '');
    if (list.length === 0) return;

    const shuffled = [...list].sort(() => Math.random() - 0.5);
    
    if (method === 'random') {
      const groups: Group[] = Array.from({ length: groupCount }, (_, i) => ({
        id: i, title: `${i + 1}-топ`, items: [], leader: ""
      }));
      shuffled.forEach((name, i) => groups[i % groupCount].items.push(name));
      setResult(groups);
      setIsGameStarted(false);
    } else {
      const khanTrack: Record<number, boolean> = {};
      const newAsyks: Asyk[] = shuffled.map((name, i) => {
        const groupNum = (i % groupCount) + 1;
        let isKhan = false;
        if (!khanTrack[groupNum]) {
          isKhan = true;
          khanTrack[groupNum] = true;
        }
        return {
          id: i,
          name: name,
          group: groupNum,
          isOpened: false,
          isKhan: isKhan
        };
      });

      setAsyks(newAsyks);
      setIsGameStarted(true);
      setResult([]);
    }
  };

  const openAsyk = (id: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
    setAsyks(prev => prev.map(a => a.id === id ? { ...a, isOpened: true } : a));
  };

  const AsykIcon = () => (
    <svg width="65" height="65" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md">
      <path d="M25 45C25 35 35 25 50 25C65 25 75 35 75 50C75 65 65 80 50 80C35 80 25 70 25 55V45Z" fill="#F3F4F6" />
      <path d="M30 40C30 35 40 30 50 30C60 30 70 35 70 45" stroke="#D1D5DB" strokeWidth="3" strokeLinecap="round"/>
      <path d="M45 25V80" stroke="#E5E7EB" strokeWidth="2" strokeDasharray="2 2"/>
      <path d="M25 55C25 65 35 75 50 75C65 75 75 65 75 55" stroke="#D1D5DB" strokeWidth="2" strokeLinecap="round"/>
      <ellipse cx="50" cy="52" rx="12" ry="18" fill="#E5E7EB" opacity="0.6"/>
    </svg>
  );

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#003B46] p-4 md:p-8">
      {/* Асық дыбысы: Қысқа әрі нақты қағыс */}
      <audio ref={audioRef} src="https://www.soundjay.com/buttons/sounds/button-20.mp3" preload="auto" />

      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-10">
          <div className="inline-block relative">
            <div className="absolute -inset-4 bg-[#FFD700] rounded-full blur-xl opacity-20"></div>
            <div className="relative bg-white border-4 border-[#FFD700] p-4 rounded-full shadow-lg">
              <Target size={40} className="text-[#00AFCA]" />
            </div>
          </div>
          <h1 className="text-4xl font-black mt-6 tracking-tighter uppercase">AsyqPen</h1>
          <p className="text-[#00AFCA] font-black text-[10px] uppercase tracking-[0.4em] mt-2 italic font-mono">Асық атпай, топқа бөлінбес</p>
        </header>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Баптаулар панелі */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-slate-100">
              <label className="flex items-center gap-2 font-black text-[10px] uppercase text-slate-400 mb-3 tracking-widest">
                <UserPlus size={14} /> Оқушылар тізімі
              </label>
              <textarea 
                className="w-full h-48 p-5 bg-slate-50 rounded-[2rem] outline-none border-2 border-transparent focus:border-[#00AFCA] font-bold text-sm shadow-inner transition-all"
                placeholder="Әр есімді жаңа жолға жазыңыз..."
                value={students}
                onChange={(e) => setStudents(e.target.value)}
              />

              <div className="mt-6 space-y-4">
                <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Топ саны</span>
                  <div className="flex items-center gap-4">
                    <button onClick={() => setGroupCount(Math.max(2, groupCount-1))} className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow text-[#00AFCA] font-black hover:bg-[#00AFCA] hover:text-white transition-all">-</button>
                    <span className="font-black text-lg">{groupCount}</span>
                    <button onClick={() => setGroupCount(groupCount+1)} className="w-8 h-8 flex items-center justify-center bg-white rounded-full shadow text-[#00AFCA] font-black hover:bg-[#00AFCA] hover:text-white transition-all">+</button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => setMethod('khan')}
                    className={`p-4 rounded-2xl font-black text-[10px] uppercase flex flex-col items-center gap-2 transition-all border-2 ${method === 'khan' ? 'border-[#FFD700] bg-yellow-50 text-yellow-700 shadow-md' : 'border-slate-50 text-slate-400 hover:bg-slate-50'}`}
                  >
                    <Crown size={20} /> Хан талапай
                  </button>
                  <button 
                    onClick={() => setMethod('random')}
                    className={`p-4 rounded-2xl font-black text-[10px] uppercase flex flex-col items-center gap-2 transition-all border-2 ${method === 'random' ? 'border-[#00AFCA] bg-blue-50 text-[#00AFCA] shadow-md' : 'border-slate-50 text-slate-400 hover:bg-slate-50'}`}
                  >
                    <Dices size={20} /> Рандом
                  </button>
                </div>

                <button 
                  onClick={divideGroups}
                  className="w-full bg-[#00AFCA] text-white py-5 rounded-3xl font-black uppercase tracking-widest shadow-xl shadow-blue-100 flex items-center justify-center gap-3 active:scale-95 hover:bg-[#008ba1] transition-all"
                >
                  <Sparkles size={20} /> Ойынды бастау
                </button>
              </div>
            </div>
          </div>

          {/* Ойын алаңы */}
          <div className="lg:col-span-8">
            {isGameStarted && method === 'khan' ? (
              <div className="bg-white p-8 rounded-[3.5rem] shadow-2xl border-2 border-slate-50 min-h-[500px] relative">
                <div className="flex justify-between items-center mb-8 border-b pb-4">
                  <h3 className="font-black text-[#00AFCA] uppercase text-xs tracking-widest flex items-center gap-2">
                    <MousePointer2 size={16} /> Асықты шертіңіз
                  </h3>
                  <div className="text-[10px] font-black bg-slate-100 px-4 py-1 rounded-full uppercase">
                    Ашылды: {asyks.filter(a => a.isOpened).length} / {asyks.length}
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 justify-center">
                  {asyks.map((asyk) => (
                    <div 
                      key={asyk.id}
                      onClick={() => !asyk.isOpened && openAsyk(asyk.id)}
                      className="relative w-28 h-28 cursor-pointer"
                    >
                      {!asyk.isOpened ? (
                        <div className="absolute inset-0 bg-[#F3F6F9] rounded-[2rem] border-b-[6px] border-slate-300 flex flex-col items-center justify-center shadow-lg transition-transform hover:scale-110 active:scale-95 group">
                           <AsykIcon />
                           <span className="text-[8px] font-black text-slate-400 mt-1 uppercase">Талапай!</span>
                        </div>
                      ) : (
                        <div className={`absolute inset-0 rounded-[2.5rem] p-3 flex flex-col items-center justify-center text-center shadow-2xl animate-in zoom-in-75 duration-300 border-2 ${asyk.isKhan ? 'bg-gradient-to-br from-[#FFD700] to-[#E6B800] text-white border-[#FFD700] ring-4 ring-yellow-100' : 'bg-white border-[#00AFCA] text-[#003B46]'}`}>
                          {asyk.isKhan && <Crown size={14} className="mb-1 drop-shadow-sm" />}
                          <span className="font-black text-[11px] leading-tight uppercase tracking-tight">{asyk.name}</span>
                          <div className="my-1.5 h-[1px] w-8 bg-current opacity-25"></div>
                          <span className="text-[9px] font-bold uppercase tracking-tighter">{asyk.group}-топ</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {asyks.every(a => a.isOpened) && (
                  <div className="mt-12 flex justify-center">
                    <button onClick={() => setIsGameStarted(false)} className="flex items-center gap-2 bg-slate-900 text-white px-10 py-4 rounded-full font-black text-xs uppercase tracking-[0.2em] shadow-2xl hover:bg-black transition-all">
                      <RefreshCcw size={16} /> Нәтижені бекіту
                    </button>
                  </div>
                )}
              </div>
            ) : result.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-4 animate-in fade-in zoom-in-95 duration-500">
                {result.map((group, i) => (
                  <div key={i} className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100 relative group overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-[#00AFCA]"></div>
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="font-black text-xl text-slate-800 tracking-tight">{group.title}</h3>
                      <Users size={18} className="text-slate-200" />
                    </div>
                    <div className="space-y-2">
                      {group.items.map((name, idx) => (
                        <div key={idx} className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl font-bold text-sm text-slate-600">
                           <div className="w-1.5 h-1.5 rounded-full bg-[#00AFCA]"></div>
                           {name}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center bg-white rounded-[4rem] border-4 border-dashed border-slate-100 p-10 text-center">
                 <div className="p-8 bg-slate-50 rounded-full mb-6">
                    <Users size={60} className="text-slate-100" />
                 </div>
                 <h2 className="text-2xl font-black text-slate-300 uppercase tracking-widest">Топтарды күтуде...</h2>
                 <p className="text-slate-300 text-xs mt-4 max-w-xs leading-relaxed italic font-medium">
                   "Тізімді толтырып, асықтарды шашыңыз. Әділ бөлу – ұстазға парыз."
                 </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}