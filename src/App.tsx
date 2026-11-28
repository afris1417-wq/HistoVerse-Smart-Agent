import React, { useState, useEffect } from 'react';
import { Header } from './components/Header.tsx';
import { Dashboard } from './components/Dashboard.tsx';
import { MaterialModules } from './components/MaterialModules.tsx';
import { ChatTeacher } from './components/ChatTeacher.tsx';
import { InteractiveQuiz } from './components/InteractiveQuiz.tsx';
import { VisualTimeline } from './components/VisualTimeline.tsx';
import { ReflectionJournal } from './components/ReflectionJournal.tsx';
import { ProclamationTextModal } from './components/ProclamationTextModal.tsx';
import { HistoricalFiguresModal } from './components/HistoricalFiguresModal.tsx';
import { Footer } from './components/Footer.tsx';
import { UserProgress, ReflectionData } from './types/index.ts';

const STORAGE_KEY_PROGRESS = 'sejarah_user_progress_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [chatPrompt, setChatPrompt] = useState<string>('');
  const [chatTopic, setChatTopic] = useState<string>('Umum (Proklamasi 1945)');
  const [quizBabFilter, setQuizBabFilter] = useState<number>(0);
  const [selectedModuleBabId, setSelectedModuleBabId] = useState<number>(1);

  // Modals
  const [isProclamationModalOpen, setIsProclamationModalOpen] = useState(false);
  const [isFiguresModalOpen, setIsFiguresModalOpen] = useState(false);

  const [studentName, setStudentName] = useState<string>(() => {
    return localStorage.getItem('sejarah_student_name') || '';
  });

  // User Learning Progress in localStorage
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PROGRESS);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return {
      completedBabIds: [1], // Default completed bab 1 as starting point
      quizScores: [],
      reflectionCompleted: false,
      chatCount: 0,
    };
  });

  // Persist progress changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(progress));
  }, [progress]);

  const handleUpdateStudentName = (name: string) => {
    setStudentName(name);
    localStorage.setItem('sejarah_student_name', name);
    setProgress((prev) => ({
      ...prev,
      reflectionData: {
        ...(prev.reflectionData || {
          studentName: name,
          studentClass: 'XI TKJ 1',
          keyLearning: '',
          importance: '',
          struggleValues: '',
          modernApplication: '',
        }),
        studentName: name,
      },
    }));
  };

  const handleToggleCompleteBab = (babId: number) => {
    setProgress((prev) => {
      const exists = prev.completedBabIds.includes(babId);
      const newCompleted = exists
        ? prev.completedBabIds.filter((id) => id !== babId)
        : [...prev.completedBabIds, babId];
      return {
        ...prev,
        completedBabIds: newCompleted,
      };
    });
  };

  const handleSaveQuizScore = (score: number, total: number, difficulty: string) => {
    setProgress((prev) => {
      const newScoreItem = {
        date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
        score,
        total,
        difficulty,
      };
      return {
        ...prev,
        quizScores: [...prev.quizScores, newScoreItem],
      };
    });
  };

  const handleSaveReflection = (data: ReflectionData) => {
    setProgress((prev) => ({
      ...prev,
      reflectionCompleted: true,
      reflectionData: data,
    }));
  };

  const handleIncrementChatCount = () => {
    setProgress((prev) => ({
      ...prev,
      chatCount: (prev.chatCount || 0) + 1,
    }));
  };

  const handleAskTeacher = (prompt: string, topic: string) => {
    setChatPrompt(prompt);
    setChatTopic(topic);
    setActiveTab('chat');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartQuiz = (babId?: number) => {
    if (babId) {
      setQuizBabFilter(babId);
    }
    setActiveTab('kuis');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateToModule = (babId: number) => {
    setSelectedModuleBabId(babId);
    setActiveTab('materi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F6F7FC] text-[#101C38] flex flex-col font-ui antialiased selection:bg-[#6656B9]/20 selection:text-[#101C38]">
      {/* Sticky Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        completedBabCount={progress.completedBabIds.length}
        totalBabs={7}
        openProclamationModal={() => setIsProclamationModalOpen(true)}
        openFiguresModal={() => setIsFiguresModalOpen(true)}
      />

      {/* Main Dynamic View */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        {activeTab === 'dashboard' && (
          <Dashboard
            onNavigate={(tab, extra) => {
              if (tab === 'materi' && typeof extra === 'number') {
                setSelectedModuleBabId(extra);
              }
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            progress={progress}
            studentName={studentName}
            openProclamationModal={() => setIsProclamationModalOpen(true)}
            openFiguresModal={() => setIsFiguresModalOpen(true)}
          />
        )}

        {activeTab === 'materi' && (
          <MaterialModules
            completedBabIds={progress.completedBabIds}
            onToggleComplete={handleToggleCompleteBab}
            onAskTeacher={handleAskTeacher}
            onStartQuiz={handleStartQuiz}
            initialBabId={selectedModuleBabId}
          />
        )}

        {activeTab === 'chat' && (
          <ChatTeacher
            initialPrompt={chatPrompt}
            currentTopic={chatTopic}
            studentName={studentName}
            onUpdateStudentName={handleUpdateStudentName}
            onIncrementChatCount={handleIncrementChatCount}
            onNavigateToModule={handleNavigateToModule}
          />
        )}

        {activeTab === 'kuis' && (
          <InteractiveQuiz
            onSaveScore={handleSaveQuizScore}
            onNavigateToModule={handleNavigateToModule}
            filterBabId={quizBabFilter}
          />
        )}

        {activeTab === 'linimasa' && (
          <VisualTimeline onAskTeacher={handleAskTeacher} />
        )}

        {activeTab === 'refleksi' && (
          <ReflectionJournal
            initialData={progress.reflectionData}
            onSaveReflection={handleSaveReflection}
          />
        )}
      </main>

      {/* Modals */}
      <ProclamationTextModal
        isOpen={isProclamationModalOpen}
        onClose={() => setIsProclamationModalOpen(false)}
        onAskTeacher={handleAskTeacher}
      />

      <HistoricalFiguresModal
        isOpen={isFiguresModalOpen}
        onClose={() => setIsFiguresModalOpen(false)}
        onAskTeacher={handleAskTeacher}
      />

      {/* Footer */}
      <Footer
        onNavigate={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        openProclamationModal={() => setIsProclamationModalOpen(true)}
        openFiguresModal={() => setIsFiguresModalOpen(true)}
      />
    </div>
  );
}
