import React from 'react';
import { ScrollText, Users, BookOpen, Clock, Award, PenTool, MessageSquare, ShieldCheck, GraduationCap } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
  openProclamationModal: () => void;
  openFiguresModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  openProclamationModal,
  openFiguresModal,
}) => {
  return (
    <footer className="bg-[#101C38] text-[#DCE9F8]/80 text-xs border-t border-[#263D70]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Col 1: Institutional & Teacher Identity */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3 text-white">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#263D70] to-[#6656B9] border border-[#D9C18A]/40 flex items-center justify-center font-editorial font-bold text-[#D9C18A] text-sm shadow-xs">
                HV
              </div>
              <span className="font-editorial font-bold text-base tracking-tight">
                HistoVerse <span className="text-[#D9C18A]">Smart Agent</span>
              </span>
            </div>
            <p className="text-[#DCE9F8]/70 text-xs leading-relaxed">
              Platform Edukasi Sejarah Digital Berbasis Kecerdasan Buatan untuk Peserta Didik Kelas XI Fase F UPT SMKN 5 Pinrang, Sulawesi Selatan.
            </p>
            <div className="text-[11px] font-medium text-[#D9C18A] bg-white/5 border border-white/10 p-3 rounded-2xl space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-white">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D9C18A]" />
                <span>Achmad Fadlyh, S.Pd., M.Pd.</span>
              </div>
              <div className="text-[10px] text-[#DCE9F8]/70">
                Guru Mata Pelajaran Sejarah • UPT SMKN 5 Pinrang
              </div>
            </div>
          </div>

          {/* Col 2: Fitur Utama */}
          <div className="space-y-3">
            <h4 className="font-editorial text-white font-semibold text-sm">
              Navigasi Belajar
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('materi')}
                  className="hover:text-[#D9C18A] transition-colors cursor-pointer flex items-center gap-2"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#6656B9]" />
                  <span>7 Bab Modul Pembelajaran</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('chat')}
                  className="hover:text-[#D9C18A] transition-colors cursor-pointer flex items-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#6656B9]" />
                  <span>Tanya Pak Achmad Fadlyh AI</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('linimasa')}
                  className="hover:text-[#D9C18A] transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Clock className="w-3.5 h-3.5 text-[#6656B9]" />
                  <span>Linimasa Kronologi 1945</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('kuis')}
                  className="hover:text-[#D9C18A] transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Award className="w-3.5 h-3.5 text-[#6656B9]" />
                  <span>Kuis Evaluasi Sejarah</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('refleksi')}
                  className="hover:text-[#D9C18A] transition-colors cursor-pointer flex items-center gap-2"
                >
                  <PenTool className="w-3.5 h-3.5 text-[#6656B9]" />
                  <span>Jurnal Refleksi Siswa</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Dokumen & Arsip */}
          <div className="space-y-3">
            <h4 className="font-editorial text-white font-semibold text-sm">
              Arsip & Dokumentasi
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={openProclamationModal}
                  className="hover:text-[#D9C18A] transition-colors cursor-pointer flex items-center gap-2"
                >
                  <ScrollText className="w-3.5 h-3.5 text-[#D9C18A]" />
                  <span>Naskah Klad vs Naskah Otentik</span>
                </button>
              </li>
              <li>
                <button
                  onClick={openFiguresModal}
                  className="hover:text-[#D9C18A] transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Users className="w-3.5 h-3.5 text-[#D9C18A]" />
                  <span>Galeri Pahlawan & Tokoh Kunci</span>
                </button>
              </li>
              <li className="text-[11px] text-[#DCE9F8]/60 pt-1 leading-relaxed">
                Rujukan: Arsip Nasional Republik Indonesia (ANRI) & Museum Perumusan Naskah Proklamasi Jakarta.
              </li>
            </ul>
          </div>

          {/* Col 4: School & Curriculum */}
          <div className="space-y-3">
            <h4 className="font-editorial text-white font-semibold text-sm">
              Profil Pendidikan Vokasi
            </h4>
            <p className="text-[#DCE9F8]/70 text-xs leading-relaxed">
              Membangun kompetensi abad 21 peserta didik kejuruan melalui pemahaman sejarah yang utuh, kritis, dan berintegritas.
            </p>
            <div className="text-[11px] text-[#DCE9F8]/60 pt-1">
              UPT SMKN 5 Pinrang • Kabupaten Pinrang, Provinsi Sulawesi Selatan.
            </div>
            <div className="pt-2 text-[11px] font-semibold text-[#D9C18A]">
              SMK Bisa • SMK Hebat • Siap Kerja & Berkarakter
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#DCE9F8]/60">
          <div>
            © {new Date().getFullYear()} HistoVerse Smart Agent • Disusun oleh Achmad Fadlyh, S.Pd., M.Pd. • UPT SMKN 5 Pinrang.
          </div>
          <div className="text-[#DCE9F8]/80 font-medium">
            Media Pembelajaran Sejarah Proklamasi Kemerdekaan Indonesia
          </div>
        </div>
      </div>
    </footer>
  );
};
