import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Award, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  ArrowRight, 
  ArrowLeft, 
  BookOpen, 
  Trophy, 
  BarChart3,
  Lightbulb
} from 'lucide-react';
import { QuizQuestion } from '../types/index.ts';
import { QUIZ_QUESTIONS_BANK } from '../data/historyData.ts';

interface InteractiveQuizProps {
  onSaveScore: (score: number, total: number, difficulty: string) => void;
  onNavigateToModule: (babId: number) => void;
  filterBabId?: number;
}

export const InteractiveQuiz: React.FC<InteractiveQuizProps> = ({
  onSaveScore,
  onNavigateToModule,
  filterBabId,
}) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('semua');
  const [selectedBabFilter, setSelectedBabFilter] = useState<number>(filterBabId || 0);

  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);
  const [quizStarted, setQuizStarted] = useState<boolean>(false);

  const startNewQuiz = () => {
    let pool = [...QUIZ_QUESTIONS_BANK];

    if (selectedBabFilter > 0) {
      pool = pool.filter((q) => q.babId === selectedBabFilter);
      if (pool.length < 5) {
        const others = QUIZ_QUESTIONS_BANK.filter((q) => q.babId !== selectedBabFilter);
        pool = [...pool, ...others.slice(0, 10 - pool.length)];
      }
    }

    if (selectedDifficulty !== 'semua') {
      const difficultyFiltered = pool.filter((q) => q.difficulty === selectedDifficulty);
      if (difficultyFiltered.length >= 5) {
        pool = difficultyFiltered;
      }
    }

    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.max(10, Math.min(15, shuffled.length)));

    setQuizQuestions(selected);
    setCurrentIndex(0);
    setUserAnswers({});
    setShowExplanation(false);
    setQuizCompleted(false);
    setQuizStarted(true);
  };

  useEffect(() => {
    if (filterBabId) {
      setSelectedBabFilter(filterBabId);
    }
  }, [filterBabId]);

  const currentQ = quizQuestions[currentIndex];
  const currentAnswer = currentQ ? userAnswers[currentQ.id] : undefined;
  const isAnswered = currentAnswer !== undefined;

  const handleSelectOption = (key: string) => {
    if (!currentQ || isAnswered) return;
    setUserAnswers((prev) => ({
      ...prev,
      [currentQ.id]: key,
    }));
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowExplanation(userAnswers[quizQuestions[currentIndex + 1]?.id] !== undefined);
    } else {
      finishQuiz();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowExplanation(userAnswers[quizQuestions[currentIndex - 1]?.id] !== undefined);
    }
  };

  const finishQuiz = () => {
    setQuizCompleted(true);
    let correctCount = 0;
    quizQuestions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const finalScore = Math.round((correctCount / quizQuestions.length) * 100);
    onSaveScore(finalScore, quizQuestions.length, selectedDifficulty);

    if (finalScore >= 80) {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    }
  };

  const calculateScore = () => {
    let correctCount = 0;
    quizQuestions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });
    const finalScore = Math.round((correctCount / quizQuestions.length) * 100);
    return { correctCount, finalScore };
  };

  // Screen 1: Quiz Welcome & Configuration
  if (!quizStarted) {
    return (
      <div className="max-w-3xl mx-auto space-y-8 pb-16">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8EAF2] shadow-sm text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#263D70] to-[#6656B9] text-[#D9C18A] border border-[#D9C18A]/30 flex items-center justify-center mx-auto shadow-md">
            <Award className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6656B9] block">
              Evaluasi Pembelajaran Mandiri
            </span>
            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#101C38]">
              Kuis Evaluasi Sejarah Proklamasi
            </h1>
            <p className="text-xs sm:text-sm text-[#394D91]/80 max-w-lg mx-auto leading-relaxed">
              Uji pemahaman dan daya nalar kritis ananda melalui soal bervariasi yang diacak otomatis dan dibimbing oleh <strong className="text-[#101C38]">Achmad Fadlyh, S.Pd., M.Pd.</strong>
            </p>
          </div>

          {/* Configuration Form */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto text-left pt-4 border-t border-[#E8EAF2]">
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-[#394D91]/70 uppercase tracking-wider block">
                Cakupan Materi:
              </label>
              <select
                value={selectedBabFilter}
                onChange={(e) => setSelectedBabFilter(Number(e.target.value))}
                className="w-full bg-[#F6F7FC] border border-[#E8EAF2] rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#101C38] focus:outline-none focus:border-[#6656B9] cursor-pointer"
              >
                <option value={0}>Semua Materi (Bab 1 s.d. Bab 7)</option>
                <option value={1}>Bab 1: Kondisi Menjelang Proklamasi</option>
                <option value={2}>Bab 2: Kekalahan Jepang (Perang Pasifik)</option>
                <option value={3}>Bab 3: Peristiwa Rengasdengklok</option>
                <option value={4}>Bab 4: Perumusan Teks Proklamasi</option>
                <option value={5}>Bab 5: Pembacaan 17 Agustus 1945</option>
                <option value={6}>Bab 6: Tokoh-Tokoh Proklamasi</option>
                <option value={7}>Bab 7: Makna Kemerdekaan</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-[#394D91]/70 uppercase tracking-wider block">
                Tingkat Kesulitan:
              </label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full bg-[#F6F7FC] border border-[#E8EAF2] rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#101C38] focus:outline-none focus:border-[#6656B9] cursor-pointer"
              >
                <option value="semua">Campuran (Semua Tingkat)</option>
                <option value="mudah">Mudah (Pemahaman Dasar)</option>
                <option value="sedang">Sedang (Analisis Kronologis)</option>
                <option value="sulit">Sulit (Nalar Kritis Mendalam)</option>
              </select>
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={startNewQuiz}
              className="px-8 py-3.5 bg-gradient-to-r from-[#263D70] to-[#394D91] hover:from-[#101C38] hover:to-[#263D70] text-white font-semibold text-sm rounded-xl transition-all shadow-md cursor-pointer"
            >
              Mulai Sesi Kuis
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Screen 2: Quiz Results & Evaluation
  if (quizCompleted) {
    const { correctCount, finalScore } = calculateScore();
    let gradeLabel = 'Perlu Pendalaman';
    let gradeDesc = 'Ananda disarankan membaca ulang modul dan berkonsultasi langsung dengan Pak Achmad Fadlyh.';

    if (finalScore >= 85) {
      gradeLabel = 'Sangat Memuaskan';
      gradeDesc = 'Luar biasa! Ananda menunjukkan pemahaman sejarah yang sangat mendalam dan kritis.';
    } else if (finalScore >= 70) {
      gradeLabel = 'Memuaskan (Kompeten)';
      gradeDesc = 'Bagus sekali! Ananda telah menguasai kompetensi dasar sejarah proklamasi dengan baik.';
    }

    return (
      <div className="max-w-3xl mx-auto space-y-8 pb-16">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8EAF2] shadow-sm text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#263D70] to-[#6656B9] text-[#D9C18A] border border-[#D9C18A]/30 flex items-center justify-center mx-auto shadow-md">
            <Trophy className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <span className="text-xs font-semibold text-[#6656B9] uppercase tracking-wider block">
              Hasil Evaluasi: {gradeLabel}
            </span>
            <h2 className="font-editorial text-3xl font-bold text-[#101C38]">
              Nilai Akhir: {finalScore} / 100
            </h2>
            <p className="text-xs sm:text-sm text-[#394D91]/80 max-w-md mx-auto pt-1">
              {gradeDesc}
            </p>
          </div>

          <div className="p-4 bg-[#F6F7FC] rounded-2xl border border-[#E8EAF2] max-w-xs mx-auto text-xs text-[#394D91]/80">
            Jawaban Benar: <strong className="text-[#101C38] font-bold">{correctCount}</strong> dari {quizQuestions.length} Soal
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={startNewQuiz}
              className="flex items-center gap-2 bg-gradient-to-r from-[#263D70] to-[#394D91] hover:from-[#101C38] hover:to-[#263D70] text-white font-semibold text-xs px-5 py-3 rounded-xl transition-all cursor-pointer shadow-xs"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#D9C18A]" />
              <span>Ulangi Kuis (Soal Baru)</span>
            </button>
            <button
              onClick={() => onNavigateToModule(1)}
              className="flex items-center gap-2 bg-[#F6F7FC] hover:bg-[#E8EAF2] text-[#101C38] border border-[#E8EAF2] text-xs font-semibold px-5 py-3 rounded-xl transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Buka Modul Materi</span>
            </button>
          </div>
        </div>

        {/* Question Review List */}
        <div className="space-y-4">
          <h3 className="font-editorial text-lg font-bold text-[#101C38] flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#6656B9]" />
            <span>Pembahasan Rinci Setiap Soal:</span>
          </h3>

          <div className="space-y-3">
            {quizQuestions.map((q, qIndex) => {
              const studentAns = userAnswers[q.id];
              const isCorrect = studentAns === q.correctAnswer;

              return (
                <div
                  key={q.id}
                  className={`bg-white rounded-2xl p-5 border space-y-3 shadow-2xs ${
                    isCorrect ? 'border-[#E8EAF2]' : 'border-rose-300 bg-rose-50/20'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#394D91]/70">
                      Soal 0{qIndex + 1} • Bab {q.babId}
                    </span>
                    <span className={`font-semibold ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                      {isCorrect ? 'Jawaban Benar' : 'Jawaban Kurang Tepat'}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm font-semibold text-[#101C38]">
                    {q.question}
                  </p>

                  {/* Options Mini Review */}
                  <div className="space-y-1.5 text-xs">
                    {q.options.map((opt) => {
                      const isReal = q.correctAnswer === opt.key;
                      const isChosen = studentAns === opt.key;
                      return (
                        <div
                          key={opt.key}
                          className={`p-2.5 rounded-xl border flex items-center justify-between ${
                            isReal
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold'
                              : isChosen && !isReal
                              ? 'bg-rose-50 border-rose-300 text-rose-700 line-through'
                              : 'bg-[#F6F7FC] border-[#E8EAF2] text-[#394D91]/70'
                          }`}
                        >
                          <span><strong>{opt.key}.</strong> {opt.text}</span>
                          {isReal && <span className="text-[10px] text-emerald-700 uppercase font-bold">Kunci</span>}
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-3 bg-[#F6F7FC] rounded-xl border border-[#E8EAF2] text-xs text-[#394D91]/80">
                    <strong className="text-[#101C38]">Pembahasan Pak Guru:</strong> {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Screen 3: Answering Question in Progress
  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-16">
      {/* Quiz Progress Header */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-[#E8EAF2] shadow-sm flex items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-semibold text-[#6656B9] uppercase tracking-wider block">
            Soal 0{currentIndex + 1} dari {quizQuestions.length}
          </span>
          <h2 className="font-editorial text-base sm:text-lg font-bold text-[#101C38]">
            Evaluasi Bab {currentQ.babId}
          </h2>
        </div>

        <div className="w-32 sm:w-44 bg-[#F6F7FC] h-2.5 rounded-full overflow-hidden border border-[#E8EAF2]">
          <div
            className="bg-gradient-to-r from-[#263D70] to-[#6656B9] h-full rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / quizQuestions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Question Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8EAF2] shadow-sm space-y-6">
        <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#101C38] leading-snug">
          {currentQ.question}
        </h3>

        {/* Options List */}
        <div className="space-y-3">
          {currentQ.options.map((opt) => {
            const isSelected = currentAnswer === opt.key;
            const isCorrectOption = opt.key === currentQ.correctAnswer;

            let optionStyle = 'bg-[#F6F7FC] border-[#E8EAF2] hover:border-[#6656B9]/50 text-[#101C38]';

            if (isAnswered) {
              if (isCorrectOption) {
                optionStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold ring-1 ring-emerald-500/30';
              } else if (isSelected && !isCorrectOption) {
                optionStyle = 'bg-rose-50 border-rose-500 text-rose-800';
              } else {
                optionStyle = 'bg-[#F6F7FC]/50 border-[#E8EAF2] text-[#394D91]/40 opacity-60';
              }
            } else if (isSelected) {
              optionStyle = 'bg-white border-[#6656B9] font-semibold shadow-xs';
            }

            return (
              <button
                key={opt.key}
                onClick={() => handleSelectOption(opt.key)}
                disabled={isAnswered}
                className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${optionStyle} ${
                  isAnswered ? 'cursor-default' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-8 h-8 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 ${
                      isAnswered && isCorrectOption
                        ? 'bg-emerald-600 text-white'
                        : isAnswered && isSelected && !isCorrectOption
                        ? 'bg-rose-600 text-white'
                        : 'bg-white border border-[#E8EAF2] text-[#101C38]'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <span className="text-xs sm:text-sm leading-relaxed">{opt.text}</span>
                </div>

                {isAnswered && isCorrectOption && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 ml-2" />
                )}
                {isAnswered && isSelected && !isCorrectOption && (
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0 ml-2" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Explanation Box */}
        {isAnswered && showExplanation && (
          <div className="p-5 rounded-2xl bg-[#F6F7FC] border border-[#E8EAF2] text-xs text-[#394D91]/80 leading-relaxed animate-fadeIn space-y-1">
            <div className="font-semibold text-[#101C38] flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-[#6656B9]" />
              <span>Pembahasan Pak Achmad Fadlyh:</span>
            </div>
            <p>{currentQ.explanation}</p>
          </div>
        )}

        {/* Bottom Actions */}
        <div className="pt-4 border-t border-[#E8EAF2] flex items-center justify-between gap-3">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E8EAF2] text-[#101C38] hover:bg-[#F6F7FC] disabled:opacity-30 disabled:cursor-not-allowed font-semibold text-xs cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          {currentIndex === quizQuestions.length - 1 ? (
            <button
              onClick={finishQuiz}
              disabled={!isAnswered}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#263D70] to-[#394D91] hover:from-[#101C38] hover:to-[#263D70] disabled:bg-gray-200 text-white font-bold text-xs transition-all cursor-pointer disabled:cursor-not-allowed shadow-xs"
            >
              <span>Lihat Hasil Akhir</span>
              <Trophy className="w-4 h-4 text-[#D9C18A]" />
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!isAnswered}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#263D70] to-[#394D91] hover:from-[#101C38] hover:to-[#263D70] disabled:bg-gray-200 text-white font-semibold text-xs transition-all cursor-pointer disabled:cursor-not-allowed shadow-xs"
            >
              <span>Soal Berikutnya</span>
              <ArrowRight className="w-4 h-4 text-[#D9C18A]" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
