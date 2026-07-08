import { useState, useRef, useEffect } from 'react';
import { Bot, User, Globe2, Loader2, Sparkles, BookOpen, Send, Undo2, Home, Plane, Building, Utensils } from 'lucide-react';
import { GameResponse, Scenario } from './types';
import { MOCK_SCENARIOS, evaluateUserAnswer } from './mockData';

import airportImg from './assets/images/airport_scene_1783487351061.jpg';
import hotelImg from './assets/images/hotel_scene_1783487365229.jpg';
import restaurantImg from './assets/images/restaurant_pov_waiter_1783490887884.jpg';
import shoppingImg from './assets/images/shopping_pov_1_1783491791506.jpg';
import taxiImg from './assets/images/taxi_pov_1_1783491804576.jpg';

const getSceneImage = (category: string) => {
  switch (category) {
    case 'airport': return airportImg;
    case 'hotel': return hotelImg;
    case 'restaurant': return restaurantImg;
    case 'shopping': return shoppingImg;
    case 'taxi': return taxiImg;
    default: return airportImg;
  }
};

type UIChatItem = 
  | { type: 'user'; content: string; id: string }
  | { type: 'model_response'; data: GameResponse; id: string };

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

const UserBubble = ({ content }: { content: string }) => (
  <div className="flex w-full justify-end">
    <div className="flex max-w-[85%] sm:max-w-[75%] flex-row-reverse items-start gap-3">
      <div className="shrink-0 w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center shadow-sm">
        <User className="w-5 h-5 text-indigo-600" />
      </div>
      <div className="p-4 rounded-2xl shadow-sm bg-indigo-600 text-white rounded-tr-none">
        <p className="whitespace-pre-wrap">{content}</p>
      </div>
    </div>
  </div>
);

const ModelEvaluationBubble = ({ data, userAnswer, language }: { data: GameResponse, userAnswer: string, language: 'en' | 'ja' }) => {
  if (!data.evaluation) return null;
  return (
    <div className="flex flex-col w-full h-full animate-in fade-in zoom-in-95 duration-500 bg-white">
      <div className="w-full h-full flex flex-col overflow-hidden">
        <div className="p-4 sm:p-6 bg-slate-50 border-b border-slate-200 shrink-0">
          <h3 className="font-bold text-indigo-700 flex items-center gap-2 text-lg sm:text-xl">
            <Sparkles className="w-5 h-5 text-amber-500" /> AI Evaluation
          </h3>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="mb-4 sm:mb-6">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Your Answer</p>
            <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-lg text-indigo-900 font-medium text-lg">
              {userAnswer}
            </div>
          </div>
          
          <div className="p-3 sm:p-4 bg-slate-50 rounded-xl border border-slate-100 mb-4 sm:mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="shrink-0">
               <span className="inline-block px-4 py-2 bg-emerald-100 text-emerald-800 font-bold rounded-full text-base border border-emerald-200 shadow-sm">
                Score: {data.evaluation.score} / 10
              </span>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">NPC Reaction</p>
              <p className="text-slate-700 font-medium italic">"{data.evaluation.npc_reaction}"</p>
            </div>
          </div>

          <p className="mb-6 text-sm sm:text-base leading-relaxed text-slate-700">
            {language === 'en' && data.evaluation.explanation_en ? data.evaluation.explanation_en : data.evaluation.explanation}
          </p>
          
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl">
               <h4 className="font-semibold text-slate-800 mb-3 text-sm flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-indigo-500" /> Alternative Phrases
               </h4>
               <ul className="space-y-3 text-sm">
                  {data.evaluation.alternative_phrases.map((alt, i) => (
                    <li key={i} className="flex flex-col gap-1">
                      <span className="font-bold text-indigo-700">{alt.phrase}</span>
                      <span className="text-slate-500 text-xs leading-relaxed">
                        {language === 'en' && alt.nuance_en ? alt.nuance_en : alt.nuance}
                      </span>
                    </li>
                  ))}
               </ul>
            </div>
            <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex flex-col">
              <h4 className="font-semibold text-amber-800 mb-2 flex items-center gap-2 text-sm">
                <Globe2 className="w-4 h-4" /> Cultural Note
              </h4>
              <p className="text-amber-900 leading-relaxed text-sm flex-1">
                {language === 'en' && data.evaluation.cultural_note_en ? data.evaluation.cultural_note_en : data.evaluation.cultural_note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ModelScenarioBubble = ({ data, category, language }: { data: GameResponse, category: string, language: 'en' | 'ja' }) => {
  return (
    <div className="relative flex flex-col w-full h-full animate-in fade-in zoom-in-95 duration-500 overflow-hidden bg-slate-950">
      <div className="relative w-full flex-1 min-h-[150px] flex items-center justify-center">
        <img src={getSceneImage(category)} alt="Scene" className="absolute inset-0 w-full h-full object-contain object-center" />
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 w-full bg-slate-900/80 backdrop-blur-md p-2 sm:p-3 text-white border-t border-slate-700/50 shadow-[0_-4px_15px_rgba(0,0,0,0.3)]">
        <h3 className="font-bold text-amber-400 mb-1 text-xs sm:text-sm flex items-center gap-1.5 uppercase tracking-wider drop-shadow-sm">
          <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> {data.next_scenario.npc_role || "NPC"}
        </h3>
        <p className="text-base sm:text-lg md:text-xl font-medium mb-1.5 sm:mb-2 text-slate-50 leading-snug drop-shadow-md">"{data.next_scenario.npc_dialogue}"</p>
        <div className="text-xs sm:text-sm text-slate-200 leading-relaxed border-t border-slate-600/50 pt-1.5 sm:pt-2 drop-shadow-sm">
          {language === 'en' && data.next_scenario.description_en ? data.next_scenario.description_en : data.next_scenario.description}
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [currentGameState, setCurrentGameState] = useState<GameResponse | null>(null);
  const [lastUserAnswer, setLastUserAnswer] = useState<string>('');
  const [viewingEvaluation, setViewingEvaluation] = useState(false);
  
  const [isLoading, setIsLoading] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [currentScenario, setCurrentScenario] = useState<Scenario | null>(null);
  const [availableWords, setAvailableWords] = useState<{id: number, word: string}[]>([]);
  const [selectedWords, setSelectedWords] = useState<{id: number, word: string}[]>([]);
  const [language, setLanguage] = useState<'en' | 'ja'>('ja');
  const [gameMode, setGameMode] = useState<'scramble' | 'free'>('scramble');
  const [category, setCategory] = useState<string>('airport');
  const [freeInput, setFreeInput] = useState('');



  const setupScenario = (scenario: Scenario) => {
    setCurrentScenario(scenario);
    const words = scenario.target_sentence.trim().split(/\s+/).map((word, i) => ({ id: i, word }));
    setAvailableWords(shuffleArray(words));
    setSelectedWords([]);
    setFreeInput('');
  };

  const handleReturnToTitle = () => {
    setIsStarted(false);
    setCurrentGameState(null);
    setLastUserAnswer('');
    setViewingEvaluation(false);
    setCurrentScenario(null);
    setCurrentScenarioIndex(0);
    setFreeInput('');
  };

  const startGame = async () => {
    setIsStarted(true);
    setIsLoading(true);
    
    setTimeout(() => {
      const scenarios = MOCK_SCENARIOS[category] || MOCK_SCENARIOS['airport'];
      const firstScenario = scenarios[0].scenario;
      
      const gameData: GameResponse = {
        evaluation: null,
        next_scenario: firstScenario
      };
      
      setCurrentScenarioIndex(0);
      setCurrentGameState(gameData);
      setLastUserAnswer('');
      setViewingEvaluation(false);
      
      setupScenario(firstScenario);
      setIsLoading(false);
    }, 600);
  };

  const handleWordSelect = (wordObj: {id: number, word: string}) => {
    setAvailableWords(availableWords.filter(w => w.id !== wordObj.id));
    setSelectedWords([...selectedWords, wordObj]);
  };

  const handleWordDeselect = (wordObj: {id: number, word: string}) => {
    setSelectedWords(selectedWords.filter(w => w.id !== wordObj.id));
    setAvailableWords([...availableWords, wordObj]);
  };

  const handleReset = () => {
    setAvailableWords([...availableWords, ...selectedWords]);
    setSelectedWords([]);
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (isLoading) return;

    let constructedSentence = '';
    if (gameMode === 'scramble') {
      if (selectedWords.length === 0) return;
      constructedSentence = selectedWords.map(w => w.word).join(' ');
    } else {
      if (!freeInput.trim()) return;
      constructedSentence = freeInput.trim();
    }
    
    setLastUserAnswer(constructedSentence);
    
    const scenarios = MOCK_SCENARIOS[category] || MOCK_SCENARIOS['airport'];
    const currentMockData = scenarios[currentScenarioIndex];
    
    setCurrentScenario(null);
    setIsLoading(true);

    setTimeout(() => {
      let evaluation = null;
      if (currentMockData) {
        evaluation = evaluateUserAnswer(constructedSentence, currentMockData);
      }
      
      const nextIndex = currentScenarioIndex + 1;
      let nextScenarioData;
      
      if (nextIndex < scenarios.length) {
        nextScenarioData = scenarios[nextIndex].scenario;
        setCurrentScenarioIndex(nextIndex);
      } else {
        nextScenarioData = {
          npc_role: "System",
          npc_dialogue: "Congratulations! You have completed all scenarios.",
          description: "このカテゴリーのシナリオをすべてクリアしました！タイトルに戻って別のカテゴリーに挑戦してみてください。",
          description_en: "You have completed all scenarios in this category! Return to the title and try another one.",
          target_sentence: "I want to try again."
        };
      }

      const gameData: GameResponse = {
        evaluation: evaluation,
        next_scenario: nextScenarioData
      };
      
      setCurrentGameState(gameData);
      
      if (evaluation) {
        setViewingEvaluation(true);
      } else {
        setupScenario(nextScenarioData);
      }
      setIsLoading(false);
    }, 800);
  };

  const handleNextScenario = () => {
    setViewingEvaluation(false);
    if (currentGameState) {
      setupScenario(currentGameState.next_scenario);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 text-slate-800 font-sans">
      <header className="bg-indigo-600 text-white shadow-md p-4 flex items-center justify-between shrink-0 relative">
        {isStarted && (
          <button 
            onClick={handleReturnToTitle}
            className="absolute left-4 p-2 bg-indigo-500 hover:bg-indigo-700 rounded-full transition-colors flex items-center justify-center text-sm font-medium gap-1"
            title="Return to Title"
          >
            <Home className="w-5 h-5" />
            <span className="hidden sm:inline">Title</span>
          </button>
        )}
        <div className="flex items-center justify-center w-full">
          <Globe2 className="w-6 h-6 mr-3" />
          <h1 className="text-xl font-bold tracking-wider">Phrase Master</h1>
        </div>
      </header>

      <main className={`flex-1 overflow-hidden w-full max-w-full mx-auto flex flex-col relative ${!isStarted ? 'p-4 sm:p-6' : ''}`}>
        {!isStarted ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4 animate-in fade-in duration-700">
            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
              <Sparkles className="w-10 h-10 text-indigo-600" />
            </div>
            <h2 className="text-2xl font-bold mb-4 text-slate-800">English Travel Simulator</h2>
            <p className="text-slate-600 mb-6 max-w-lg leading-relaxed">
              Handle common travel situations in English! Construct the perfect sentence by scrambling words. 
              The AI will grade you and teach you valuable cultural tips.
            </p>

            <div className="flex flex-col gap-6 mb-8 w-full max-w-md">
              <div className="flex flex-col items-center gap-2 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 w-full">
                <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Category / シーン</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 w-full">
                  <button
                    onClick={() => setCategory('airport')}
                    className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${
                      category === 'airport' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-indigo-300'
                    }`}
                  >
                    <Plane className="w-5 h-5 sm:w-6 sm:h-6" />
                    <span className="text-xs sm:text-sm font-medium">{language === 'ja' ? '空港' : 'Airport'}</span>
                  </button>
                  <button
                    onClick={() => setCategory('hotel')}
                    className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${
                      category === 'hotel' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-indigo-300'
                    }`}
                  >
                    <Building className="w-5 h-5 sm:w-6 sm:h-6" />
                    <span className="text-xs sm:text-sm font-medium">{language === 'ja' ? 'ホテル' : 'Hotel'}</span>
                  </button>
                  <button
                    onClick={() => setCategory('restaurant')}
                    className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${
                      category === 'restaurant' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-indigo-300'
                    }`}
                  >
                    <Utensils className="w-5 h-5 sm:w-6 sm:h-6" />
                    <span className="text-xs sm:text-sm font-medium">{language === 'ja' ? 'レストラン' : 'Restaurant'}</span>
                  </button>
                  <button
                    onClick={() => setCategory('shopping')}
                    className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${
                      category === 'shopping' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-indigo-300'
                    }`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shopping-bag w-5 h-5 sm:w-6 sm:h-6"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                    <span className="text-xs sm:text-sm font-medium">{language === 'ja' ? '買い物' : 'Shopping'}</span>
                  </button>
                  <button
                    onClick={() => setCategory('taxi')}
                    className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${
                      category === 'taxi' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-indigo-300'
                    }`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-car w-5 h-5 sm:w-6 sm:h-6"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>
                    <span className="text-xs sm:text-sm font-medium">{language === 'ja' ? 'タクシー' : 'Taxi'}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 w-full">
                <div className="flex flex-col items-center gap-2 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex-1 w-full">
                  <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Language / 言語</span>
                  <div className="flex bg-slate-100 p-1 rounded-full w-full">
                    <button
                      onClick={() => setLanguage('en')}
                      className={`flex-1 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        language === 'en' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      English
                    </button>
                    <button
                      onClick={() => setLanguage('ja')}
                      className={`flex-1 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        language === 'ja' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      日本語
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-2 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex-1 w-full">
                  <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide">Mode / モード</span>
                  <div className="flex bg-slate-100 p-1 rounded-full w-full">
                    <button
                      onClick={() => setGameMode('scramble')}
                      className={`flex-1 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        gameMode === 'scramble' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      Scramble
                    </button>
                    <button
                      onClick={() => setGameMode('free')}
                      className={`flex-1 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        gameMode === 'free' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      Free Text
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={startGame}
              className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-full shadow-lg hover:bg-indigo-700 hover:shadow-xl transition-all active:scale-95 flex items-center gap-2"
            >
              <BookOpen className="w-5 h-5" />
              {language === 'ja' ? 'ゲームを始める' : 'Start Learning'}
            </button>
          </div>
        ) : (
          <div className="w-full flex-1 flex flex-col items-center justify-center h-full">
             {viewingEvaluation && currentGameState ? (
                <ModelEvaluationBubble data={currentGameState} userAnswer={lastUserAnswer} language={language} />
             ) : currentGameState ? (
                <ModelScenarioBubble data={currentGameState} category={category} language={language} />
             ) : null}
             
            {isLoading && (
               <div className="absolute inset-0 bg-slate-50/80 flex flex-col items-center justify-center z-50 backdrop-blur-sm animate-in fade-in">
                 <Loader2 className="w-10 h-10 animate-spin text-indigo-600 mb-3" />
                 <span className="text-sm font-semibold text-slate-700 tracking-wider uppercase">Loading...</span>
               </div>
            )}
          </div>
        )}
      </main>

      {isStarted && (
        <footer className="bg-white border-t border-slate-200 p-1.5 sm:p-2 shrink-0 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-10">
          <div className="max-w-full mx-auto px-1 sm:px-2">
            {viewingEvaluation ? (
              <div className="flex justify-center p-1">
                <button
                  onClick={handleNextScenario}
                  className="flex items-center justify-center gap-2 px-6 py-2 bg-indigo-600 text-white font-semibold rounded-full shadow-md hover:bg-indigo-700 transition-colors active:scale-95 w-full max-w-md text-sm"
                >
                  Next Scenario <Plane className="w-4 h-4" />
                </button>
              </div>
            ) : currentScenario?.npc_role === 'System' ? (
              <div className="flex justify-center p-1">
                <button
                  onClick={handleReturnToTitle}
                  className="flex items-center justify-center gap-2 px-6 py-2 bg-indigo-600 text-white font-semibold rounded-full shadow-md hover:bg-indigo-700 transition-colors active:scale-95 w-full max-w-md text-sm"
                >
                  Return to Title <Home className="w-4 h-4" />
                </button>
              </div>
            ) : currentScenario ? (
              <div className="flex flex-col gap-1.5 sm:gap-2">
                <div className="flex flex-col gap-1">
                  <div className="text-[10px] font-semibold text-slate-500 uppercase hidden sm:block">Construct your answer:</div>
                  
                  {gameMode === 'scramble' ? (
                    <>
                      <div className="min-h-[44px] p-2 bg-slate-50 border-2 border-dashed border-slate-300 rounded-lg flex flex-wrap gap-2 items-center">
                        {selectedWords.length === 0 ? (
                          <span className="text-slate-400 italic text-xs sm:text-sm px-2">Tap words below to build a sentence...</span>
                        ) : (
                          selectedWords.map((w) => (
                            <button
                              key={w.id}
                              onClick={() => handleWordDeselect(w)}
                              className="px-3 py-1.5 sm:px-4 sm:py-2 bg-indigo-600 text-white rounded-md shadow-sm hover:bg-indigo-700 transition-colors active:scale-95 text-sm sm:text-base font-medium animate-in zoom-in duration-200 leading-tight"
                            >
                              {w.word}
                            </button>
                          ))
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2 justify-center py-1">
                        {availableWords.map((w) => (
                          <button
                            key={w.id}
                            onClick={() => handleWordSelect(w)}
                            className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white border border-slate-300 text-slate-700 rounded-md shadow-sm hover:bg-slate-50 transition-colors active:scale-95 text-sm sm:text-base font-medium animate-in zoom-in duration-200 leading-tight"
                          >
                            {w.word}
                          </button>
                        ))}
                        {availableWords.length === 0 && selectedWords.length > 0 && (
                          <span className="text-sm text-emerald-600 font-medium self-center animate-in fade-in">
                            Ready!
                          </span>
                        )}
                      </div>
                    </>
                  ) : (
                    <form onSubmit={handleSubmit} className="flex gap-2">
                      <input
                        type="text"
                        value={freeInput}
                        onChange={(e) => setFreeInput(e.target.value)}
                        placeholder="Type your answer in English..."
                        disabled={isLoading}
                        className="flex-1 px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-colors disabled:opacity-50"
                      />
                    </form>
                  )}
                </div>
                
                <div className="flex justify-between items-center mt-0.5 border-t border-slate-100 pt-1.5">
                  {gameMode === 'scramble' ? (
                    <button
                      onClick={handleReset}
                      disabled={selectedWords.length === 0}
                      className="flex items-center gap-1 px-2 py-1 text-slate-600 hover:text-slate-800 disabled:opacity-50 transition-colors text-xs font-medium"
                    >
                      <Undo2 className="w-3.5 h-3.5" /> Reset
                    </button>
                  ) : (
                    <div></div> // Placeholder for spacing
                  )}
                  <button
                    onClick={() => handleSubmit()}
                    disabled={(gameMode === 'scramble' ? selectedWords.length === 0 : !freeInput.trim()) || isLoading}
                    className="flex items-center gap-1.5 px-4 py-1 bg-emerald-600 text-white font-semibold rounded-full shadow-md hover:bg-emerald-700 disabled:opacity-50 transition-colors active:scale-95 text-xs sm:text-sm"
                  >
                    Send <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center p-4 text-slate-500 italic">
                {isLoading ? "Please wait..." : "Loading next scenario..."}
              </div>
            )}
          </div>
        </footer>
      )}
    </div>
  );
}
