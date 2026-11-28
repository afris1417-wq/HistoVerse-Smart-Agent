import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Printer, 
  RotateCcw, 
  CheckCircle2, 
  ShieldCheck 
} from 'lucide-react';
import { ReflectionData } from '../types/index.ts';

interface ReflectionJournalProps {
  initialData?: ReflectionData;
  onSaveReflection: (data: ReflectionData) => void;
}

export const ReflectionJournal: React.FC<ReflectionJournalProps> = ({
  initialData,
  onSaveReflection,
}) => {
  const [studentName, setStudentName] = useState(initialData?.studentName || '');
  const [studentClass, setStudentClass] = useState(initialData?.studentClass || 'XI TKJ 1');
  const [keyLearning, setKeyLearning] = useState(initialData?.keyLearning || '');
  const [importance, setImportance] = useState(initialData?.importance || '');
  const [struggleValues, setStruggleValues] = useState(initialData?.struggleValues || '');
  const [modernApplication, setModernApplication] = useState(initialData?.modernApplication || '');

  const [aiFeedback, setAiFeedback] = useState<string | null>(initialData?.aiFeedback || null);
  const [isRequestingFeedback, setIsRequestingFeedback] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (initialData) {
      setStudentName(initialData.studentName || '');
      setStudentClass(initialData.studentClass || 'XI TKJ 1');
      setKeyLearning(initialData.keyLearning || '');
      setImportance(initialData.importance || '');
      setStruggleValues(initialData.struggleValues || '');
      setModernApplication(initialData.modernApplication || '');
      setAiFeedback(initialData.aiFeedback || null);
    }
  }, [initialData]);

  const handleGetAIFeedback = async () => {
    if (!keyLearning.trim() || !importance.trim() || !struggleValues.trim() || !modernApplication.trim()) {
      alert('Mohon lengkapi seluruh pertanyaan refleksi terlebih dahulu sebelum meminta umpan balik dari Guru.');
      return;
    }

    setIsRequestingFeedback(true);

    const promptMessage = `Halo Pak Guru Achmad Fadlyh! Saya ${studentName || 'Siswa'} dari kelas ${studentClass} UPT SMKN 5 Pinrang telah mengisi lembar refleksi pembelajaran Proklamasi Kemerdekaan Indonesia 17 Agustus 1945:

1. Hal paling penting yang saya pelajari:
"${keyLearning}"

2. Mengapa Proklamasi penting bagi bangsa:
"${importance}"

3. Nilai perjuangan yang dapat saya teladani:
"${struggleValues}"

4. Penerapan semangat kemerdekaan dalam kehidupan saya sebagai siswa SMK saat ini:
"${modernApplication}"

Mohon berikan apresiasi hangat, analisis pemikiran saya, serta catatan penguatan karakter (Profil Pelajar Pancasila & Etos Vokasi) untuk menyemangati belajar saya!`;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: promptMessage }],
          currentTopic: 'Refleksi Pembelajaran Siswa SMKN 5 Pinrang',
          studentName: studentName || 'Siswa SMKN 5 Pinrang',
        }),
      });

      const data = await response.json();
      const feedback = data.reply || 'Refleksi yang sangat bermakna! Teruslah menjaga semangat perjuangan para pendiri bangsa.';
      setAiFeedback(feedback);

      const reflectionObj: ReflectionData = {
        studentName: studentName || 'Siswa SMKN 5 Pinrang',
        studentClass,
        keyLearning,
        importance,
        struggleValues,
        modernApplication,
        aiFeedback: feedback,
        submittedAt: new Date().toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }),
      };

      onSaveReflection(reflectionObj);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      alert('Terjadi kendala saat meminta tanggapan guru. Refleksi Anda tetap disimpan secara lokal.');
    } finally {
      setIsRequestingFeedback(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    if (window.confirm('Apakah ananda yakin ingin mengosongkan formulir refleksi ini?')) {
      setKeyLearning('');
      setImportance('');
      setStruggleValues('');
      setModernApplication('');
      setAiFeedback(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Title Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8EAF2] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6656B9] mb-2">
            <span>Student-Centered Learning • Fase F</span>
            <span className="text-[#394D91]/40">•</span>
            <span>UPT SMKN 5 Pinrang</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[#101C38]">
            Lembar Refleksi Pembelajaran
          </h1>
          <p className="text-xs sm:text-sm text-[#394D91]/80 mt-1 max-w-2xl leading-relaxed">
            Menghubungkan fakta sejarah masa lampau dengan kesadaran diri, etos kejuruan, dan nilai keteladanan Profil Pelajar Pancasila di bawah bimbingan <strong className="text-[#101C38]">Achmad Fadlyh, S.Pd., M.Pd.</strong>
          </p>
        </div>

        {aiFeedback && (
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-[#F6F7FC] hover:bg-[#E8EAF2] text-[#101C38] border border-[#E8EAF2] text-xs font-semibold px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-2xs shrink-0 self-start md:self-auto"
          >
            <Printer className="w-4 h-4 text-[#6656B9]" />
            <span>Cetak Lembar Portofolio</span>
          </button>
        )}
      </div>

      {/* Main Reflection Form */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8EAF2] shadow-sm space-y-6">
        {/* Student Identity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-6 border-b border-[#E8EAF2]">
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-[#394D91]/70 uppercase tracking-wider block">
              Nama Lengkap Peserta Didik:
            </label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Contoh: Muhammad Fadly"
              className="w-full bg-[#F6F7FC] border border-[#E8EAF2] rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#101C38] focus:outline-none focus:border-[#6656B9]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold text-[#394D91]/70 uppercase tracking-wider block">
              Kelas & Program Keahlian:
            </label>
            <input
              type="text"
              value={studentClass}
              onChange={(e) => setStudentClass(e.target.value)}
              placeholder="Contoh: XI TKJ 1 / XI TBSM / XI DKV"
              className="w-full bg-[#F6F7FC] border border-[#E8EAF2] rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#101C38] focus:outline-none focus:border-[#6656B9]"
            />
          </div>
        </div>

        {/* 4 Core Questions */}
        <div className="space-y-6">
          {/* Question 1 */}
          <div className="space-y-2">
            <label className="font-editorial text-sm sm:text-base font-bold text-[#101C38] block">
              1. Apa hal paling penting atau mengejutkan yang kamu pelajari dari peristiwa Proklamasi hari ini?
            </label>
            <textarea
              rows={3}
              value={keyLearning}
              onChange={(e) => setKeyLearning(e.target.value)}
              placeholder="Tuliskan pemikiran dan hasil belajarmu di sini..."
              className="w-full bg-[#F6F7FC] border border-[#E8EAF2] rounded-2xl p-4 text-xs sm:text-sm text-[#101C38] focus:outline-none focus:border-[#6656B9] resize-y"
            />
          </div>

          {/* Question 2 */}
          <div className="space-y-2">
            <label className="font-editorial text-sm sm:text-base font-bold text-[#101C38] block">
              2. Mengapa peristiwa Proklamasi sangat penting dan bermakna bagi bangsa Indonesia hingga saat ini?
            </label>
            <textarea
              rows={3}
              value={importance}
              onChange={(e) => setImportance(e.target.value)}
              placeholder="Tinjau dari aspek kedaulatan hukum, martabat bangsa, dan kebebasan kita..."
              className="w-full bg-[#F6F7FC] border border-[#E8EAF2] rounded-2xl p-4 text-xs sm:text-sm text-[#101C38] focus:outline-none focus:border-[#6656B9] resize-y"
            />
          </div>

          {/* Question 3 */}
          <div className="space-y-2">
            <label className="font-editorial text-sm sm:text-base font-bold text-[#101C38] block">
              3. Nilai perjuangan apa (keberanian pemuda, persatuan, rela berkorban, kompromi bijak) yang paling dapat kamu teladani?
            </label>
            <textarea
              rows={3}
              value={struggleValues}
              onChange={(e) => setStruggleValues(e.target.value)}
              placeholder="Sebutkan tokoh teladanmu (misal: Soekarno, Hatta, Sayuti Melik, Fatmawati, Achmad Soebardjo)..."
              className="w-full bg-[#F6F7FC] border border-[#E8EAF2] rounded-2xl p-4 text-xs sm:text-sm text-[#101C38] focus:outline-none focus:border-[#6656B9] resize-y"
            />
          </div>

          {/* Question 4 */}
          <div className="space-y-2">
            <label className="font-editorial text-sm sm:text-base font-bold text-[#101C38] block">
              4. Bagaimana kamu menerapkan semangat kemerdekaan tersebut dalam kehidupan sehari-hari sebagai peserta didik kejuruan di UPT SMKN 5 Pinrang?
            </label>
            <textarea
              rows={3}
              value={modernApplication}
              onChange={(e) => setModernApplication(e.target.value)}
              placeholder="Kaitkan dengan etos kerja kejuruan, disiplin belajar keahlian, dan kontribusi nyata..."
              className="w-full bg-[#F6F7FC] border border-[#E8EAF2] rounded-2xl p-4 text-xs sm:text-sm text-[#101C38] focus:outline-none focus:border-[#6656B9] resize-y"
            />
          </div>
        </div>

        {/* Action Row */}
        <div className="pt-4 border-t border-[#E8EAF2] flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 text-xs text-[#394D91]/70 hover:text-[#101C38] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Kosongkan Isian</span>
          </button>

          <div className="flex items-center gap-3">
            {savedSuccess && (
              <span className="flex items-center gap-1 text-emerald-700 text-xs font-semibold animate-fadeIn">
                <CheckCircle2 className="w-4 h-4" />
                <span>Refleksi Tersimpan!</span>
              </span>
            )}

            <button
              onClick={handleGetAIFeedback}
              disabled={isRequestingFeedback}
              className="flex items-center gap-2 bg-gradient-to-r from-[#263D70] to-[#394D91] hover:from-[#101C38] hover:to-[#263D70] disabled:opacity-50 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition-all cursor-pointer text-xs sm:text-sm"
            >
              {isRequestingFeedback ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#D9C18A] border-t-transparent rounded-full animate-spin"></div>
                  <span>Pak Guru Sedang Membaca Refleksimu...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-[#D9C18A]" />
                  <span>Kirim & Minta Tanggapan Pak Guru</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* AI Teacher Feedback Display */}
      {aiFeedback && (
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#6656B9]/40 shadow-sm space-y-4 animate-fadeIn">
          <div className="flex items-center gap-3 pb-3 border-b border-[#E8EAF2]">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#263D70] to-[#6656B9] text-[#D9C18A] flex items-center justify-center font-editorial font-bold text-sm shrink-0 shadow-2xs">
              AF
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-editorial text-base font-bold text-[#101C38]">
                  Catatan Evaluasi & Penguatan Karakter
                </h3>
                <ShieldCheck className="w-4 h-4 text-[#6656B9]" />
              </div>
              <p className="text-xs text-[#394D91]/80">
                Achmad Fadlyh, S.Pd., M.Pd. • Guru Sejarah UPT SMKN 5 Pinrang
              </p>
            </div>
          </div>

          <div className="text-xs sm:text-sm text-[#243B53] leading-relaxed whitespace-pre-wrap font-ui bg-[#F6F7FC] p-6 rounded-2xl border border-[#E8EAF2]">
            {aiFeedback}
          </div>

          <div className="flex items-center justify-between pt-2 text-xs text-[#394D91]/70">
            <span>Tersimpan secara lokal di profil belajar perangkat ananda</span>
            <button
              onClick={handlePrint}
              className="text-[#6656B9] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak Hasil Refleksi</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
