import React, { useState, useMemo } from 'react';
import { LESSONS, CATEGORY_COLORS } from '../constants';
import { Lesson } from '../types';

interface LessonsProps {
  completedLessons: string[];
  onComplete: (lessonId: string, points: number) => void;
}

const Lessons: React.FC<LessonsProps> = ({ completedLessons, onComplete }) => {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [quizActive, setQuizActive] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; show: boolean } | null>(null);

  const filteredLessons = useMemo(() => {
    return LESSONS.filter(lesson => 
      lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleLessonSelect = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    resetQuiz();
  };

  const resetQuiz = () => {
    setQuizActive(false);
    setCurrentQuestionIndex(0);
    setCorrectAnswers(0);
    setQuizFinished(false);
    setFeedback(null);
  };

  const handleAnswer = (optionIdx: number) => {
    if (!selectedLesson || feedback?.show) return;

    const isCorrect = optionIdx === selectedLesson.quiz[currentQuestionIndex].correctAnswer;
    if (isCorrect) setCorrectAnswers(prev => prev + 1);

    setFeedback({ isCorrect, show: true });

    setTimeout(() => {
      setFeedback(null);
      if (currentQuestionIndex < selectedLesson.quiz.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        finishQuiz();
      }
    }, 1200);
  };

  const finishQuiz = () => {
    setQuizFinished(true);
    const scorePercentage = (correctAnswers / selectedLesson!.quiz.length) * 100;
    
    if (scorePercentage >= 80 && !completedLessons.includes(selectedLesson!.id)) {
      onComplete(selectedLesson!.id, selectedLesson!.points);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1 space-y-6">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 mb-4 tracking-tight">Available Missions</h2>
          
          <div className="relative mb-6 group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="h-4 w-4 text-slate-400 group-focus-within:text-emerald-700 transition-colors" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search by title or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-emerald-800/5 focus:border-emerald-800/40 transition-all text-sm font-medium text-slate-700 shadow-sm"
            />
          </div>

          <div className="space-y-4">
            {filteredLessons.length > 0 ? (
              filteredLessons.map((lesson) => (
                <div 
                  key={lesson.id}
                  onClick={() => handleLessonSelect(lesson)}
                  className={`p-5 rounded-2xl border-2 transition-all cursor-pointer group hover:scale-[1.02] active:scale-95 ${
                    selectedLesson?.id === lesson.id 
                      ? 'bg-emerald-50/50 border-emerald-800 shadow-md shadow-emerald-900/5' 
                      : 'bg-white border-slate-100 hover:border-emerald-200 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${CATEGORY_COLORS[lesson.category as keyof typeof CATEGORY_COLORS]}`}>
                      {lesson.category}
                    </span>
                    {completedLessons.includes(lesson.id) && (
                      <div className="w-5 h-5 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-[10px] font-bold">
                        ✓
                      </div>
                    )}
                  </div>
                  <h3 className="font-bold text-slate-900 group-hover:text-emerald-900 transition-colors">{lesson.title}</h3>
                  <div className="flex items-center justify-between mt-3 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                    <span>{lesson.difficulty}</span>
                    <span className="bg-slate-50 px-2 py-1 rounded-lg text-slate-500">+{lesson.points} XP</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 px-4 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                <div className="text-3xl mb-3 opacity-50">🔍</div>
                <p className="text-slate-400 text-sm font-medium">No missions found matching your search.</p>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="mt-3 text-emerald-800 text-xs font-bold hover:underline"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-2">
        {selectedLesson ? (
          <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100 min-h-[500px] flex flex-col transition-all duration-300">
            {!quizActive ? (
              <div className="fade-in">
                <h2 className="text-4xl font-black text-slate-900 mb-8 tracking-tighter leading-tight">{selectedLesson.title}</h2>
                <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed text-lg flex-grow font-medium">
                  {selectedLesson.content.split('\n').map((para, i) => (
                    <p key={i} className="mb-6">{para}</p>
                  ))}
                </div>
                <div className="mt-10 pt-8 border-t border-slate-50">
                  <button 
                    onClick={() => setQuizActive(true)}
                    className="w-full bg-slate-900 hover:bg-emerald-900 text-white font-bold py-5 rounded-2xl shadow-xl shadow-slate-200 hover:shadow-emerald-900/20 transition-all flex items-center justify-center gap-3 group text-lg"
                  >
                    Launch Mastery Assessment
                    <span className="text-emerald-400 text-sm font-bold ml-2">(10 Questions)</span>
                  </button>
                </div>
              </div>
            ) : quizFinished ? (
              <div className="flex-grow flex flex-col items-center justify-center text-center space-y-6 py-12 fade-in">
                <div className={`w-24 h-24 rounded-[2rem] flex items-center justify-center text-5xl mb-4 shadow-inner ${correctAnswers >= 8 ? 'bg-emerald-50 text-emerald-700 animate-bounce' : 'bg-rose-50 text-rose-700'}`}>
                  {correctAnswers >= 8 ? '🏆' : '📚'}
                </div>
                <div>
                  <h3 className="text-3xl font-black text-slate-900 tracking-tight">
                    {correctAnswers >= 8 ? 'Mission Accomplished!' : 'Keep Learning, Explorer'}
                  </h3>
                  <p className="text-slate-500 mt-2 font-medium">
                    You scored <span className="font-bold text-slate-900">{correctAnswers} out of {selectedLesson.quiz.length}</span> correct.
                  </p>
                </div>
                {correctAnswers >= 8 ? (
                  <div className="bg-amber-50 text-amber-700 px-8 py-3 rounded-2xl font-black text-xl border border-amber-100 shadow-sm">
                    +{selectedLesson.points} XP Awarded
                  </div>
                ) : (
                  <p className="text-rose-600 font-bold text-sm">Need at least 8 correct answers to master this mission.</p>
                )}
                <button 
                  onClick={resetQuiz}
                  className="mt-8 text-emerald-800 font-bold hover:text-emerald-600 transition-colors uppercase tracking-widest text-xs"
                >
                  {correctAnswers >= 8 ? 'Master another quest' : 'Retake assessment'}
                </button>
              </div>
            ) : (
              <div className="flex-grow flex flex-col fade-in">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs uppercase tracking-[0.2em]">
                    <span className="w-2 h-2 bg-emerald-800 rounded-full"></span>
                    Verification Step {currentQuestionIndex + 1} of {selectedLesson.quiz.length}
                  </div>
                  <div className="w-32 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-emerald-800 h-full transition-all duration-300"
                      style={{ width: `${((currentQuestionIndex + 1) / selectedLesson.quiz.length) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex-grow">
                  <h3 className="text-2xl font-black text-slate-900 mb-10 tracking-tight leading-snug">
                    {selectedLesson.quiz[currentQuestionIndex].text}
                  </h3>
                  
                  <div className="grid grid-cols-1 gap-4">
                    {selectedLesson.quiz[currentQuestionIndex].options.map((option, idx) => {
                      const isCorrect = idx === selectedLesson.quiz[currentQuestionIndex].correctAnswer;
                      const isFeedbackShow = feedback?.show;
                      
                      return (
                        <button 
                          key={idx}
                          disabled={isFeedbackShow}
                          onClick={() => handleAnswer(idx)}
                          className={`w-full p-6 text-left border rounded-2xl transition-all font-bold group flex items-center justify-between shadow-sm active:scale-[0.99] ${
                            isFeedbackShow
                              ? isCorrect 
                                ? 'bg-emerald-100 border-emerald-500 text-emerald-900' 
                                : 'bg-slate-50 border-slate-200 text-slate-400 opacity-50'
                              : 'border-slate-100 bg-slate-50/50 hover:border-emerald-800/40 hover:bg-emerald-50/50 text-slate-700'
                          }`}
                        >
                          {option}
                          {isFeedbackShow && isCorrect && <span className="animate-pulse">✨ Correct</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-50 flex justify-between items-center">
                  <button 
                    onClick={resetQuiz}
                    className="text-slate-400 font-bold hover:text-slate-600 transition-colors text-xs uppercase tracking-widest"
                  >
                    Abort Mission
                  </button>
                  <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                    Score: {correctAnswers}
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-[2.5rem] p-12 shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center min-h-[500px] border-dashed">
            <div className="w-28 h-28 bg-slate-50 border border-slate-100 rounded-[2rem] flex items-center justify-center text-5xl mb-8 shadow-inner grayscale opacity-50">
              🌿
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Awaiting Assignment</h3>
            <p className="text-slate-400 max-w-xs font-medium leading-relaxed">Select a mission from the quest log to deepen your knowledge and earn rewards.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Lessons;