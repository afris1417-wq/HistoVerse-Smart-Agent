import React, { useState } from 'react';
import { X, Users, MessageSquare } from 'lucide-react';
import { HISTORICAL_FIGURES } from '../data/historyData.ts';
import { HistoricalFigure } from '../types/index.ts';

interface HistoricalFiguresModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAskTeacher: (prompt: string, topic: string) => void;
}

export const HistoricalFiguresModal: React.FC<HistoricalFiguresModalProps> = ({
  isOpen,
  onClose,
  onAskTeacher,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<string>('semua');
  const [selectedFigure, setSelectedFigure] = useState<HistoricalFigure>(HISTORICAL_FIGURES[0]);

  if (!isOpen) return null;

  const filteredFigures = categoryFilter === 'semua'
    ? HISTORICAL_FIGURES
    : HISTORICAL_FIGURES.filter((f) => f.category === categoryFilter);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#101C38]/80 backdrop-blur-xs animate-fadeIn overflow-y-auto">
      <div 
        className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl border border-[#394D91]/30 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#101C38] via-[#263D70] to-[#394D91] text-white p-6 flex items-center justify-between border-b border-[#394D91]/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-[#D9C18A]/40 flex items-center justify-center text-[#D9C18A]">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-editorial text-lg sm:text-xl font-bold text-white">
                Galeri Pahlawan & Tokoh Kunci Proklamasi
              </h3>
              <p className="text-xs text-[#DCE9F8]">
                Rekam jejak para pejuang kemerdekaan 17 Agustus 1945 • UPT SMKN 5 Pinrang
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#DCE9F8] hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
            aria-label="Tutup Modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto bg-[#F6F7FC]">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 pb-2 border-b border-[#E8EAF2]">
            {[
              { id: 'semua', label: 'Semua Tokoh' },
              { id: 'proklamator', label: 'Dwitunggal Proklamator' },
              { id: 'pemuda', label: 'Golongan Pemuda' },
              { id: 'tua', label: 'Golongan Tua' },
              { id: 'pendukung', label: 'Tokoh Pendukung' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  categoryFilter === cat.id
                    ? 'bg-gradient-to-r from-[#263D70] to-[#394D91] text-white shadow-xs'
                    : 'bg-white text-[#394D91]/70 hover:text-[#101C38] border border-[#E8EAF2]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid Layout: Figure Cards and Detailed Spotlight */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* List of figures */}
            <div className="lg:col-span-5 space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
              {filteredFigures.map((figure) => {
                const isSelected = selectedFigure.id === figure.id;
                return (
                  <div
                    key={figure.id}
                    onClick={() => setSelectedFigure(figure)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                      isSelected
                        ? 'bg-white border-[#6656B9] shadow-xs ring-1 ring-[#6656B9]/30'
                        : 'bg-white border-[#E8EAF2] hover:border-[#6656B9]/50'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-editorial font-bold text-sm shrink-0 ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#263D70] to-[#6656B9] text-[#D9C18A]'
                          : 'bg-[#F6F7FC] text-[#101C38] border border-[#E8EAF2]'
                      }`}
                    >
                      {figure.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-xs sm:text-sm text-[#101C38] truncate">
                        {figure.name}
                      </h4>
                      <p className="text-[11px] text-[#394D91]/70 truncate">{figure.title}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Spotlight Card */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#E8EAF2] space-y-5 flex flex-col justify-between shadow-xs">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#6656B9] uppercase tracking-wider">
                    {selectedFigure.category}
                  </span>
                  <span className="text-[#394D91]/60">Tokoh Kemerdekaan RI</span>
                </div>

                <div>
                  <h3 className="font-editorial text-2xl font-bold text-[#101C38] leading-tight">
                    {selectedFigure.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#394D91]/80 font-medium mt-0.5">
                    {selectedFigure.title}
                  </p>
                </div>

                <div className="space-y-3 text-xs sm:text-sm text-[#243B53]">
                  <div>
                    <strong className="block text-[#101C38] font-semibold mb-1">
                      Peran Strategis:
                    </strong>
                    <p className="leading-relaxed">
                      {selectedFigure.role}
                    </p>
                  </div>

                  <div>
                    <strong className="block text-[#101C38] font-semibold mb-1">
                      Sumbangsih Utama:
                    </strong>
                    <p className="leading-relaxed">
                      {selectedFigure.contribution}
                    </p>
                  </div>

                  {selectedFigure.quote && (
                    <blockquote className="p-4 rounded-2xl bg-[#F6F7FC] border border-[#D9C18A]/50 text-xs font-editorial italic text-[#101C38] leading-relaxed">
                      “{selectedFigure.quote}”
                    </blockquote>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-[#E8EAF2] flex justify-end">
                <button
                  onClick={() => {
                    onClose();
                    onAskTeacher(
                      `Pak Achmad Fadlyh, tolong ceritakan lebih banyak tentang biografi perjuangan dan peran penting ${selectedFigure.name} dalam peristiwa Proklamasi Kemerdekaan Indonesia.`,
                      `Biografi Tokoh - ${selectedFigure.name}`
                    );
                  }}
                  className="flex items-center gap-2 bg-gradient-to-r from-[#263D70] to-[#394D91] hover:from-[#101C38] hover:to-[#263D70] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-xs"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#D9C18A]" />
                  <span>Tanyakan Tokoh Ini ke Pak Achmad Fadlyh</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
