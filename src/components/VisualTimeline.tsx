import React, { useState } from 'react';
import { 
  MapPin, 
  Users, 
  ChevronRight, 
  MessageSquare,
  Flag
} from 'lucide-react';
import { TIMELINE_EVENTS } from '../data/historyData.ts';

interface VisualTimelineProps {
  onAskTeacher: (prompt: string, topic: string) => void;
}

export const VisualTimeline: React.FC<VisualTimelineProps> = ({ onAskTeacher }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('semua');
  const [expandedEventId, setExpandedEventId] = useState<string | null>(TIMELINE_EVENTS[6].id); // 17 August by default

  const filteredEvents = selectedCategory === 'semua'
    ? TIMELINE_EVENTS
    : TIMELINE_EVENTS.filter((e) => e.category === selectedCategory);

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-16">
      {/* Editorial Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8EAF2] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6656B9] mb-2">
            <span>Kronologi Bersejarah 1945</span>
            <span className="text-[#394D91]/40">•</span>
            <span>Detik-Detik Kemerdekaan RI</span>
          </div>
          <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[#101C38]">
            Linimasa Peristiwa Proklamasi
          </h1>
          <p className="text-xs sm:text-sm text-[#394D91]/80 mt-1 max-w-2xl leading-relaxed">
            Menelusuri jam demi jam detik genting kemerdekaan: dari pengeboman Hiroshima pada 6 Agustus hingga pembentukan fondasi negara pada 18 Agustus 1945.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-1.5 p-1.5 bg-[#F6F7FC] rounded-2xl border border-[#E8EAF2] shrink-0">
          {[
            { id: 'semua', label: 'Semua Peristiwa' },
            { id: 'puncak', label: 'Puncak (17 Agt)' },
            { id: 'peristiwa-kunci', label: 'Peristiwa Kunci' },
            { id: 'militer', label: 'Militer PD II' },
            { id: 'diplomasi', label: 'Diplomasi' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-[#263D70] to-[#394D91] text-white shadow-xs'
                  : 'text-[#394D91]/70 hover:text-[#101C38] hover:bg-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Gold & Violet Accented Editorial Timeline */}
      <div className="relative pl-6 sm:pl-10 space-y-8 before:absolute before:left-3 sm:before:left-5 before:top-4 before:bottom-4 before:w-0.5 before:bg-gradient-to-b before:from-[#6656B9] before:via-[#D9C18A] before:to-[#263D70]">
        {filteredEvents.map((event) => {
          const isExpanded = expandedEventId === event.id;
          const isPuncak = event.category === 'puncak';

          return (
            <div key={event.id} className="relative group">
              {/* Node Anchor */}
              <div
                className={`absolute -left-6 sm:-left-10 top-5 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center border-2 border-white transition-all shadow-xs ${
                  isPuncak
                    ? 'bg-[#A83232] text-white ring-4 ring-[#A83232]/20'
                    : isExpanded
                    ? 'bg-[#6656B9] text-white ring-2 ring-[#6656B9]/20'
                    : 'bg-[#D9C18A] text-[#101C38]'
                }`}
              >
                {isPuncak ? (
                  <Flag className="w-3 h-3 text-white" />
                ) : (
                  <div className="w-1.5 h-1.5 rounded-full bg-current" />
                )}
              </div>

              {/* Event Content Card */}
              <div
                className={`rounded-3xl border transition-all ${
                  isPuncak
                    ? 'bg-white border-[#D9C18A] shadow-md ring-1 ring-[#D9C18A]/40'
                    : isExpanded
                    ? 'bg-white border-[#6656B9] shadow-md'
                    : 'bg-white border-[#E8EAF2] hover:border-[#6656B9]/50 shadow-2xs hover:shadow-xs'
                }`}
              >
                {/* Clickable Card Header */}
                <div
                  onClick={() => setExpandedEventId(isExpanded ? null : event.id)}
                  className="p-6 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-editorial font-bold text-sm text-[#A83232]">
                        {event.date}
                      </span>
                      {event.time && (
                        <>
                          <span className="text-[#394D91]/40">/</span>
                          <span className="text-[#394D91] font-medium">{event.time}</span>
                        </>
                      )}
                      <span className="text-[#394D91]/40">/</span>
                      <span className="text-[11px] text-[#6656B9] uppercase tracking-wider font-semibold">
                        {event.category}
                      </span>
                    </div>

                    <h2 className="font-editorial text-lg sm:text-xl font-bold text-[#101C38] group-hover:text-[#6656B9] transition-colors">
                      {event.title}
                    </h2>

                    <div className="flex items-center gap-1.5 text-xs text-[#394D91]/80 font-medium pt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-[#6656B9]" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <div className="shrink-0 self-end sm:self-center">
                    <span className="text-xs font-semibold text-[#394D91]/70 group-hover:text-[#101C38] flex items-center gap-1">
                      <span>{isExpanded ? 'Tutup' : 'Buka Detail'}</span>
                      <ChevronRight
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-90 text-[#6656B9]' : ''
                        }`}
                      />
                    </span>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="px-6 pb-6 space-y-5 border-t border-[#E8EAF2] pt-4 animate-fadeIn">
                    <p className="text-xs sm:text-sm text-[#243B53] leading-relaxed">
                      {event.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="bg-[#F6F7FC] p-4 rounded-2xl border border-[#E8EAF2]">
                        <strong className="block text-[#101C38] font-semibold mb-1">
                          Konteks Historis:
                        </strong>
                        <p className="text-[#394D91]/80 leading-relaxed">
                          {event.historicalContext}
                        </p>
                      </div>

                      <div className="bg-[#F6F7FC] p-4 rounded-2xl border border-[#E8EAF2]">
                        <strong className="block text-[#101C38] font-semibold mb-1">
                          Dampak & Pengaruh:
                        </strong>
                        <p className="text-[#394D91]/80 leading-relaxed">
                          {event.impact}
                        </p>
                      </div>
                    </div>

                    {/* Figures Tag List */}
                    <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                      <Users className="w-3.5 h-3.5 text-[#6656B9] mr-1" />
                      <span className="font-semibold text-[#101C38]">Tokoh Kunci:</span>
                      {event.figures.map((fig, fIdx) => (
                        <span
                          key={fIdx}
                          className="bg-[#F6F7FC] text-[#101C38] px-2.5 py-1 rounded-lg border border-[#E8EAF2] font-medium"
                        >
                          {fig}
                        </span>
                      ))}
                    </div>

                    {/* Action to chat with Virtual Teacher */}
                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={() =>
                          onAskTeacher(
                            `Pak Achmad Fadlyh, tolong jelaskan lebih mendalam peristiwa "${event.title}" pada ${event.date} dan bagaimana pengaruhnya terhadap proklamasi kemerdekaan.`,
                            `Linimasa - ${event.title}`
                          )
                        }
                        className="flex items-center gap-2 bg-gradient-to-r from-[#263D70] to-[#394D91] hover:from-[#101C38] hover:to-[#263D70] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-xs"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-[#D9C18A]" />
                        <span>Tanyakan Peristiwa Ini ke Pak Achmad Fadlyh</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
