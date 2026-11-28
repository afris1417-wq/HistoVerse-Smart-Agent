import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  ChevronRight, 
  ChevronLeft, 
  MessageSquare, 
  HelpCircle, 
  Sparkles, 
  Award, 
  Calendar,
  Users,
  Compass,
  ScrollText,
  Clock
} from 'lucide-react';
import { HISTORY_MODULES } from '../data/historyData.ts';

interface MaterialModulesProps {
  completedBabIds: number[];
  onToggleComplete: (babId: number) => void;
  onAskTeacher: (prompt: string, topic: string) => void;
  onStartQuiz: (babId?: number) => void;
  initialBabId?: number;
}

// Pure period & theme metadata (zero raster images)
const MODULE_PERIODS: Record<number, { period: string; subtitleTheme: string }> = {
  1: {
    period: 'Maret - Juli 1945',
    subtitleTheme: 'Sidang BPUPKI & Janji Koiso',
  },
  2: {
    period: '6 - 15 Agustus 1945',
    subtitleTheme: 'Bom Atom & Kapitulasi Tokyo',
  },
  3: {
    period: '16 Agustus 1945 (Dini Hari)',
    subtitleTheme: 'Ketegangan Pemuda di Rengasdengklok',
  },
  4: {
    period: 'Malam 16 - Subuh 17 Agt 1945',
    subtitleTheme: 'Perumusan Naskah di Rumah Maeda',
  },
  5: {
    period: '17 Agustus 1945 (10.00 WIB)',
    subtitleTheme: 'Detik Proklamasi Pegangsaan Timur 56',
  },
  6: {
    period: 'Agustus 1945 & Seterusnya',
    subtitleTheme: 'Dwitunggal & Pemuda Penggerak Kemerdekaan',
  },
  7: {
    period: 'Masa Kini & Masa Depan',
    subtitleTheme: 'Kedaulatan Bangsa & Etos Pelajar SMK',
  },
};

export const MaterialModules: React.FC<MaterialModulesProps> = ({
  completedBabIds,
  onToggleComplete,
  onAskTeacher,
  onStartQuiz,
  initialBabId = 1,
}) => {
  const [selectedBabId, setSelectedBabId] = useState<number>(initialBabId);

  const activeModule = HISTORY_MODULES.find((m) => m.id === selectedBabId) || HISTORY_MODULES[0];
  const isCompleted = completedBabIds.includes(activeModule.id);
  const meta = MODULE_PERIODS[activeModule.id] || { period: 'Agustus 1945', subtitleTheme: 'Peristiwa Sejarah' };

  const handleNext = () => {
    if (selectedBabId < HISTORY_MODULES.length) {
      setSelectedBabId(selectedBabId + 1);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (selectedBabId > 1) {
      setSelectedBabId(selectedBabId - 1);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8EAF2] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6656B9] mb-2">
            <span>Kurikulum Sejarah Indonesia • Fase F</span>
            <span className="text-[#394D91]/40">•</span>
            <span>UPT SMKN 5 Pinrang</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[#101C38]">
            7 Bab Modul Pembelajaran Sejarah
          </h1>
          <p className="text-xs sm:text-sm text-[#394D91]/80 mt-1 max-w-2xl leading-relaxed">
            Disusun secara kronologis, kritis, dan berbasis arsip autentik oleh <strong className="text-[#101C38]">Achmad Fadlyh, S.Pd., M.Pd.</strong> untuk membangun wawasan kebangsaan siswa.
          </p>
        </div>

        {/* Progress Tracker */}
        <div className="bg-[#F6F7FC] border border-[#E8EAF2] rounded-2xl p-4 flex items-center gap-4 shrink-0 shadow-2xs">
          <div>
            <div className="text-[11px] font-semibold text-[#394D91]/70">Penyelesaian Modul</div>
            <div className="text-xl font-bold font-editorial text-[#101C38]">
              {completedBabIds.length} <span className="text-xs font-ui text-[#394D91]/60">/ 7 Bab</span>
            </div>
          </div>
          <div className="w-14 h-14 relative flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-[#E8EAF2]"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-[#6656B9]"
                strokeDasharray={`${(completedBabIds.length / 7) * 100}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute text-[11px] font-bold text-[#101C38]">
              {Math.round((completedBabIds.length / 7) * 100)}%
            </span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: 7 Bab Chapter Index List */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between px-1 text-xs font-semibold uppercase tracking-wider text-[#394D91]/70">
            <span>Daftar Bab Pembelajaran</span>
            <span>7 Modul</span>
          </div>

          <div className="space-y-2.5">
            {HISTORY_MODULES.map((module) => {
              const isSelected = module.id === selectedBabId;
              const isDone = completedBabIds.includes(module.id);
              const mMeta = MODULE_PERIODS[module.id];

              return (
                <div
                  key={module.id}
                  onClick={() => setSelectedBabId(module.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#263D70] to-[#394D91] text-white border-[#6656B9] shadow-md'
                      : 'bg-white text-[#101C38] border-[#E8EAF2] hover:border-[#6656B9]/50 hover:bg-[#F6F7FC]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Chapter Index */}
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-editorial font-bold text-sm shrink-0 ${
                        isSelected
                          ? 'bg-[#101C38] text-[#D9C18A] border border-[#D9C18A]/30'
                          : isDone
                          ? 'bg-violet-50 text-[#6656B9] border border-violet-200'
                          : 'bg-[#F6F7FC] text-[#394D91] border border-[#E8EAF2]'
                      }`}
                    >
                      0{module.id}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[10px]">
                        <span
                          className={`font-semibold ${
                            isSelected ? 'text-[#D9C18A]' : 'text-[#6656B9]'
                          }`}
                        >
                          {module.bab}
                        </span>
                        <span className={isSelected ? 'text-white/40' : 'text-[#394D91]/40'}>•</span>
                        <span className={isSelected ? 'text-[#DCE9F8]' : 'text-[#394D91]/70'}>
                          {mMeta?.period || module.readTime}
                        </span>
                      </div>
                      <h3
                        className={`text-xs sm:text-sm font-semibold truncate mt-0.5 ${
                          isSelected ? 'text-white' : 'text-[#101C38] group-hover:text-[#6656B9]'
                        }`}
                      >
                        {module.title}
                      </h3>
                    </div>
                  </div>

                  <div className="shrink-0 ml-2">
                    {isDone ? (
                      <CheckCircle2
                        className={`w-5 h-5 ${
                          isSelected ? 'text-[#D9C18A]' : 'text-emerald-600'
                        }`}
                      />
                    ) : (
                      <Circle
                        className={`w-5 h-5 ${
                          isSelected ? 'text-white/30' : 'text-[#E8EAF2]'
                        }`}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Quiz Card */}
          <div className="bg-gradient-to-br from-[#101C38] via-[#263D70] to-[#394D91] text-white rounded-3xl p-6 border border-[#394D91]/40 space-y-4 shadow-md mt-6">
            <div>
              <span className="text-[11px] font-semibold text-[#D9C18A] uppercase tracking-wider block mb-1">
                Evaluasi Mandiri
              </span>
              <h4 className="font-editorial text-lg font-bold text-white">
                Uji Pemahaman Materi
              </h4>
              <p className="text-xs text-[#DCE9F8] mt-1 leading-relaxed">
                Uji nalar analisismu dengan kuis adaptif acak yang dilengkapi pembahasan setiap butir soal.
              </p>
            </div>
            <button
              onClick={() => onStartQuiz(selectedBabId)}
              className="w-full py-3 bg-gradient-to-r from-[#D9C18A] to-[#C9A96E] hover:from-[#E3CB98] hover:to-[#D9C18A] text-[#101C38] font-bold text-xs rounded-xl transition-all shadow-sm cursor-pointer"
            >
              Mulai Kuis Bab {selectedBabId}
            </button>
          </div>
        </div>

        {/* Right Column: Active Module Reading Stage (Zero Images - Pure Vector Layout) */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-10 border border-[#E8EAF2] shadow-sm space-y-8">
          {/* Header of Active Bab (Vector Showcase) */}
          <div className="border-b border-[#E8EAF2] pb-6 space-y-4">
            {/* Elegant Vector Chapter Banner */}
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#101C38] via-[#263D70] to-[#394D91] text-white shadow-xs relative overflow-hidden">
              <div className="absolute right-0 top-0 w-64 h-64 bg-[#6656B9]/20 rounded-full blur-2xl pointer-events-none" />
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-[#D9C18A] font-semibold uppercase tracking-wider">
                    <Compass className="w-3.5 h-3.5" />
                    <span>{activeModule.bab} • {meta.period}</span>
                  </div>
                  <h3 className="font-editorial text-xl sm:text-2xl font-bold text-white">
                    {activeModule.title}
                  </h3>
                  <p className="text-xs text-[#DCE9F8]/80 font-ui">
                    {meta.subtitleTheme}
                  </p>
                </div>
                <div className="shrink-0 flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs text-white font-medium flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#D9C18A]" />
                    <span>{activeModule.readTime}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs text-[#394D91]/70 font-medium">
                <span className="font-bold text-[#101C38] font-editorial text-base">
                  {activeModule.bab}
                </span>
                <span>/</span>
                <span>{meta.period}</span>
                <span>/</span>
                <span>{activeModule.readTime}</span>
              </div>

              {/* Complete Toggle */}
              <button
                onClick={() => onToggleComplete(activeModule.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isCompleted
                    ? 'bg-violet-50 text-[#6656B9] border border-violet-200'
                    : 'bg-[#F6F7FC] text-[#394D91] hover:text-[#101C38] border border-[#E8EAF2]'
                }`}
              >
                <CheckCircle2 className={`w-4 h-4 ${isCompleted ? 'text-[#6656B9]' : 'text-[#394D91]/60'}`} />
                <span>{isCompleted ? 'Telah Selesai Dipelajari' : 'Tandai Selesai Dipelajari'}</span>
              </button>
            </div>

            <div>
              <p className="text-sm font-medium text-[#394D91]">
                {activeModule.subtitle}
              </p>
            </div>

            {/* Editorial Summary Box */}
            <div className="p-5 rounded-2xl bg-[#F6F7FC] border border-[#E8EAF2] text-xs sm:text-sm text-[#101C38] italic leading-relaxed">
              <strong className="font-ui not-italic text-[#263D70] block mb-1">Ikhtisar Konseptual:</strong>
              {activeModule.summary}
            </div>
          </div>

          {/* Module Narrative Content */}
          <div className="space-y-8">
            {activeModule.content.map((section, sIdx) => (
              <div key={sIdx} className="space-y-3">
                <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#101C38]">
                  {section.heading}
                </h3>
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-xs sm:text-sm text-[#243B53] leading-relaxed text-justify">
                    {p}
                  </p>
                ))}
                {section.highlightQuote && (
                  <blockquote className="my-5 p-5 rounded-2xl bg-[#F6F7FC] border border-[#D9C18A]/60 text-xs sm:text-sm font-editorial italic text-[#101C38] leading-relaxed">
                    “{section.highlightQuote}”
                  </blockquote>
                )}
              </div>
            ))}
          </div>

          {/* Chronology Strip */}
          <div className="bg-[#F6F7FC] rounded-2xl p-6 border border-[#E8EAF2] space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#101C38] uppercase tracking-wider">
              <Calendar className="w-4 h-4 text-[#6656B9]" />
              <span>Kronologi Peristiwa Bab Ini</span>
            </div>
            <div className="space-y-3 border-l-2 border-[#6656B9]/40 pl-4 ml-1.5">
              {activeModule.chronology.map((c, cIdx) => (
                <div key={cIdx} className="relative">
                  <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#101C38] border-2 border-[#D9C18A]" />
                  <div className="text-[11px] font-bold text-[#6656B9]">{c.time}</div>
                  <div className="text-xs text-[#243B53] font-medium mt-0.5">{c.event}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Figures Cards */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#101C38] uppercase tracking-wider">
              <Users className="w-4 h-4 text-[#6656B9]" />
              <span>Tokoh Kunci & Peranannya</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeModule.keyFigures.map((fig, fIdx) => (
                <div key={fIdx} className="p-4 rounded-2xl bg-[#F6F7FC] border border-[#E8EAF2] space-y-1">
                  <div className="font-bold text-xs text-[#101C38]">{fig.name}</div>
                  <p className="text-[11px] text-[#394D91]/80 leading-relaxed">{fig.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Historical Facts */}
          <div className="bg-violet-50/50 rounded-2xl p-6 border border-violet-100 space-y-2">
            <div className="text-xs font-bold text-[#101C38] uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#6656B9]" />
              <span>Tahukah Kamu? (Fakta Sejarah Unik)</span>
            </div>
            <ul className="space-y-2 text-xs text-[#243B53] list-disc pl-5 leading-relaxed">
              {activeModule.historicalFacts.map((fact, fIdx) => (
                <li key={fIdx}>{fact}</li>
              ))}
            </ul>
          </div>

          {/* Critical Thinking Challenge */}
          <div className="bg-gradient-to-br from-[#101C38] via-[#263D70] to-[#394D91] text-white rounded-2xl p-6 sm:p-7 border border-[#394D91]/40 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#D9C18A] uppercase tracking-wider">
              <HelpCircle className="w-4 h-4" />
              <span>Tantangan Nalar Kritis (Student-Centered Learning)</span>
            </div>
            <div className="space-y-3">
              {activeModule.criticalQuestions.map((q, qIdx) => (
                <div key={qIdx} className="bg-white/10 p-4 rounded-xl border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs sm:text-sm text-white font-medium leading-relaxed">{q}</span>
                  <button
                    onClick={() => onAskTeacher(`Pak Achmad Fadlyh, mari kita diskusikan pertanyaan nalar kritis ini dari ${activeModule.bab}: "${q}"`, `${activeModule.bab} - ${activeModule.title}`)}
                    className="shrink-0 bg-gradient-to-r from-[#D9C18A] to-[#C9A96E] hover:from-[#E3CB98] hover:to-[#D9C18A] text-[#101C38] font-bold text-xs px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto shadow-xs"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Diskusikan di AI</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Module Navigation */}
          <div className="border-t border-[#E8EAF2] pt-6 flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={handlePrev}
              disabled={selectedBabId <= 1}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E8EAF2] text-[#101C38] hover:bg-[#F6F7FC] disabled:opacity-40 disabled:cursor-not-allowed font-semibold text-xs cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Bab Sebelumnya</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onAskTeacher(`Jelaskan secara ringkas dan mendalam inti pelajaran dari ${activeModule.bab}: ${activeModule.title}.`, `${activeModule.bab} - ${activeModule.title}`)}
                className="flex items-center gap-1.5 bg-[#F6F7FC] hover:bg-[#E8EAF2] text-[#101C38] border border-[#E8EAF2] text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-[#6656B9]" />
                <span>Tanya Pak Guru AI</span>
              </button>

              <button
                onClick={() => onStartQuiz(activeModule.id)}
                className="flex items-center gap-1.5 bg-gradient-to-r from-[#D9C18A] to-[#C9A96E] hover:from-[#E3CB98] hover:to-[#D9C18A] text-[#101C38] text-xs font-bold px-4 py-2.5 rounded-xl transition-colors cursor-pointer shadow-xs"
              >
                <Award className="w-4 h-4" />
                <span>Kuis Bab Ini</span>
              </button>
            </div>

            <button
              onClick={handleNext}
              disabled={selectedBabId >= HISTORY_MODULES.length}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#263D70] to-[#394D91] hover:from-[#101C38] hover:to-[#263D70] text-white font-semibold text-xs transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-xs"
            >
              <span>Bab Berikutnya</span>
              <ChevronRight className="w-4 h-4 text-[#D9C18A]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
