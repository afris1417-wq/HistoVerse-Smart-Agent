import React from 'react';
import { 
  BookOpen, 
  MessageSquare, 
  Award, 
  Clock, 
  PenTool, 
  ArrowRight, 
  ScrollText, 
  ChevronRight, 
  Sparkles, 
  Calendar, 
  Layers, 
  GraduationCap, 
  ShieldCheck, 
  Flame,
  Star,
  Flag,
  FileCheck2,
  CheckCircle2
} from 'lucide-react';
import { UserProgress } from '../types/index.ts';
import { HISTORY_MODULES } from '../data/historyData.ts';

interface DashboardProps {
  onNavigate: (tabId: string, extraParam?: any) => void;
  progress: UserProgress;
  studentName?: string;
  openProclamationModal: () => void;
  openFiguresModal: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  onNavigate,
  progress,
  studentName,
  openProclamationModal,
  openFiguresModal,
}) => {
  const latestQuiz = progress.quizScores.length > 0 ? progress.quizScores[progress.quizScores.length - 1] : null;
  const bestScore = progress.quizScores.reduce((max, curr) => (curr.score > max ? curr.score : max), 0);

  // Identify next uncompleted module or default to Bab 3 (Rengasdengklok)
  const nextUncompletedModule = HISTORY_MODULES.find((m) => !progress.completedBabIds.includes(m.id)) || HISTORY_MODULES[2];
  const completionPercentage = Math.round((progress.completedBabIds.length / 7) * 100);

  return (
    <div className="space-y-10 pb-16">
      {/* 1. HERO SECTION: Elite Editorial Vector Showcase (Zero Images - Pure Designer Layout) */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#101C38] via-[#1E325A] to-[#2B3F78] text-white shadow-2xl border border-[#394D91]/40">
        {/* Ambient Glows & Tech Grid */}
        <div className="absolute inset-0 bg-tech-grid opacity-30 pointer-events-none" />
        <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#6656B9]/25 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-[450px] h-[450px] rounded-full bg-[#9C8AE8]/20 blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[500px] relative z-10">
          {/* Left Column: Typography, Narrative & Teacher Credentials */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              {/* Institution Badge */}
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold tracking-wider uppercase text-[#DCE9F8]">
                <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-[#D9C18A]/40 text-[#D9C18A] font-bold flex items-center gap-1.5 shadow-2xs">
                  <Star className="w-3 h-3 fill-current text-[#D9C18A]" />
                  <span>UPT SMKN 5 PINRANG</span>
                </span>
                <span className="text-white/40">•</span>
                <span className="text-[#DCE9F8]/80 font-medium">Fase F • Kurikulum Merdeka</span>
              </div>

              {/* Main Headline */}
              <div className="space-y-3 pt-1">
                <div className="w-16 h-1 bg-gradient-to-r from-[#D9C18A] via-[#9C8AE8] to-transparent rounded-full mb-3" />
                <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
                  JEJAK SEJARAH, <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D9C18A] via-[#FAF7F2] to-[#9C8AE8]">
                    CERITA KEMERDEKAAN
                  </span>
                </h1>
                <p className="font-ui text-sm sm:text-base text-[#DCE9F8] max-w-xl leading-relaxed pt-1">
                  Jelajahi perjalanan bangsa Indonesia menuju kemerdekaan melalui pengalaman belajar sejarah yang lebih interaktif.
                </p>
              </div>

              {/* Teacher Identity Badge */}
              <div className="inline-flex items-center gap-3.5 px-4 py-2.5 rounded-2xl bg-[#101C38]/80 border border-[#D9C18A]/40 backdrop-blur-md shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#263D70] to-[#6656B9] text-[#D9C18A] font-editorial font-bold text-sm flex items-center justify-center shrink-0 border border-[#D9C18A]/30 shadow-xs">
                  AF
                </div>
                <div>
                  <div className="text-[10px] text-[#D9C18A] font-bold uppercase tracking-wider">
                    Penyusun & Pengampu Materi
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                    <span>Achmad Fadlyh, S.Pd., M.Pd.</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D9C18A]" />
                  </div>
                  <div className="text-[10px] text-[#DCE9F8]/80">
                    Guru Mata Pelajaran Sejarah • UPT SMKN 5 Pinrang
                  </div>
                </div>
              </div>
            </div>

            {/* Hero CTAs */}
            <div className="pt-2 space-y-5">
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                  onClick={() => onNavigate('materi')}
                  className="flex items-center gap-2.5 bg-gradient-to-r from-[#D9C18A] to-[#C9A96E] hover:from-[#E3CB98] hover:to-[#D9C18A] text-[#101C38] font-bold text-sm px-7 py-3.5 rounded-2xl shadow-lg transition-all cursor-pointer transform hover:-translate-y-0.5"
                >
                  <span>Mulai Perjalanan Belajar</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onNavigate('chat')}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-medium text-sm px-5 py-3.5 rounded-2xl transition-all cursor-pointer backdrop-blur-md"
                >
                  <MessageSquare className="w-4 h-4 text-[#D9C18A]" />
                  <span>Konsultasi Guru AI</span>
                </button>

                <button
                  onClick={openProclamationModal}
                  className="flex items-center gap-1.5 text-xs text-[#DCE9F8] hover:text-white px-3 py-3 rounded-xl transition-colors cursor-pointer"
                >
                  <ScrollText className="w-4 h-4 text-[#D9C18A]" />
                  <span>Naskah Asli 1945</span>
                </button>
              </div>

              {/* Authentic Date Bar */}
              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-4 text-xs text-[#DCE9F8]/80">
                <div className="flex items-center gap-2 font-medium text-[#D9C18A]">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Jumat Legi, 17 Agustus 1945 • 10.00 WIB</span>
                </div>
                <span className="text-white/30 hidden sm:inline">•</span>
                <span className="italic font-editorial text-white/90">
                  Jl. Pegangsaan Timur 56, Jakarta
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Prestigious Vector Heritage Emblem Showcase (No Raster Images) */}
          <div className="lg:col-span-5 p-6 sm:p-10 flex items-center justify-center relative">
            <div className="w-full max-w-sm rounded-3xl bg-gradient-to-br from-[#101C38]/90 via-[#263D70]/80 to-[#101C38]/90 border border-[#D9C18A]/40 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
              {/* Subtle Decorative Crest Watermark */}
              <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full border border-[#D9C18A]/20 pointer-events-none flex items-center justify-center">
                <div className="w-28 h-28 rounded-full border border-[#D9C18A]/15" />
              </div>

              {/* Seal Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/15">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#A83232] to-[#801F1F] text-white flex items-center justify-center shadow-xs border border-white/20">
                    <Flag className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#D9C18A] uppercase font-bold tracking-widest block">
                      Dokumentasi Sejarah
                    </span>
                    <span className="text-xs font-bold text-white">
                      Republik Indonesia Merdeka
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-[#D9C18A] px-2 py-0.5 rounded-md bg-white/10 border border-[#D9C18A]/30">
                  17•08•1945
                </span>
              </div>

              {/* Parchment Quote Box */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 backdrop-blur-md">
                <p className="font-editorial italic text-sm text-[#D9C18A] leading-relaxed">
                  "Kami bangsa Indonesia dengan ini menjatakan kemerdekaan Indonesia. Hal-hal jang mengenai pemindahan kekoeasaan d.l.l., diselenggarakan dengan tjara saksama dan dalam tempoh jang sesingkat-singkatnja."
                </p>
                <div className="text-[10px] text-[#DCE9F8]/70 pt-1 flex items-center justify-between font-ui">
                  <span>Atas Nama Bangsa Indonesia</span>
                  <span className="font-bold text-white">Soekarno - Hatta</span>
                </div>
              </div>

              {/* Three Historical Metric Strips */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-sm font-bold text-white font-editorial">10.00</div>
                  <div className="text-[9px] text-[#DCE9F8]/70 uppercase tracking-wider">WIB Proklamasi</div>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-sm font-bold text-[#D9C18A] font-editorial">05</div>
                  <div className="text-[9px] text-[#DCE9F8]/70 uppercase tracking-wider">Tahun 2605</div>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-sm font-bold text-white font-editorial">7 Bab</div>
                  <div className="text-[9px] text-[#DCE9F8]/70 uppercase tracking-wider">Modul Belajar</div>
                </div>
              </div>

              {/* Bottom Quick Button */}
              <button
                onClick={openProclamationModal}
                className="w-full py-2.5 px-3 rounded-xl bg-[#263D70]/60 hover:bg-[#263D70] border border-[#D9C18A]/30 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
              >
                <ScrollText className="w-3.5 h-3.5 text-[#D9C18A]" />
                <span>Buka Naskah Otentik Sayuti Melik</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DASHBOARD OVERVIEW: Student Welcome & SaaS Metric Strip */}
      <section className="space-y-6">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8EAF2] shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#E8EAF2]">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6656B9] mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ruang Belajar Digital • Fase F</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#101C38]">
                {studentName && studentName.trim() !== ''
                  ? `Selamat Datang Kembali, Ananda ${studentName.trim()}!`
                  : 'Selamat Datang, Peserta Didik Kelas XI'}
              </h2>
              <p className="text-xs sm:text-sm text-[#394D91]/80 mt-1">
                Pembelajaran Sejarah Terpadu dibimbing langsung oleh <strong className="text-[#101C38]">Achmad Fadlyh, S.Pd., M.Pd.</strong>
              </p>
            </div>

            {/* Overall Learning Progress Bar */}
            <div className="w-full md:w-84 bg-[#F6F7FC] p-4 rounded-2xl border border-[#E8EAF2]">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-[#101C38]">Kelengkapan Modul Belajar</span>
                <span className="font-bold text-[#6656B9]">{completionPercentage}%</span>
              </div>
              <div className="w-full bg-[#E8EAF2] h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-[#263D70] via-[#394D91] to-[#6656B9] h-full rounded-full transition-all duration-500"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
              <div className="text-[11px] text-[#394D91]/70 mt-2 flex justify-between">
                <span>{progress.completedBabIds.length} dari 7 Bab Selesai Dipelajari</span>
                <button 
                  onClick={() => onNavigate('materi')}
                  className="text-[#6656B9] hover:underline font-semibold cursor-pointer"
                >
                  Lanjutkan
                </button>
              </div>
            </div>
          </div>

          {/* 4 Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
            {/* Metric 1: Materials */}
            <div 
              onClick={() => onNavigate('materi')}
              className="bg-[#F6F7FC] hover:bg-white p-5 rounded-2xl border border-[#E8EAF2] hover:border-[#6656B9]/50 transition-all cursor-pointer group shadow-2xs hover:shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[#394D91]/70">Materi Terpelajari</span>
                <div className="w-8 h-8 rounded-xl bg-white border border-[#E8EAF2] flex items-center justify-center text-[#263D70] group-hover:bg-[#263D70] group-hover:text-white transition-colors">
                  <BookOpen className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-bold font-editorial text-[#101C38]">
                {progress.completedBabIds.length} <span className="text-xs font-ui text-[#394D91]/60">/ 7 Bab</span>
              </div>
              <p className="text-[11px] text-[#394D91] mt-2 group-hover:text-[#6656B9] transition-colors flex items-center gap-1 font-medium">
                <span>Buka katalog bab</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </p>
            </div>

            {/* Metric 2: Quiz Score */}
            <div 
              onClick={() => onNavigate('kuis')}
              className="bg-[#F6F7FC] hover:bg-white p-5 rounded-2xl border border-[#E8EAF2] hover:border-[#6656B9]/50 transition-all cursor-pointer group shadow-2xs hover:shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[#394D91]/70">Skor Kuis Tertinggi</span>
                <div className="w-8 h-8 rounded-xl bg-white border border-[#E8EAF2] flex items-center justify-center text-[#6656B9] group-hover:bg-[#6656B9] group-hover:text-white transition-colors">
                  <Award className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-bold font-editorial text-[#101C38]">
                {bestScore > 0 ? bestScore : 0} <span className="text-xs font-ui text-[#394D91]/60">/ 100</span>
              </div>
              <p className="text-[11px] text-[#394D91] mt-2 group-hover:text-[#6656B9] transition-colors flex items-center gap-1 font-medium">
                <span>{latestQuiz ? `${progress.quizScores.length}x Evaluasi` : 'Mulai kuis sekarang'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </p>
            </div>

            {/* Metric 3: AI Consultation */}
            <div 
              onClick={() => onNavigate('chat')}
              className="bg-[#F6F7FC] hover:bg-white p-5 rounded-2xl border border-[#E8EAF2] hover:border-[#6656B9]/50 transition-all cursor-pointer group shadow-2xs hover:shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[#394D91]/70">Diskusi Guru AI</span>
                <div className="w-8 h-8 rounded-xl bg-white border border-[#E8EAF2] flex items-center justify-center text-[#394D91] group-hover:bg-[#394D91] group-hover:text-white transition-colors">
                  <MessageSquare className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-bold font-editorial text-[#101C38]">
                {progress.chatCount} <span className="text-xs font-ui text-[#394D91]/60">Pertanyaan</span>
              </div>
              <p className="text-[11px] text-[#394D91] mt-2 group-hover:text-[#6656B9] transition-colors flex items-center gap-1 font-medium">
                <span>Tanya Pak Achmad Fadlyh</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </p>
            </div>

            {/* Metric 4: Reflection Journal */}
            <div 
              onClick={() => onNavigate('refleksi')}
              className="bg-[#F6F7FC] hover:bg-white p-5 rounded-2xl border border-[#E8EAF2] hover:border-[#6656B9]/50 transition-all cursor-pointer group shadow-2xs hover:shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[#394D91]/70">Jurnal Refleksi</span>
                <div className="w-8 h-8 rounded-xl bg-white border border-[#E8EAF2] flex items-center justify-center text-[#D9C18A] group-hover:bg-[#263D70] group-hover:text-[#D9C18A] transition-colors">
                  <PenTool className="w-4 h-4" />
                </div>
              </div>
              <div className="text-base font-bold text-[#101C38] truncate mt-1">
                {progress.reflectionCompleted ? 'Terkirim & Diulas' : 'Belum Terisi'}
              </div>
              <p className="text-[11px] text-[#394D91] mt-2 group-hover:text-[#6656B9] transition-colors flex items-center gap-1 font-medium">
                <span>{progress.reflectionCompleted ? 'Lihat catatan guru' : 'Tuliskan refleksimu'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED MODULE & LEARNING JOURNEY (Zero Images - Pure Vector Layout) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Featured Learning Module (Vector Thematic Card) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E8EAF2] overflow-hidden flex flex-col justify-between shadow-sm">
          <div>
            {/* Vector Cover Banner */}
            <div className="relative p-7 sm:p-9 bg-gradient-to-r from-[#101C38] via-[#263D70] to-[#394D91] text-white overflow-hidden">
              <div className="absolute right-0 top-0 w-64 h-64 bg-[#6656B9]/20 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -left-10 -bottom-10 w-44 h-44 rounded-full border border-white/10 pointer-events-none" />

              <div className="relative z-10 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#D9C18A]/20 border border-[#D9C18A]/40 text-[#D9C18A] text-[10px] font-bold uppercase tracking-wider">
                    Modul Pilihan Hari Ini
                  </span>
                  <span className="text-white/40">•</span>
                  <span className="text-xs text-[#DCE9F8]">{nextUncompletedModule.readTime}</span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-white">
                  {nextUncompletedModule.bab}: {nextUncompletedModule.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#DCE9F8]/80 line-clamp-2 pt-1 font-ui">
                  {nextUncompletedModule.subtitle}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <p className="text-xs sm:text-sm text-[#394D91]/90 leading-relaxed">
                {nextUncompletedModule.summary}
              </p>

              {/* Module Metadata */}
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#394D91]/70 pt-2 border-t border-[#E8EAF2] font-medium">
                <span className="px-2.5 py-1 rounded-lg bg-[#F6F7FC] border border-[#E8EAF2] text-[#101C38] font-semibold">
                  {nextUncompletedModule.content.length} Sub-Bahasan Utama
                </span>
                <span className="text-[#6656B9]">•</span>
                <span>Kronologi Lengkap</span>
                <span className="text-[#6656B9]">•</span>
                <span>Pertanyaan Pemantik & Fakta Unik</span>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 pt-0 flex items-center justify-between">
            <button
              onClick={() => onNavigate('materi', nextUncompletedModule.id)}
              className="bg-gradient-to-r from-[#263D70] to-[#394D91] hover:from-[#101C38] hover:to-[#263D70] text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all cursor-pointer flex items-center gap-2 shadow-sm"
            >
              <span>Pelajari Bab Ini</span>
              <ArrowRight className="w-4 h-4 text-[#D9C18A]" />
            </button>

            <button
              onClick={() => onNavigate('chat')}
              className="text-xs font-semibold text-[#6656B9] hover:text-[#263D70] hover:underline cursor-pointer flex items-center gap-1.5"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Diskusikan di Ruang AI</span>
            </button>
          </div>
        </div>

        {/* Right: Learning Journey Roadmap */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#E8EAF2] flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs font-semibold text-[#6656B9] uppercase tracking-wider block">
                  Perjalanan Pembelajaran
                </span>
                <h3 className="font-editorial text-xl font-bold text-[#101C38]">
                  Alur Kronologis Sejarah
                </h3>
              </div>
              <div className="w-9 h-9 rounded-xl bg-[#F6F7FC] border border-[#E8EAF2] flex items-center justify-center text-[#6656B9]">
                <Layers className="w-5 h-5" />
              </div>
            </div>

            <p className="text-xs text-[#394D91]/80 mb-6">
              Ikuti tiga tahapan kronologis untuk memahami proklamasi secara holistik dan kritis:
            </p>

            {/* Stages Timeline */}
            <div className="space-y-3.5">
              {/* Stage 1 */}
              <div 
                onClick={() => onNavigate('materi', 1)}
                className="p-4 rounded-2xl bg-[#F6F7FC] hover:bg-white border border-[#E8EAF2] hover:border-[#6656B9]/50 transition-all cursor-pointer group shadow-2xs"
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-[#101C38] group-hover:text-[#6656B9]">
                    Tahap I: Latar Belakang & Bom Atom
                  </span>
                  <span className="text-[10px] text-[#394D91]/60 px-2 py-0.5 rounded-md bg-white border border-[#E8EAF2]">
                    Bab 1 - 2
                  </span>
                </div>
                <p className="text-xs text-[#394D91]/75">
                  Menelaah Janji Koiso, sidang BPUPKI, hingga kapitulasi Jepang kepada Sekutu.
                </p>
              </div>

              {/* Stage 2 */}
              <div 
                onClick={() => onNavigate('materi', 3)}
                className="p-4 rounded-2xl bg-[#F6F7FC] hover:bg-white border border-[#E8EAF2] hover:border-[#6656B9]/50 transition-all cursor-pointer group shadow-2xs"
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-[#101C38] group-hover:text-[#6656B9]">
                    Tahap II: Rengasdengklok & Perumusan
                  </span>
                  <span className="text-[10px] text-[#394D91]/60 px-2 py-0.5 rounded-md bg-white border border-[#E8EAF2]">
                    Bab 3 - 4
                  </span>
                </div>
                <p className="text-xs text-[#394D91]/75">
                  Dinamika pemuda vs golongan tua hingga malam perumusan di kediaman Maeda.
                </p>
              </div>

              {/* Stage 3 */}
              <div 
                onClick={() => onNavigate('materi', 5)}
                className="p-4 rounded-2xl bg-[#F6F7FC] hover:bg-white border border-[#E8EAF2] hover:border-[#6656B9]/50 transition-all cursor-pointer group shadow-2xs"
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-[#101C38] group-hover:text-[#6656B9]">
                    Tahap III: Pembacaan & Kedaulatan Bangsa
                  </span>
                  <span className="text-[10px] text-[#394D91]/60 px-2 py-0.5 rounded-md bg-white border border-[#E8EAF2]">
                    Bab 5 - 7
                  </span>
                </div>
                <p className="text-xs text-[#394D91]/75">
                  Detik-detik pengibaran bendera pusaka dan makna yuridis-politis kemerdekaan.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-[#E8EAF2]">
            <button
              onClick={() => onNavigate('linimasa')}
              className="w-full py-3 bg-[#F6F7FC] hover:bg-[#E8EAF2] text-[#101C38] font-semibold text-xs rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2 border border-[#E8EAF2]"
            >
              <Clock className="w-4 h-4 text-[#6656B9]" />
              <span>Buka Linimasa Interaktif</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. HISTORICAL QUOTE & VOCATIONAL REFLECTION BANNER */}
      <section className="bg-gradient-to-r from-[#101C38] via-[#263D70] to-[#394D91] text-white rounded-3xl p-8 sm:p-10 border border-[#394D91]/40 shadow-lg flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-[#6656B9]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-3 max-w-2xl relative z-10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D9C18A]">
            <GraduationCap className="w-4 h-4" />
            <span>Amanat Sejarah untuk Pelajar Vokasi</span>
          </div>
          <blockquote className="font-editorial italic text-lg sm:text-xl text-white leading-relaxed">
            "Bangsa yang tidak percaya kepada kekuatan dirinya sebagai suatu bangsa, 
            tidak dapat berdiri sebagai suatu bangsa yang merdeka."
          </blockquote>
          <p className="text-xs text-[#DCE9F8]">
            — Ir. Soekarno (Pidato Hari Pahlawan 1945) • Disampaikan kembali oleh Pak Achmad Fadlyh
          </p>
        </div>

        <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full md:w-auto relative z-10">
          <button
            onClick={() => onNavigate('refleksi')}
            className="px-6 py-3.5 bg-gradient-to-r from-[#D9C18A] to-[#C9A96E] hover:from-[#E3CB98] hover:to-[#D9C18A] text-[#101C38] font-bold text-xs rounded-xl transition-all shadow-md cursor-pointer whitespace-nowrap text-center"
          >
            Tulis Jurnal Refleksi Siswa
          </button>
          <button
            onClick={openFiguresModal}
            className="px-5 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-medium text-xs rounded-xl transition-all cursor-pointer whitespace-nowrap text-center backdrop-blur-md"
          >
            Lihat Galeri Tokoh
          </button>
        </div>
      </section>
    </div>
  );
};
