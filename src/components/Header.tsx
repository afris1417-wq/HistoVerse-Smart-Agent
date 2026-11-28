import React, { useState } from 'react';
import { 
  Home, 
  BookOpen, 
  Clock, 
  Award, 
  PenTool, 
  MessageSquare, 
  ScrollText, 
  Users, 
  Menu, 
  X,
  Sparkles
} from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  completedBabCount: number;
  totalBabs: number;
  openProclamationModal: () => void;
  openFiguresModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  completedBabCount,
  totalBabs,
  openProclamationModal,
  openFiguresModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Beranda', icon: Home },
    { id: 'materi', label: 'Materi', icon: BookOpen },
    { id: 'chat', label: 'Ruang AI', icon: MessageSquare },
    { id: 'linimasa', label: 'Eksplorasi', icon: Clock },
    { id: 'kuis', label: 'Kuis', icon: Award },
    { id: 'refleksi', label: 'Refleksi', icon: PenTool },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#101C38]/90 backdrop-blur-md border-b border-[#263D70]/40 text-[#F6F7FC] shadow-sm transition-colors">
      {/* Top Academic Sub-bar with Teacher & School Identity */}
      <div className="border-b border-[#263D70]/40 bg-[#0B1326] px-3 sm:px-8 py-1.5 text-[11px] sm:text-xs text-[#9C8AE8]/90">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <span className="font-semibold text-[#D9C18A] tracking-wide truncate">UPT SMKN 5 PINRANG</span>
            <span className="text-[#394D91] shrink-0">/</span>
            <span className="text-[#DCE9F8] shrink-0">Kelas XI</span>
            <span className="hidden sm:inline text-[#394D91]">/</span>
            <span className="hidden sm:inline text-[#BAC7D5]">Guru Pengampu: <strong className="text-white font-medium">Achmad Fadlyh, S.Pd., M.Pd.</strong></span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4 text-[11px] sm:text-xs font-medium shrink-0">
            <button
              onClick={openProclamationModal}
              className="hover:text-[#D9C18A] text-[#DCE9F8] transition-colors cursor-pointer flex items-center gap-1"
            >
              <ScrollText className="w-3.5 h-3.5 text-[#D9C18A]" />
              <span className="hidden xs:inline sm:inline">Naskah Proklamasi</span>
              <span className="xs:hidden sm:hidden">Naskah</span>
            </button>
            <span className="text-[#394D91]">|</span>
            <button
              onClick={openFiguresModal}
              className="hover:text-[#D9C18A] text-[#DCE9F8] transition-colors cursor-pointer flex items-center gap-1"
            >
              <Users className="w-3.5 h-3.5 text-[#9C8AE8]" />
              <span className="hidden xs:inline sm:inline">Galeri Tokoh</span>
              <span className="xs:hidden sm:hidden">Tokoh</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-8 py-3 flex items-center justify-between gap-2 sm:gap-6">
        {/* Brand Zone with Monogram HV - min-w-0 flex-1 prevents pushing mobile menu button off-screen */}
        <div 
          onClick={() => setActiveTab('dashboard')} 
          className="flex items-center gap-2.5 sm:gap-3.5 cursor-pointer group min-w-0 flex-1 lg:flex-initial"
        >
          {/* Monogram HV with Midnight Aurora Gradient */}
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#263D70] via-[#394D91] to-[#6656B9] border border-[#9C8AE8]/40 flex items-center justify-center text-[#D9C18A] font-editorial font-bold text-base sm:text-lg shadow-sm group-hover:border-[#D9C18A] transition-all shrink-0">
            HV
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-editorial text-base sm:text-xl font-bold tracking-tight text-white group-hover:text-[#D9C18A] transition-colors truncate block">
                HistoVerse Smart Agent
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-[#9C8AE8] font-medium tracking-wide truncate">
              Menelusuri Jejak Proklamasi Kemerdekaan Indonesia
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links - Midnight Aurora pill / indicator */}
        <nav className="hidden lg:flex items-center gap-1 font-sans">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'text-white bg-gradient-to-r from-[#263D70]/90 via-[#394D91]/90 to-[#6656B9]/80 font-semibold shadow-inner border border-[#9C8AE8]/30'
                    : 'text-[#DCE9F8] hover:text-white hover:bg-[#263D70]/30'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#D9C18A]' : 'text-[#9C8AE8]'}`} />
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-[#D9C18A] via-[#9C8AE8] to-[#6656B9] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Progress & Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Learning Progress Indicator */}
          <div 
            onClick={() => setActiveTab('materi')}
            className="hidden sm:flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-[#0B1326] border border-[#263D70]/60 cursor-pointer hover:border-[#9C8AE8]/50 transition-colors"
            title="Progres Pembelajaran Bab"
          >
            <div className="text-xs text-[#DCE9F8]">
              <span className="font-bold text-[#D9C18A]">{completedBabCount}</span>
              <span className="text-[#9C8AE8]">/{totalBabs} Bab</span>
            </div>
            <div className="w-16 h-1.5 bg-[#263D70] rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#6656B9] via-[#9C8AE8] to-[#D9C18A] rounded-full transition-all duration-500"
                style={{ width: `${(completedBabCount / totalBabs) * 100}%` }}
              />
            </div>
          </div>

          {/* Prominent Mobile Menu Button (Always Visible Inside Mobile Viewport) */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-[#263D70] to-[#394D91] hover:from-[#394D91] hover:to-[#6656B9] text-white border border-[#D9C18A]/50 shadow-sm transition-all cursor-pointer shrink-0"
            aria-label="Buka Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <>
                <X className="w-5 h-5 text-[#D9C18A]" />
                <span className="text-xs font-bold">Tutup</span>
              </>
            ) : (
              <>
                <Menu className="w-5 h-5 text-[#D9C18A]" />
                <span className="text-xs font-bold">Menu</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Immediately Visible Mobile Quick-Navigation Strip (So Beranda & Menu are found right away on first open) */}
      {!mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B1326]/95 border-t border-[#263D70]/40 px-3 py-2">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#263D70] to-[#6656B9] text-white font-semibold border border-[#D9C18A]/50 shadow-xs'
                      : 'bg-[#101C38]/80 text-[#DCE9F8] hover:text-white border border-[#263D70]/60'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#D9C18A]' : 'text-[#9C8AE8]'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B1326] border-t border-[#263D70]/60 px-4 py-4 space-y-2 animate-fadeIn">
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-[#263D70]/60 text-xs">
            <span className="text-[#9C8AE8]">Progres Belajar Siswa</span>
            <span className="font-bold text-[#D9C18A]">
              {completedBabCount} dari {totalBabs} Bab Selesai
            </span>
          </div>

          <div className="text-[11px] text-[#BAC7D5] pb-2">
            Guru Pengampu: <strong className="text-white">Achmad Fadlyh, S.Pd., M.Pd.</strong>
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#263D70] to-[#394D91] text-white font-semibold border-l-2 border-[#D9C18A]'
                    : 'text-[#DCE9F8] hover:bg-[#263D70]/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#D9C18A]' : 'text-[#9C8AE8]'}`} />
                  <span>{item.label}</span>
                </div>
              </button>
            );
          })}

          <div className="pt-3 mt-3 border-t border-[#263D70]/60 grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => {
                openProclamationModal();
                setMobileMenuOpen(false);
              }}
              className="p-2.5 rounded-xl bg-[#101C38] text-[#D9C18A] border border-[#263D70] flex items-center justify-center gap-1.5 font-medium cursor-pointer"
            >
              <ScrollText className="w-3.5 h-3.5" />
              <span>Naskah Asli</span>
            </button>
            <button
              onClick={() => {
                openFiguresModal();
                setMobileMenuOpen(false);
              }}
              className="p-2.5 rounded-xl bg-[#101C38] text-[#DCE9F8] border border-[#263D70] flex items-center justify-center gap-1.5 font-medium cursor-pointer"
            >
              <Users className="w-3.5 h-3.5 text-[#9C8AE8]" />
              <span>Galeri Tokoh</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
