import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Send, 
  RotateCcw, 
  Copy, 
  Check, 
  Volume2, 
  Lightbulb, 
  Sparkles, 
  Edit2, 
  CheckCircle2, 
  Play, 
  Square, 
  ShieldCheck,
  User,
  Radio,
  Sliders,
  Award
} from 'lucide-react';
import { ChatMessage } from '../types/index.ts';
import {
  prepareIndonesianMaleTeacherSpeech,
  getIndonesianMaleVoice,
  splitTextIntoSentences,
  playBase64Audio,
  playTeacherVoiceStream,
  primeAudioPlayback,
  AudioPlaybackHandle,
  getOrCreateAudioContext
} from '../utils/speechHelper.ts';

interface ChatTeacherProps {
  initialPrompt?: string;
  currentTopic?: string;
  studentName?: string;
  onUpdateStudentName?: (name: string) => void;
  onIncrementChatCount: () => void;
  onNavigateToModule?: (babId: number) => void;
}

const DEFAULT_QUESTIONS = [
  'Mengapa Jepang akhirnya menyerah tanpa syarat kepada Sekutu?',
  'Apa yang melatarbelakangi drama ketegangan peristiwa Rengasdengklok?',
  'Siapa saja tokoh kunci dalam perumusan naskah di rumah Maeda?',
  'Bagaimana suasana sakral saat Bung Karno membacakan Proklamasi?',
  'Apa makna kemerdekaan sebagai "jembatan emas" bagi pelajar SMK?',
];

const getInitialGreeting = (name?: string): ChatMessage => ({
  id: 'msg-init-1',
  role: 'assistant',
  content: name && name.trim() !== ''
    ? `Salam hangat dan semangat kebangsaan, **Ananda ${name.trim()}**! Selamat datang di **HistoVerse Smart Agent UPT SMKN 5 Pinrang**.

Saya adalah **Pak Achmad Fadlyh, S.Pd., M.Pd.**, Guru Mata Pelajaran Sejarah ananda. Di ruang ini, kita akan bersama-sama menelusuri secara kritis setiap babak penting detik-detik Proklamasi Kemerdekaan Republik Indonesia 17 Agustus 1945.

Ananda ${name.trim()} dapat menanyakan apa saja, meminta analisis fakta arsip, menguji nalar kritis, hingga berdiskusi mengenai makna kemerdekaan:
1. **Latar belakang & kekalahan Jepang dalam Perang Pasifik**
2. **Dinamika ketegangan Rengasdengklok & peran kaum pemuda**
3. **Malam perumusan teks naskah di kediaman Tadashi Maeda**
4. **Detik-detik sakral pembacaan proklamasi di Pegangsaan Timur 56**
5. **Makna yuridis, politis, sosiologis, dan relevansinya bagi pelajar SMK**

Topik atau pertanyaan mana yang paling membuat Ananda ${name.trim()} penasaran hari ini? Silakan ajukan pertanyaanmu!`
    : `Salam hangat dan semangat kebangsaan, ananda! Selamat datang di **HistoVerse Smart Agent UPT SMKN 5 Pinrang**.

Saya adalah **Pak Achmad Fadlyh, S.Pd., M.Pd.**, Guru Mata Pelajaran Sejarah ananda. Di ruang ini, kita akan bersama-sama menelusuri secara kritis setiap babak penting detik-detik Proklamasi Kemerdekaan Republik Indonesia 17 Agustus 1945.

Tuliskan nama ananda pada kolom identitas di panel kiri agar Pak Guru dapat menyapamu secara langsung dan lebih akrab! Ananda dapat menanyakan apa saja seputar peristiwa bersejarah bangsa kita.`,
  timestamp: 'Baru saja',
});

const TOPICS = [
  'Umum (Proklamasi 1945)',
  'Bab 1: Kondisi Menjelang Proklamasi',
  'Bab 2: Kekalahan Jepang (PD II)',
  'Bab 3: Peristiwa Rengasdengklok',
  'Bab 4: Perumusan Teks Proklamasi',
  'Bab 5: Pembacaan 17 Agustus 1945',
  'Bab 6: Tokoh-Tokoh Proklamasi',
  'Bab 7: Makna Kemerdekaan',
];

export const ChatTeacher: React.FC<ChatTeacherProps> = ({
  initialPrompt,
  currentTopic = 'Umum (Proklamasi 1945)',
  studentName: propStudentName,
  onUpdateStudentName,
  onIncrementChatCount,
}) => {
  // Student Name State with LocalStorage persistence
  const [nameInput, setNameInput] = useState<string>(() => {
    return propStudentName || localStorage.getItem('sejarah_student_name') || '';
  });
  const [activeStudentName, setActiveStudentName] = useState<string>(() => {
    return propStudentName || localStorage.getItem('sejarah_student_name') || '';
  });
  const [isEditingName, setIsEditingName] = useState<boolean>(() => {
    const saved = propStudentName || localStorage.getItem('sejarah_student_name') || '';
    return saved.trim() === '';
  });

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('sejarah_chat_history');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        console.error(e);
      }
    }
    const currentName = propStudentName || localStorage.getItem('sejarah_student_name') || '';
    return [getInitialGreeting(currentName)];
  });

  const [input, setInput] = useState(initialPrompt || '');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(currentTopic);
  const [autoSpeak, setAutoSpeak] = useState<boolean>(() => {
    const saved = localStorage.getItem('sejarah_auto_speak');
    return saved !== null ? saved === 'true' : true;
  });

  const toggleAutoSpeak = () => {
    setAutoSpeak((prev) => {
      const next = !prev;
      localStorage.setItem('sejarah_auto_speak', String(next));
      return next;
    });
  };

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    if (initialPrompt && initialPrompt.trim() !== '') {
      setInput(initialPrompt);
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }
  }, [initialPrompt]);

  useEffect(() => {
    localStorage.setItem('sejarah_chat_history', JSON.stringify(messages));
  }, [messages]);

  // Prime audio on any interaction anywhere on the window
  useEffect(() => {
    const handleFirstTouch = () => {
      primeAudioPlayback();
    };
    window.addEventListener('click', handleFirstTouch, { passive: true });
    window.addEventListener('touchstart', handleFirstTouch, { passive: true });
    window.addEventListener('keydown', handleFirstTouch, { passive: true });
    return () => {
      window.removeEventListener('click', handleFirstTouch);
      window.removeEventListener('touchstart', handleFirstTouch);
      window.removeEventListener('keydown', handleFirstTouch);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Save student name and trigger warm welcome from Pak Achmad Fadlyh
  const handleSaveName = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) return;

    setActiveStudentName(trimmed);
    setIsEditingName(false);
    localStorage.setItem('sejarah_student_name', trimmed);
    if (onUpdateStudentName) {
      onUpdateStudentName(trimmed);
    }

    const greetingMsg: ChatMessage = {
      id: `msg-asst-name-${Date.now()}`,
      role: 'assistant',
      content: `Halo **Ananda ${trimmed}**! Senang sekali bisa menyapa dan belajar bersama ananda hari ini dari kelas XI UPT SMKN 5 Pinrang. 

Pak Guru siap memandu dan berdiskusi seputar Proklamasi Kemerdekaan Indonesia. Ada topik atau pertanyaan apa yang ingin Ananda ${trimmed} diskusikan?`,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, greetingMsg]);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const messageContent = (textToSend || input).trim();
    if (!messageContent || isLoading) return;

    // Immediately prime audio playback synchronously during user click/keydown
    primeAudioPlayback();

    const userMessage: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      role: 'user',
      content: messageContent,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);
    onIncrementChatCount();

    const assistantMsgId = `msg-asst-${Date.now()}`;
    const placeholderAssistantMessage: ChatMessage = {
      id: assistantMsgId,
      role: 'assistant',
      content: '',
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, placeholderAssistantMessage]);
    let finalSpokenText = '';

    try {
      const response = await fetch('/api/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
          currentTopic: selectedTopic,
          studentName: activeStudentName,
        }),
      });

      if (!response.ok || !response.body) {
        throw new Error('Gagal menghubungi layanan streaming');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let accumulatedText = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.replace('data: ', '').trim();
            if (dataStr === '[DONE]') {
              break;
            }
            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.text) {
                accumulatedText += parsed.text;
                setMessages((prev) =>
                  prev.map((m) => (m.id === assistantMsgId ? { ...m, content: accumulatedText } : m))
                );
              }
            } catch (e) {
              // ignore
            }
          }
        }
      }

      if (accumulatedText.trim()) {
        finalSpokenText = accumulatedText.trim();
      } else {
        const fallbackRes = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
            currentTopic: selectedTopic,
            studentName: activeStudentName,
          }),
        });
        const data = await fallbackRes.json();
        const replyText = data.reply || 'Maaf, guru virtual sedang menyiapkan jawaban.';
        finalSpokenText = replyText;
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantMsgId ? { ...m, content: replyText } : m))
        );
      }
    } catch (err: any) {
      console.warn('Streaming error, trying fallback:', err);
      try {
        const fallbackRes = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
            currentTopic: selectedTopic,
            studentName: activeStudentName,
          }),
        });
        const data = await fallbackRes.json();
        const replyText = data.reply || 'Terjadi gangguan saat memproses jawaban.';
        finalSpokenText = replyText;
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantMsgId ? { ...m, content: replyText } : m))
        );
      } catch (e2) {
        const errorText = 'Maaf ananda, terjadi kendala koneksi ke server Guru Virtual. Mohon periksa koneksi internet dan coba kembali.';
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantMsgId ? { ...m, content: errorText } : m))
        );
      }
    } finally {
      setIsLoading(false);
      // Auto-Speak: If user has auto-speak enabled, automatically read the teacher's response
      if (autoSpeak && finalSpokenText) {
        setTimeout(() => {
          handleTextToSpeech(finalSpokenText, assistantMsgId);
        }, 200);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleResetChat = () => {
    if (window.confirm('Apakah ananda ingin mengulang dan membersihkan percakapan ini?')) {
      stopSpeaking();
      setMessages([getInitialGreeting(activeStudentName)]);
      localStorage.removeItem('sejarah_chat_history');
    }
  };

  const handleCopyText = (content: string, id: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Male Voice Synthesis Controls
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [isAudioLoading, setIsAudioLoading] = useState<boolean>(false);
  const [speechSpeed, setSpeechSpeed] = useState<number>(0.92);
  const [activeVoiceInfo, setActiveVoiceInfo] = useState<string>('Pak Achmad Fadlyh (Suara Laki-Laki Dewasa Asli • id-ID-ArdiNeural)');

  const audioPlaybackHandleRef = useRef<AudioPlaybackHandle | null>(null);
  const speechQueueRef = useRef<string[]>([]);
  const isCancelledRef = useRef<boolean>(false);
  const keepAliveIntervalRef = useRef<any>(null);
  const activeUtterancesRef = useRef<SpeechSynthesisUtterance[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }
  }, []);

  const stopSpeaking = useCallback(() => {
    isCancelledRef.current = true;
    speechQueueRef.current = [];
    activeUtterancesRef.current = [];
    if (keepAliveIntervalRef.current) {
      clearInterval(keepAliveIntervalRef.current);
      keepAliveIntervalRef.current = null;
    }
    if (audioPlaybackHandleRef.current) {
      audioPlaybackHandleRef.current.stop();
      audioPlaybackHandleRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsAudioLoading(false);
    setSpeakingMsgId(null);
  }, []);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, [stopSpeaking]);

  // Guaranteed Adult Male Voice Synthesis (Client Web Speech API fallback)
  const fallbackClientSpeech = useCallback((cleanText: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      stopSpeaking();
      return;
    }

    isCancelledRef.current = false;
    setIsAudioLoading(false);
    setIsSpeaking(true);

    window.speechSynthesis.cancel();
    window.speechSynthesis.resume();

    const voices = window.speechSynthesis.getVoices();
    const voiceConfig = getIndonesianMaleVoice(voices, speechSpeed);
    setActiveVoiceInfo(voiceConfig.voiceName);

    const sentences = splitTextIntoSentences(cleanText);
    speechQueueRef.current = [...sentences];

    if (keepAliveIntervalRef.current) clearInterval(keepAliveIntervalRef.current);
    keepAliveIntervalRef.current = setInterval(() => {
      if (window.speechSynthesis && window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
        window.speechSynthesis.resume();
      } else {
        if (keepAliveIntervalRef.current) {
          clearInterval(keepAliveIntervalRef.current);
          keepAliveIntervalRef.current = null;
        }
      }
    }, 8000);

    const speakNext = () => {
      if (isCancelledRef.current || speechQueueRef.current.length === 0) {
        stopSpeaking();
        return;
      }

      const nextSentence = speechQueueRef.current.shift();
      if (!nextSentence) {
        stopSpeaking();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(nextSentence);
      utterance.lang = 'id-ID';
      if (voiceConfig.voice) {
        utterance.voice = voiceConfig.voice;
      }
      utterance.pitch = voiceConfig.pitch;
      utterance.rate = speechSpeed;

      activeUtterancesRef.current.push(utterance);

      utterance.onend = () => {
        if (!isCancelledRef.current) {
          setTimeout(() => {
            if (!isCancelledRef.current) {
              speakNext();
            }
          }, 100);
        }
      };

      utterance.onerror = (err) => {
        console.warn('Speech chunk error:', err);
        if (!isCancelledRef.current && speechQueueRef.current.length > 0) {
          speakNext();
        } else {
          stopSpeaking();
        }
      };

      window.speechSynthesis.speak(utterance);
    };

    speakNext();
  }, [speechSpeed, stopSpeaking]);

  const handleTextToSpeech = (text: string, msgId: string) => {
    primeAudioPlayback();

    if ((isSpeaking || isAudioLoading) && speakingMsgId === msgId) {
      stopSpeaking();
      return;
    }

    stopSpeaking();
    setIsAudioLoading(true);
    setSpeakingMsgId(msgId);
    isCancelledRef.current = false;
    setActiveVoiceInfo('Pak Achmad Fadlyh (Suara Laki-Laki Dewasa Asli • id-ID-ArdiNeural)');

    const cleanText = prepareIndonesianMaleTeacherSpeech(text);

    audioPlaybackHandleRef.current = playTeacherVoiceStream(
      cleanText,
      speechSpeed,
      () => {
        if (!isCancelledRef.current) {
          setIsAudioLoading(false);
          setIsSpeaking(true);
        }
      },
      () => {
        stopSpeaking();
      },
      (err) => {
        console.warn('Teacher stream error, falling back to client speech:', err);
        if (!isCancelledRef.current) {
          fallbackClientSpeech(cleanText);
        }
      }
    );
  };

  const playTestVoice = () => {
    const greetingText = `Halo Ananda ${activeStudentName || 'siswa UPT SMKN 5 Pinrang'}! Saya Bapak Achmad Fadlyh, Guru Sejarah ananda. Mari kita telusuri detik-detik Proklamasi Kemerdekaan Indonesia dengan penuh semangat, rasa bangga, dan nalar kritis!`;
    handleTextToSpeech(greetingText, 'test-voice-sample');
  };

  const renderFormattedContent = (content: string) => {
    return (
      <div className="space-y-3 text-xs sm:text-sm leading-relaxed font-ui text-[#101C38]">
        {content.split('\n\n').map((paragraph, idx) => {
          if (paragraph.startsWith('1.') || paragraph.startsWith('- ') || paragraph.startsWith('* ')) {
            const items = paragraph.split('\n');
            return (
              <ul key={idx} className="list-disc pl-5 space-y-1.5 my-2">
                {items.map((it, itemIdx) => {
                  const cleaned = it.replace(/^(\d+\.|\-|\*)\s*/, '');
                  return (
                    <li key={itemIdx} dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(cleaned) }} />
                  );
                })}
              </ul>
            );
          }
          return (
            <p key={idx} dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(paragraph) }} />
          );
        })}
      </div>
    );
  };

  const formatInlineMarkdown = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-[#101C38]">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em class="italic text-[#263D70]">$1</em>')
      .replace(/`(.*?)`/g, '<code class="bg-[#E8EAF2] text-[#6656B9] px-1 py-0.5 rounded text-[11px] font-mono">$1</code>');
  };

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-16">
      {/* Left Sidebar: Instructor Identity, Name Input & Male Voice Controls */}
      <div className="lg:col-span-4 space-y-4">
        {/* Guru Profile Card */}
        <div className="bg-white rounded-3xl p-6 border border-[#E8EAF2] shadow-sm space-y-4">
          <div className="flex items-center gap-3.5 pb-4 border-b border-[#E8EAF2]">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#263D70] to-[#6656B9] text-[#D9C18A] border border-[#D9C18A]/30 flex items-center justify-center font-editorial font-bold text-lg shrink-0 shadow-xs">
              AF
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-editorial text-base sm:text-lg font-bold text-[#101C38]">
                  Achmad Fadlyh, S.Pd., M.Pd.
                </h3>
              </div>
              <p className="text-xs text-[#394D91]/80">
                Guru Mata Pelajaran Sejarah • UPT SMKN 5 Pinrang
              </p>
            </div>
          </div>

          {/* Student Name Box */}
          <div className="p-4 rounded-2xl bg-[#F6F7FC] border border-[#E8EAF2] space-y-2">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#394D91]/70">
              <span>Identitas Siswa:</span>
              {!isEditingName && activeStudentName && (
                <button
                  onClick={() => setIsEditingName(true)}
                  className="text-[#6656B9] hover:underline flex items-center gap-1 cursor-pointer font-medium"
                >
                  <Edit2 className="w-3 h-3" />
                  <span>Ubah</span>
                </button>
              )}
            </div>

            {isEditingName ? (
              <form onSubmit={handleSaveName} className="space-y-2">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Tuliskan nama ananda di sini..."
                  className="w-full bg-white border border-[#E8EAF2] focus:border-[#6656B9] rounded-xl px-3 py-2 text-xs text-[#101C38] font-medium focus:outline-none"
                  autoFocus
                />
                <button
                  type="submit"
                  disabled={!nameInput.trim()}
                  className="w-full py-2 bg-gradient-to-r from-[#263D70] to-[#394D91] hover:from-[#101C38] hover:to-[#263D70] disabled:opacity-50 text-white font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D9C18A]" />
                  <span>Simpan & Sapa Pak Achmad Fadlyh</span>
                </button>
              </form>
            ) : (
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-[#101C38]">
                    Ananda {activeStudentName}
                  </div>
                  <div className="text-[10px] text-[#394D91]/70">
                    Siswa Kelas XI • UPT SMKN 5 Pinrang
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-white border border-[#E8EAF2] flex items-center justify-center text-[#6656B9]">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>
            )}
          </div>

          {/* Topic Scope Selection */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-[#394D91]/70 block">
              Fokus Diskusi Materi:
            </label>
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="w-full bg-[#F6F7FC] border border-[#E8EAF2] rounded-xl px-3 py-2 text-xs font-medium text-[#101C38] focus:outline-none focus:border-[#6656B9] cursor-pointer"
            >
              {TOPICS.map((top, idx) => (
                <option key={idx} value={top}>{top}</option>
              ))}
            </select>
          </div>

          <div className="pt-1">
            <button
              onClick={handleResetChat}
              className="w-full py-2 px-3 rounded-xl bg-[#F6F7FC] hover:bg-[#E8EAF2] border border-[#E8EAF2] text-xs text-[#394D91]/70 hover:text-[#101C38] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Bersihkan Percakapan</span>
            </button>
          </div>
        </div>

        {/* Voice Configuration Card - Indonesian Male History Teacher */}
        <div className="bg-white rounded-3xl p-5 border border-[#E8EAF2] shadow-sm space-y-3.5">
          <div className="flex items-center justify-between pb-3 border-b border-[#E8EAF2]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#263D70] to-[#6656B9] text-[#D9C18A] flex items-center justify-center shadow-xs">
                <Volume2 className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#101C38] uppercase tracking-wider">
                  Suara Guru Sejarah
                </h4>
                <p className="text-[10px] text-[#6656B9] font-semibold">
                  Laki-Laki Dewasa • Bahasa Indonesia Baku
                </p>
              </div>
            </div>
            {isSpeaking && (
              <div className="flex items-center gap-1.5 bg-violet-50 px-2.5 py-0.5 rounded-full border border-violet-200">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6656B9] animate-pulse" />
                <span className="text-[10px] text-[#6656B9] font-bold">Suara Aktif</span>
              </div>
            )}
          </div>

          {/* Voice Character Traits */}
          <div className="bg-[#F6F7FC] rounded-2xl p-3 border border-[#E8EAF2] space-y-2 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-[#394D91]/70">Gender Suara:</span>
              <span className="font-bold text-[#101C38] flex items-center gap-1">
                <span>Laki-Laki (Pria Dewasa)</span>
                <span className="text-emerald-600 font-bold">✓</span>
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#394D91]/70">Karakter Vokal:</span>
              <span className="font-semibold text-[#101C38]">Hangat, Cerdas & Berwibawa</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#394D91]/70">Profil Suara:</span>
              <span className="font-mono text-[10px] text-[#6656B9] truncate max-w-[160px]">
                {activeVoiceInfo}
              </span>
            </div>

            {/* Audio Waveform Equalizer when speaking */}
            {isSpeaking && (
              <div className="pt-2 border-t border-[#E8EAF2] flex items-center justify-between">
                <span className="text-[10px] text-[#6656B9] font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#6656B9] animate-ping" />
                  Pak Guru Sedang Membaca:
                </span>
                <div className="flex items-end gap-1 h-3.5">
                  <span className="w-1 bg-[#263D70] rounded-full animate-bounce h-2"></span>
                  <span className="w-1 bg-[#6656B9] rounded-full animate-bounce h-3.5 [animation-delay:0.15s]"></span>
                  <span className="w-1 bg-[#D9C18A] rounded-full animate-bounce h-2.5 [animation-delay:0.3s]"></span>
                  <span className="w-1 bg-[#9C8AE8] rounded-full animate-bounce h-3 [animation-delay:0.45s]"></span>
                </div>
              </div>
            )}
          </div>

          {/* Auto Speak Toggle */}
          <div className="bg-[#F6F7FC] rounded-2xl p-3 border border-[#E8EAF2] flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-[#101C38] flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-[#6656B9]" />
                <span>Bacakan Jawaban Otomatis</span>
              </div>
              <p className="text-[10px] text-[#394D91]/70">
                AI otomatis berbicara saat selesai menjawab
              </p>
            </div>
            <button
              type="button"
              onClick={toggleAutoSpeak}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                autoSpeak ? 'bg-[#6656B9]' : 'bg-[#BAC7D5]'
              }`}
              role="switch"
              aria-checked={autoSpeak}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                  autoSpeak ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Speech Speed Controls */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-[#394D91]/70 flex items-center justify-between">
              <span>Kecepatan Berbicara:</span>
              <span className="text-[#101C38] font-bold">{speechSpeed}x</span>
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { label: 'Santai', speed: 0.85 },
                { label: 'Berwibawa', speed: 0.92 },
                { label: 'Normal', speed: 1.0 },
              ].map((opt) => (
                <button
                  key={opt.speed}
                  type="button"
                  onClick={() => setSpeechSpeed(opt.speed)}
                  className={`py-1.5 px-2 rounded-xl text-[11px] font-medium transition-all cursor-pointer ${
                    speechSpeed === opt.speed
                      ? 'bg-gradient-to-r from-[#263D70] to-[#394D91] text-white shadow-2xs font-semibold'
                      : 'bg-[#F6F7FC] hover:bg-[#E8EAF2] text-[#394D91] border border-[#E8EAF2]'
                  }`}
                >
                  {opt.label} ({opt.speed}x)
                </button>
              ))}
            </div>
          </div>

          {/* Test Voice Button */}
          <div className="pt-1 space-y-2">
            <button
              type="button"
              onClick={(isSpeaking || isAudioLoading) && speakingMsgId === 'test-voice-sample' ? stopSpeaking : playTestVoice}
              className={`w-full py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                (isSpeaking || isAudioLoading) && speakingMsgId === 'test-voice-sample'
                  ? 'bg-rose-50 text-rose-700 border-rose-300'
                  : 'bg-[#F6F7FC] hover:bg-[#263D70] text-[#101C38] hover:text-white border-[#E8EAF2] hover:border-[#263D70]'
              }`}
            >
              {isAudioLoading && speakingMsgId === 'test-voice-sample' ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-[#6656B9] border-t-transparent rounded-full animate-spin"></div>
                  <span>Menyiapkan Suara Pak Guru...</span>
                </>
              ) : isSpeaking && speakingMsgId === 'test-voice-sample' ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current text-rose-700" />
                  <span>Hentikan Contoh Suara</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current text-[#6656B9]" />
                  <span>Uji Suara Pak Guru (Laki-laki Dewasa)</span>
                </>
              )}
            </button>
            <p className="text-[10px] text-[#394D91]/60 text-center italic">
              Pastikan volume speaker perangkat ananda aktif untuk mendengarkan.
            </p>
          </div>
        </div>

        {/* 5 Quick Prompts */}
        <div className="bg-white rounded-3xl p-6 border border-[#E8EAF2] shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#6656B9]">
            <Lightbulb className="w-4 h-4" />
            <span>Pertanyaan Kunci Proklamasi:</span>
          </div>
          <div className="space-y-2">
            {DEFAULT_QUESTIONS.map((question, qIdx) => (
              <button
                key={qIdx}
                onClick={() => handleSendMessage(question)}
                disabled={isLoading}
                className="w-full text-left text-xs bg-[#F6F7FC] hover:bg-white text-[#101C38] p-3 rounded-xl border border-[#E8EAF2] transition-all cursor-pointer font-medium disabled:opacity-50 hover:border-[#6656B9]/50 hover:shadow-2xs"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right Main Chat Workspace */}
      <div className="lg:col-span-8 bg-white rounded-3xl border border-[#E8EAF2] shadow-sm flex flex-col h-[700px] overflow-hidden">
        {/* Workspace Top Status Bar */}
        <div className="px-6 py-3.5 bg-[#F6F7FC] border-b border-[#E8EAF2] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-[#101C38]">
              Dialog Bersama Pak Achmad Fadlyh, S.Pd., M.Pd.
              {activeStudentName && (
                <span className="font-normal text-[#394D91]/70"> • Siswa: <strong className="text-[#101C38]">{activeStudentName}</strong></span>
              )}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleAutoSpeak}
              className={`px-3 py-1 rounded-xl text-[11px] font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                autoSpeak
                  ? 'bg-gradient-to-r from-[#263D70] to-[#6656B9] text-white shadow-2xs'
                  : 'bg-white text-[#394D91] border border-[#E8EAF2] hover:bg-[#F6F7FC]'
              }`}
              title={autoSpeak ? 'Suara otomatis aktif: Setiap jawaban AI dibacakan suara laki-laki' : 'Klik untuk mengaktifkan suara otomatis'}
            >
              <Volume2 className="w-3.5 h-3.5 text-[#D9C18A]" />
              <span>Suara Otomatis: {autoSpeak ? 'AKTIF (Laki-Laki)' : 'NONAKTIF'}</span>
            </button>
            <div className="text-[11px] text-[#6656B9] font-medium px-2.5 py-1 rounded-lg bg-white border border-[#E8EAF2]">
              {selectedTopic}
            </div>
          </div>
        </div>

        {/* Interactive Notice if Name not yet set */}
        {!activeStudentName && (
          <div className="bg-gradient-to-r from-violet-50 to-indigo-50 px-6 py-2.5 border-b border-[#E8EAF2] flex items-center justify-between text-xs text-[#6656B9]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#D9C18A]" />
              <span>Tuliskan nama ananda di panel kiri agar Pak Achmad Fadlyh dapat menyapamu secara personal.</span>
            </div>
          </div>
        )}

        {/* Scrollable Message Thread */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#F6F7FC]/50">
          {messages.map((message) => {
            const isUser = message.role === 'user';
            return (
              <div
                key={message.id}
                className={`flex gap-3 sm:gap-4 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#263D70] to-[#6656B9] text-[#D9C18A] border border-[#D9C18A]/30 flex items-center justify-center shrink-0 font-editorial font-bold text-xs shadow-xs mt-1">
                    AF
                  </div>
                )}

                <div
                  className={`max-w-[85%] sm:max-w-[78%] rounded-2xl p-5 transition-all ${
                    isUser
                      ? 'bg-gradient-to-r from-[#263D70] to-[#394D91] text-white shadow-sm'
                      : 'bg-white text-[#101C38] border border-[#E8EAF2] shadow-xs'
                  }`}
                >
                  {/* Sender Header */}
                  <div className="flex items-center justify-between gap-3 mb-2.5 pb-1.5 border-b border-black/5 text-[11px]">
                    <span className={`font-semibold ${isUser ? 'text-[#D9C18A]' : 'text-[#6656B9]'}`}>
                      {isUser 
                        ? (activeStudentName ? `${activeStudentName} (Siswa SMKN 5 Pinrang)` : 'Ananda (Siswa SMKN 5 Pinrang)')
                        : 'Achmad Fadlyh, S.Pd., M.Pd. (Guru Sejarah)'}
                    </span>
                    <span className={`text-[10px] ${isUser ? 'text-[#DCE9F8]/70' : 'text-[#394D91]/60'}`}>
                      {message.timestamp}
                    </span>
                  </div>

                  {/* Body Content */}
                  {message.content ? (
                    isUser ? (
                      <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-ui text-white">
                        {message.content}
                      </p>
                    ) : (
                      renderFormattedContent(message.content)
                    )
                  ) : (
                    <div className="flex items-center gap-2 text-[#394D91] text-xs py-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6656B9] animate-bounce"></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6656B9] animate-bounce [animation-delay:0.2s]"></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6656B9] animate-bounce [animation-delay:0.4s]"></span>
                      <span className="italic ml-1">
                        Pak Guru sedang menyusun jawaban untuk {activeStudentName || 'ananda'}...
                      </span>
                    </div>
                  )}

                  {/* Assistant Footer Actions (TTS & Copy) */}
                  {!isUser && message.content && (
                    <div className="mt-4 pt-2.5 border-t border-[#E8EAF2] flex items-center justify-between text-xs text-[#394D91]/70">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleCopyText(message.content, message.id)}
                          className="hover:text-[#101C38] transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          {copiedId === message.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              <span className="text-[11px] text-emerald-700 font-semibold">Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span className="text-[11px]">Salin</span>
                            </>
                          )}
                        </button>

                        <button
                          onClick={() => handleTextToSpeech(message.content, message.id)}
                          className={`transition-colors flex items-center gap-1.5 cursor-pointer font-medium px-2.5 py-1 rounded-lg ${
                            (isSpeaking || isAudioLoading) && speakingMsgId === message.id
                              ? 'bg-rose-50 text-rose-700 border border-rose-200 shadow-2xs font-semibold'
                              : 'hover:text-[#101C38] text-[#394D91] hover:bg-[#F6F7FC]'
                          }`}
                          title="Dengarkan penjelasan suara Pak Guru (Laki-laki Dewasa • Bahasa Indonesia Baku)"
                        >
                          {isAudioLoading && speakingMsgId === message.id ? (
                            <>
                              <div className="w-3.5 h-3.5 border-2 border-[#6656B9] border-t-transparent rounded-full animate-spin"></div>
                              <span className="text-[11px] text-[#6656B9]">Menyiapkan Suara Pak Guru...</span>
                            </>
                          ) : isSpeaking && speakingMsgId === message.id ? (
                            <>
                              <Square className="w-3.5 h-3.5 fill-current text-rose-700" />
                              <span className="text-[11px] text-rose-700">Hentikan Suara Pak Guru</span>
                              <div className="flex items-end gap-0.5 h-3 ml-1">
                                <span className="w-0.5 bg-rose-700 rounded-full animate-bounce h-2"></span>
                                <span className="w-0.5 bg-rose-700 rounded-full animate-bounce h-3 [animation-delay:0.15s]"></span>
                                <span className="w-0.5 bg-rose-700 rounded-full animate-bounce h-2.5 [animation-delay:0.3s]"></span>
                              </div>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5 text-[#6656B9]" />
                              <span className="text-[11px] font-semibold text-[#101C38]">
                                Dengar Suara Pak Guru (Laki-laki Dewasa)
                              </span>
                            </>
                          )}
                        </button>
                      </div>

                      <span className="text-[10px] text-[#394D91]/60 hidden sm:inline">
                        UPT SMKN 5 Pinrang
                      </span>
                    </div>
                  )}
                </div>

                {isUser && (
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#263D70] to-[#394D91] text-[#D9C18A] flex items-center justify-center shrink-0 shadow-xs mt-1 font-bold text-xs border border-white/20">
                    {activeStudentName ? activeStudentName.charAt(0).toUpperCase() : <User className="w-4 h-4" />}
                  </div>
                )}
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-white border-t border-[#E8EAF2]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-end gap-3"
          >
            <div className="relative flex-1">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={activeStudentName 
                  ? `Tanyakan materi sejarahmu kepada Pak Achmad Fadlyh, ${activeStudentName}...` 
                  : "Tuliskan pertanyaan sejarahmu kepada Pak Guru..."}
                rows={2}
                disabled={isLoading}
                className="w-full bg-[#F6F7FC] text-[#101C38] placeholder:text-[#394D91]/50 text-xs sm:text-sm rounded-2xl px-4 py-3 border border-[#E8EAF2] focus:outline-none focus:border-[#6656B9] resize-none transition-all disabled:bg-gray-100"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-gradient-to-r from-[#263D70] to-[#394D91] hover:from-[#101C38] hover:to-[#263D70] disabled:bg-gray-300 text-[#D9C18A] p-3.5 rounded-2xl transition-all shadow-sm cursor-pointer disabled:cursor-not-allowed shrink-0 flex items-center justify-center"
              aria-label="Kirim Pesan"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-[#D9C18A] border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <Send className="w-4 h-4" />
              )}
            </button>
          </form>
          <div className="mt-2 flex items-center justify-between text-[11px] text-[#394D91]/60 px-1">
            <span>Tekan <kbd className="px-1.5 py-0.5 bg-[#F6F7FC] border border-[#E8EAF2] rounded text-[10px]">Enter</kbd> untuk kirim, <kbd className="px-1.5 py-0.5 bg-[#F6F7FC] border border-[#E8EAF2] rounded text-[10px]">Shift+Enter</kbd> baris baru</span>
            <span className="hidden sm:inline">HistoVerse Smart Agent • Suara Laki-Laki Baku</span>
          </div>
        </div>
      </div>
    </div>
  );
};
