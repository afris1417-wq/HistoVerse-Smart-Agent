import React, { useState, useEffect, useRef } from 'react';
import { X, FileText, Sparkles, ScrollText, Volume2, Square } from 'lucide-react';
import { PROCLAMATION_AUTHENTIC_DATA } from '../data/historyData.ts';
import { 
  getIndonesianMaleVoice, 
  prepareIndonesianMaleTeacherSpeech,
  playTeacherVoiceStream,
  primeAudioPlayback,
  AudioPlaybackHandle
} from '../utils/speechHelper.ts';

interface ProclamationTextModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAskTeacher: (prompt: string, topic: string) => void;
}

export const ProclamationTextModal: React.FC<ProclamationTextModalProps> = ({
  isOpen,
  onClose,
  onAskTeacher,
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const playbackHandleRef = useRef<AudioPlaybackHandle | null>(null);

  useEffect(() => {
    return () => {
      if (playbackHandleRef.current) {
        playbackHandleRef.current.stop();
        playbackHandleRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!isOpen) return null;

  const fallbackSpeech = (text: string) => {
    setIsLoadingAudio(false);
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setIsPlayingAudio(false);
      return;
    }

    window.speechSynthesis.cancel();
    window.speechSynthesis.resume();
    setIsPlayingAudio(true);

    const voices = window.speechSynthesis.getVoices();
    const voiceConfig = getIndonesianMaleVoice(voices, 0.88);

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    if (voiceConfig.voice) {
      utterance.voice = voiceConfig.voice;
    }
    utterance.pitch = voiceConfig.pitch;
    utterance.rate = 0.85;

    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleReciteProclamation = () => {
    primeAudioPlayback();

    if (isPlayingAudio || isLoadingAudio) {
      if (playbackHandleRef.current) {
        playbackHandleRef.current.stop();
        playbackHandleRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlayingAudio(false);
      setIsLoadingAudio(false);
      return;
    }

    setIsLoadingAudio(true);
    const speechText = `Proklamasi. Kami bangsa Indonesia dengan ini menjatakan kemerdekaan Indonesia. Hal-hal jang mengenai pemindahan kekoeasaan dan lain-lain, diselenggarakan dengan tjara saksama dan dalam tempoh jang sesingkat-singkatnja. Djakarta, hari tujuh belas boelan delapan tahoen nol lima. Atas nama bangsa Indonesia. Soekarno, Hatta.`;

    playbackHandleRef.current = playTeacherVoiceStream(
      speechText,
      0.90,
      () => {
        setIsLoadingAudio(false);
        setIsPlayingAudio(true);
      },
      () => {
        setIsLoadingAudio(false);
        setIsPlayingAudio(false);
      },
      (err) => {
        console.warn('Teacher stream error in modal, trying fallback:', err);
        fallbackSpeech(speechText);
      }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F1C2E]/80 backdrop-blur-xs animate-fadeIn overflow-y-auto">
      <div 
        className="bg-[#FAF7F2] w-full max-w-4xl rounded-3xl shadow-2xl border border-[#D6B56D]/40 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#14243A] text-[#FAF7F2] p-6 flex items-center justify-between border-b border-[#243B53]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#243B53] border border-[#D6B56D]/40 flex items-center justify-center text-[#D6B56D]">
              <ScrollText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#FAF7F2]">
                Perbandingan Dokumen Autentik Proklamasi
              </h3>
              <p className="text-xs text-[#BAC7D5]">
                Naskah Klad (Tulisan Tangan Bung Karno) vs Naskah Otentik (Ketik Sayuti Melik)
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              if (isPlayingAudio && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
              }
              onClose();
            }}
            className="p-2 text-[#829AB1] hover:text-[#FAF7F2] hover:bg-[#243B53] rounded-xl transition-colors cursor-pointer"
            aria-label="Tutup Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[80vh] overflow-y-auto">
          {/* Solemn Recital Banner */}
          <div className="bg-[#14243A] rounded-2xl p-4 sm:p-5 border border-[#D6B56D]/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#FAF7F2]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#243B53] text-[#D6B56D] border border-[#D6B56D]/30 flex items-center justify-center shrink-0">
                <Volume2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#D6B56D] uppercase tracking-wider">
                  Dengarkan Pembacaan Khidmat Teks Proklamasi
                </h4>
                <p className="text-[11px] text-[#BAC7D5]">
                  Pelafalan khidmat berwibawa oleh Pak Fadly (Suara Laki-Laki Dewasa • Bahasa Indonesia)
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReciteProclamation}
              className={`shrink-0 py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                isPlayingAudio || isLoadingAudio
                  ? 'bg-rose-50 text-[#A83232] border border-rose-300 shadow-sm'
                  : 'bg-[#D6B56D] hover:bg-[#C29F52] text-[#14243A] shadow-sm'
              }`}
            >
              {isLoadingAudio ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#A83232] border-t-transparent rounded-full animate-spin"></div>
                  <span>Menyiapkan Audio...</span>
                </>
              ) : isPlayingAudio ? (
                <>
                  <Square className="w-4 h-4 fill-current text-[#A83232]" />
                  <span>Hentikan Pembacaan</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" />
                  <span>Putar Teks Proklamasi</span>
                </>
              )}
            </button>
          </div>

          {/* Side-by-side Documents */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Naskah Klad */}
            <div className="bg-[#F5F1E8] rounded-2xl p-6 border border-[#E3DAC9] space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-semibold text-[#A98336] uppercase tracking-wider">
                    1. Naskah Klad (Konsep Tulis Tangan)
                  </span>
                  <span className="text-[#627D98]">17 Agt 1945 (Dini Hari)</span>
                </div>
                <p className="text-xs text-[#486581] mb-3">
                  Tulisan tangan asli Ir. Soekarno di ruang makan rumah Tadashi Maeda.
                </p>

                <div className="bg-[#FAF7F2] border border-[#D6B56D]/50 rounded-xl p-4 font-mono text-xs sm:text-sm text-[#14243A] leading-relaxed shadow-inner">
                  <pre className="whitespace-pre-wrap font-editorial">
                    {PROCLAMATION_AUTHENTIC_DATA.naskahKlad}
                  </pre>
                </div>
              </div>

              <p className="text-[11px] text-[#627D98] italic pt-2 border-t border-[#E3DAC9]">
                Diselamatkan oleh B.M. Diah dari keranjang sampah setelah diketik.
              </p>
            </div>

            {/* Naskah Otentik */}
            <div className="bg-white rounded-2xl p-6 border border-[#E3DAC9] space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-semibold text-[#14243A] uppercase tracking-wider">
                    2. Naskah Otentik (Ketik Resmi)
                  </span>
                  <span className="text-[#627D98]">17 Agt 1945 (Subuh)</span>
                </div>
                <p className="text-xs text-[#486581] mb-3">
                  Diketikan Sayuti Melik dengan mesin ketik pinjaman AL Jerman.
                </p>

                <div className="bg-[#FAF7F2] border border-[#E3DAC9] rounded-xl p-4 font-mono text-xs sm:text-sm text-[#14243A] leading-relaxed shadow-xs">
                  <pre className="whitespace-pre-wrap font-mono">
                    {PROCLAMATION_AUTHENTIC_DATA.naskahOtentik}
                  </pre>
                </div>
              </div>

              <p className="text-[11px] text-[#627D98] italic pt-2 border-t border-[#E3DAC9]">
                Dokumen kenegaraan yang dibacakan pukul 10.00 WIB di Pegangsaan Timur 56.
              </p>
            </div>
          </div>

          {/* Table of Differences */}
          <div className="space-y-4">
            <h4 className="font-editorial text-base sm:text-lg font-bold text-[#14243A] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#A98336]" />
              <span>4 Perbedaan Kunci Naskah Klad dan Otentik:</span>
            </h4>

            <div className="space-y-3">
              {PROCLAMATION_AUTHENTIC_DATA.perubahanPenting.map((diff, dIdx) => (
                <div key={dIdx} className="bg-white rounded-2xl p-4 border border-[#E3DAC9] text-xs space-y-2">
                  <div className="font-bold text-[#14243A]">{diff.bagian}</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="bg-[#FAF7F2] p-2.5 rounded-lg border border-[#E3DAC9]">
                      <span className="text-[#627D98] block mb-0.5 font-medium">Versi Tulis Tangan (Klad):</span>
                      <span className="font-mono text-[#14243A] font-semibold">{diff.klad}</span>
                    </div>
                    <div className="bg-[#FAF7F2] p-2.5 rounded-lg border border-[#E3DAC9]">
                      <span className="text-[#627D98] block mb-0.5 font-medium">Versi Ketik (Otentik):</span>
                      <span className="font-mono text-[#14243A] font-semibold">{diff.otentik}</span>
                    </div>
                  </div>
                  <p className="text-[#627D98] italic pt-1">
                    <strong>Alasan Sejarah:</strong> {diff.alasan}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Action Row */}
          <div className="bg-[#14243A] text-[#FAF7F2] rounded-2xl p-5 border border-[#243B53] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h5 className="font-editorial text-sm font-bold text-[#D6B56D]">
                Ingin Mengkaji Dokumen Ini Lebih Lanjut?
              </h5>
              <p className="text-xs text-[#BAC7D5]">
                Tanyakan analisis filosofis dan historis naskah kepada Guru Sejarah Virtual.
              </p>
            </div>
            <button
              onClick={() => {
                onClose();
                onAskTeacher(
                  'Pak Guru, mengapa rumusan naskah Proklamasi Indonesia dibuat begitu singkat dan padat hanya dalam dua alinea? Apa makna filosofis di baliknya?',
                  'Naskah Proklamasi Kemerdekaan'
                );
              }}
              className="shrink-0 bg-[#D6B56D] hover:bg-[#C29F52] text-[#14243A] font-bold text-xs px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
            >
              Tanya Guru AI
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
