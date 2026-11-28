/**
 * Speech Helper for Indonesian Male History Teacher Persona
 * Pak Achmad Fadlyh, S.Pd., M.Pd. - UPT SMKN 5 Pinrang
 */

export interface VoiceSelectionResult {
  voice: SpeechSynthesisVoice | null;
  pitch: number;
  rate: number;
  voiceName: string;
  isExplicitMale: boolean;
}

/**
 * Prepares and normalizes historical text into natural, expressive spoken Indonesian.
 * Expands all dates, years, times, historical acronyms, honorifics, and strips markdown.
 */
export function prepareIndonesianMaleTeacherSpeech(rawText: string): string {
  if (!rawText) return '';

  let text = rawText;

  // 1. Remove code blocks and inline code
  text = text.replace(/```[\s\S]*?```/g, '');
  text = text.replace(/`([^`]+)`/g, '$1');

  // 2. Remove markdown headings and formatting
  text = text.replace(/^#{1,6}\s+/gm, '');
  text = text.replace(/\*\*([^*]+)\*\*/g, '$1');
  text = text.replace(/\*([^*]+)\*/g, '$1');
  text = text.replace(/_([^_]+)_/g, '$1');
  text = text.replace(/~~([^~]+)~~/g, '$1');
  text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  text = text.replace(/https?:\/\/\S+/g, '');

  // 3. Remove emojis and decorative icons
  text = text.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '');

  // 4. Transform bullet points and numbered items into oratorical transitions
  text = text.replace(/^\s*[-*•]\s+/gm, '. ');
  text = text.replace(/^\s*(\d+)\.\s+/gm, (_match, num) => {
    const ordinalMap: Record<string, string> = {
      '1': 'Poin pertama, ',
      '2': 'Poin kedua, ',
      '3': 'Poin ketiga, ',
      '4': 'Poin keempat, ',
      '5': 'Poin kelima, ',
      '6': 'Poin keenam, ',
      '7': 'Poin ketujuh, ',
    };
    return ordinalMap[num] || `Poin ke-${num}, `;
  });

  // 5. Expand Historical Dates & Years with natural Indonesian articulation
  text = text
    .replace(/\b17\s+Agustus\s+1945\b/gi, 'Tujuh belas Agustus seribu sembilan ratus empat puluh lima')
    .replace(/\b16\s+Agustus\s+1945\b/gi, 'Enam belas Agustus seribu sembilan ratus empat puluh lima')
    .replace(/\b15\s+Agustus\s+1945\b/gi, 'Lima belas Agustus seribu sembilan ratus empat puluh lima')
    .replace(/\b14\s+Agustus\s+1945\b/gi, 'Empat belas Agustus seribu sembilan ratus empat puluh lima')
    .replace(/\b9\s+Agustus\s+1945\b/gi, 'Sembilan Agustus seribu sembilan ratus empat puluh lima')
    .replace(/\b6\s+Agustus\s+1945\b/gi, 'Enam Agustus seribu sembilan ratus empat puluh lima')
    .replace(/\b18\s+Agustus\s+1945\b/gi, 'Delapan belas Agustus seribu sembilan ratus empat puluh lima')
    .replace(/\b22\s+Agustus\s+1945\b/gi, 'Dua puluh dua Agustus seribu sembilan ratus empat puluh lima')
    .replace(/\b29\s+Mei\s+1945\b/gi, 'Dua puluh sembilan Mei seribu sembilan ratus empat puluh lima')
    .replace(/\b1\s+Juni\s+1945\b/gi, 'Satu Juni seribu sembilan ratus empat puluh lima')
    .replace(/\b22\s+Juni\s+1945\b/gi, 'Dua puluh dua Juni seribu sembilan ratus empat puluh lima')
    .replace(/\b10\s+Juli\s+1945\b/gi, 'Sepuluh Juli seribu sembilan ratus empat puluh lima')
    .replace(/\b1945\b/g, 'seribu sembilan ratus empat puluh lima')
    .replace(/\b1942\b/g, 'seribu sembilan ratus empat puluh dua')
    .replace(/\b1944\b/g, 'seribu sembilan ratus empat puluh empat')
    .replace(/\b1928\b/g, 'seribu sembilan ratus dua puluh delapan')
    .replace(/\b1908\b/g, 'seribu sembilan ratus delapan')
    .replace(/\b1950\b/g, 'seribu sembilan ratus lima puluh');

  // 6. Time & Hour formatting
  text = text
    .replace(/\b10[\.:]00\s*WIB\b/gi, 'pukul sepuluh Waktu Indonesia Barat')
    .replace(/\b04[\.:]00\s*WIB\b/gi, 'pukul empat subuh Waktu Indonesia Barat')
    .replace(/\b12[\.:]00\s*WIB\b/gi, 'pukul dua belas siang Waktu Indonesia Barat')
    .replace(/\b23[\.:]00\s*WIB\b/gi, 'pukul dua puluh tiga malam Waktu Indonesia Barat')
    .replace(/\bWIB\b/g, 'Waktu Indonesia Barat')
    .replace(/\bWITA\b/g, 'Waktu Indonesia Tengah')
    .replace(/\bWIT\b/g, 'Waktu Indonesia Timur');

  // 7. Addresses & Historic Locations
  text = text
    .replace(/Pegangsaan\s+Timur\s+(?:No\.?\s*|Nomor\s*)?56/gi, 'Jalan Pegangsaan Timur Nomor lima puluh enam')
    .replace(/Pegangsaan\s+Timur\s+(?:No\.?\s*|Nomor\s*)?17/gi, 'Jalan Pegangsaan Timur Nomor tujuh belas')
    .replace(/Imam\s+Bonjol\s+(?:No\.?\s*|Nomor\s*)?1/gi, 'Jalan Imam Bonjol Nomor satu')
    .replace(/\bJl\.\s*/gi, 'Jalan ')
    .replace(/\bNo\.\s*/gi, 'Nomor ');

  // 8. Academic Titles, Honorifics & Personas
  text = text
    .replace(/\bIr\.\s*Soekarno\b/gi, 'Insinyur Soekarno')
    .replace(/\bIr\.\s*/gi, 'Insinyur ')
    .replace(/\bDrs\.\s*Moh(?:ammad)?\.\s*Hatta\b/gi, 'Doktorandus Mohammad Hatta')
    .replace(/\bDrs\.\s*/gi, 'Doktorandus ')
    .replace(/\bMr\.\s*Achmad\s*Soebardjo\b/gi, 'Mister Achmad Soebardjo')
    .replace(/\bMr\.\s*/gi, 'Mister ')
    .replace(/\bdr\.\s*Radjiman\b/gi, 'Dokter Radjiman')
    .replace(/\bdr\.\s*Muwardi\b/gi, 'Dokter Muwardi')
    .replace(/\bdr\.\s*/gi, 'Dokter ')
    .replace(/\bH\.\s*Agus\s*Salim\b/gi, 'Haji Agus Salim')
    .replace(/\bAchmad\s*Fadlyh,\s*S\.Pd\.,\s*M\.Pd\./gi, 'Bapak Achmad Fadlyh, Sarjana Pendidikan, Magister Pendidikan')
    .replace(/\bS\.Pd\.,\s*M\.Pd\./gi, 'Sarjana Pendidikan, Magister Pendidikan')
    .replace(/\bS\.Pd\./gi, 'Sarjana Pendidikan')
    .replace(/\bM\.Pd\./gi, 'Magister Pendidikan')
    .replace(/\bB\.M\.\s*Diah\b/gi, 'B-M Diah')
    .replace(/\bS\.\s*Suhud\b/gi, 'Suhud')
    .replace(/\bS\.?K\.?\s*Trimurti\b/gi, 'S-K Trimurti');

  // 9. Organizations & Historic Acronyms
  text = text
    .replace(/\bPPKI\b/g, 'P-P-K-I')
    .replace(/\bBPUPKI\b/g, 'B-P-U-P-K-I')
    .replace(/\bPETA\b/g, 'Peta, Tentara Pembela Tanah Air,')
    .replace(/\bRI\b/g, 'Republik Indonesia')
    .replace(/\bPD\s*(?:II|2)\b/gi, 'Perang Dunia Kedua')
    .replace(/\bSMKN\s*5\s*Pinrang\b/gi, 'S-M-K Negeri lima Pinrang')
    .replace(/\bUPT\s*SMKN\s*5\s*Pinrang\b/gi, 'U-P-T S-M-K Negeri lima Pinrang')
    .replace(/\bKelas\s*XI\b/gi, 'Kelas sebelas');

  // 10. Indonesian educational abbreviations
  text = text
    .replace(/\bs\/d\b/gi, 'sampai dengan')
    .replace(/\bdkk\.?\b/gi, 'dan kawan-kawan')
    .replace(/\bdll\.?\b/gi, 'dan lain-lain')
    .replace(/\bdsb\.?\b/gi, 'dan sebagainya')
    .replace(/\bdst\.?\b/gi, 'dan seterusnya');

  // 11. Foreign & Historical term naturalization
  text = text
    .replace(/\bVacuum of Power\b/gi, 'kekosongan kekuasaan')
    .replace(/\bstatus quo\b/gi, 'status kwo')
    .replace(/\bGyokuon-hoso\b/gi, 'Gyokuon ho-so')
    .replace(/\bTadashi Maeda\b/gi, 'Tadasi Maeda')
    .replace(/\bDjiaw Kie Siong\b/gi, 'Jiaw Kie Siong')
    .replace(/\bKempeitai\b/gi, 'Kem-pei-tai')
    .replace(/\bHeiho\b/gi, 'Hei-ho');

  // 12. Clean redundant punctuation and enforce natural pauses
  text = text
    .replace(/[:;]/g, ',')
    .replace(/\n+/g, '. ')
    .replace(/\s+/g, ' ')
    .replace(/\.+/g, '.')
    .replace(/\s+([.,?!])/g, '$1')
    .trim();

  return text;
}

/**
 * Specifically finds and configures an Indonesian Male Voice from the browser's speech synthesis engine.
 * Calibrated to deep adult male baritone (pitch: 0.78 - 0.82) to guarantee a resonant masculine tone.
 */
export function getIndonesianMaleVoice(
  voices: SpeechSynthesisVoice[],
  preferredRate: number = 0.90
): VoiceSelectionResult {
  if (!voices || voices.length === 0) {
    return {
      voice: null,
      pitch: 0.78,
      rate: preferredRate,
      voiceName: 'Pak Achmad Fadlyh (Suara Laki-Laki Dewasa)',
      isExplicitMale: true,
    };
  }

  const maleKeywords = ['ardi', 'andika', 'wira', 'putra', 'budi', 'fajar', 'joko', 'male', 'pria', 'laki', 'david'];
  const femaleKeywords = ['gadis', 'damayanti', 'putri', 'siti', 'ayu', 'female', 'perempuan', 'wanita', 'zira'];

  const indonesianVoices = voices.filter((v) => {
    const lang = (v.lang || '').toLowerCase();
    const name = (v.name || '').toLowerCase();
    return (
      lang === 'id-id' ||
      lang === 'id_id' ||
      lang.startsWith('id') ||
      name.includes('indonesia') ||
      name.includes('bahasa indonesia')
    );
  });

  // 1. Try to find an explicitly named Indonesian male voice (e.g. Microsoft Andika, Microsoft Ardi)
  for (const v of indonesianVoices) {
    const name = v.name.toLowerCase();
    const hasMale = maleKeywords.some((k) => name.includes(k));
    const hasFemale = femaleKeywords.some((k) => name.includes(k));
    if (hasMale && !hasFemale) {
      return {
        voice: v,
        pitch: 0.86,
        rate: preferredRate,
        voiceName: `${v.name} (Laki-laki)`,
        isExplicitMale: true,
      };
    }
  }

  // 2. Try to find general Indonesian voice without female keywords
  for (const v of indonesianVoices) {
    const name = v.name.toLowerCase();
    const hasFemale = femaleKeywords.some((k) => name.includes(k));
    if (!hasFemale) {
      return {
        voice: v,
        pitch: 0.78, // Deep adult male baritone calibration
        rate: preferredRate,
        voiceName: `${v.name} (Bariton Dewasa)`,
        isExplicitMale: true,
      };
    }
  }

  // 3. If only female Indonesian voices are installed on this device, lower pitch to 0.74 to synthesize masculine resonance
  if (indonesianVoices.length > 0) {
    return {
      voice: indonesianVoices[0],
      pitch: 0.74,
      rate: preferredRate,
      voiceName: `${indonesianVoices[0].name} (Modulasi Suara Pria)`,
      isExplicitMale: true,
    };
  }

  // 4. Fallback to default system voice with adult male pitch calibration
  const defaultVoice = voices.find((v) => v.default) || voices[0] || null;
  return {
    voice: defaultVoice,
    pitch: 0.78,
    rate: preferredRate,
    voiceName: defaultVoice ? `${defaultVoice.name} (Modulasi Pria)` : 'Suara Laki-Laki Standar',
    isExplicitMale: true,
  };
}

/**
 * Splits text into natural sentence chunks for smooth, pause-aware oratorical recitation.
 */
export function splitTextIntoSentences(text: string): string[] {
  if (!text) return [];

  const matches = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g);
  if (!matches) return [text];

  return matches
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

/**
 * Audio Context cache to avoid recreating multiple contexts
 */
let sharedAudioContext: AudioContext | null = null;

export function getOrCreateAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioContextClass) return null;

  if (!sharedAudioContext) {
    try {
      sharedAudioContext = new AudioContextClass();
    } catch (e) {
      console.warn('AudioContext creation note:', e);
    }
  }

  if (sharedAudioContext && sharedAudioContext.state === 'suspended') {
    sharedAudioContext.resume().catch(() => {});
  }

  return sharedAudioContext;
}

export function primeAudioPlayback(): void {
  if (typeof window === 'undefined') return;
  const ctx = getOrCreateAudioContext();
  if (ctx) {
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    try {
      // Play 1 sample silent buffer synchronously during user click to unlock AudioContext
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    } catch (e) {
      // ignore
    }
  }
}

export function base64ToBlob(base64: string, mimeType: string = 'audio/mpeg'): Blob {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

export interface AudioPlaybackHandle {
  stop: () => void;
}

export function playBase64Audio(
  base64Data: string,
  speed: number = 1.0,
  onStart?: () => void,
  onEnd?: () => void,
  onError?: (err: any) => void
): AudioPlaybackHandle {
  let isStopped = false;
  let audioElem: HTMLAudioElement | null = null;
  let sourceNode: AudioBufferSourceNode | null = null;
  let blobUrl: string | null = null;

  const cleanup = () => {
    isStopped = true;
    if (audioElem) {
      audioElem.pause();
      audioElem.onended = null;
      audioElem.onerror = null;
      audioElem = null;
    }
    if (sourceNode) {
      try {
        sourceNode.stop();
      } catch (e) {}
      sourceNode = null;
    }
    if (blobUrl) {
      URL.revokeObjectURL(blobUrl);
      blobUrl = null;
    }
  };

  const handleEnded = () => {
    if (!isStopped) {
      cleanup();
      if (onEnd) onEnd();
    }
  };

  function tryWebAudioFallback() {
    if (isStopped) return;
    try {
      const ctx = getOrCreateAudioContext();
      if (!ctx) {
        if (onError) onError(new Error('AudioContext tidak tersedia'));
        return;
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      const binaryString = window.atob(base64Data);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      ctx.decodeAudioData(
        bytes.buffer.slice(0),
        (decodedBuffer) => {
          if (isStopped) return;
          sourceNode = ctx.createBufferSource();
          sourceNode.buffer = decodedBuffer;
          sourceNode.playbackRate.value = speed;
          sourceNode.connect(ctx.destination);

          sourceNode.onended = handleEnded;
          sourceNode.start(0);
          if (onStart) onStart();
        },
        (decodeErr) => {
          if (!isStopped && onError) {
            onError(decodeErr);
          }
        }
      );
    } catch (e2) {
      if (!isStopped && onError) {
        onError(e2);
      }
    }
  }

  try {
    const blob = base64ToBlob(base64Data, 'audio/mpeg');
    blobUrl = URL.createObjectURL(blob);
    audioElem = new Audio();
    audioElem.src = blobUrl;
    audioElem.playbackRate = speed;

    audioElem.onended = handleEnded;
    audioElem.onerror = (e) => {
      if (!isStopped) {
        tryWebAudioFallback();
      }
    };

    const playPromise = audioElem.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (isStopped) {
            audioElem?.pause();
          } else {
            if (onStart) onStart();
          }
        })
        .catch((playErr) => {
          if (!isStopped) {
            tryWebAudioFallback();
          }
        });
    }
  } catch (err) {
    tryWebAudioFallback();
  }

  return {
    stop: cleanup,
  };
}

/**
 * Universal Teacher Voice Player:
 * 1. Primes Audio Context synchronously.
 * 2. Streams directly from /api/tts/stream?text=... (HTML5 Audio).
 * 3. Falls back to /api/tts (base64) + Web Audio API.
 */
export function playTeacherVoiceStream(
  text: string,
  speed: number = 0.95,
  onStart?: () => void,
  onEnd?: () => void,
  onError?: (err: any) => void
): AudioPlaybackHandle {
  primeAudioPlayback();
  let isCancelled = false;
  let activeHandle: AudioPlaybackHandle | null = null;
  let directAudio: HTMLAudioElement | null = null;

  const cleanup = () => {
    isCancelled = true;
    if (directAudio) {
      directAudio.pause();
      directAudio.src = '';
      directAudio.onended = null;
      directAudio.onerror = null;
      directAudio = null;
    }
    if (activeHandle) {
      activeHandle.stop();
      activeHandle = null;
    }
  };

  const cleanText = prepareIndonesianMaleTeacherSpeech(text);
  const streamUrl = `/api/tts/stream?text=${encodeURIComponent(cleanText.slice(0, 1500))}`;

  try {
    directAudio = new Audio(streamUrl);
    directAudio.playbackRate = speed;

    directAudio.onended = () => {
      if (!isCancelled) {
        cleanup();
        onEnd?.();
      }
    };

    directAudio.onerror = async () => {
      if (isCancelled) return;
      // Fallback to POST /api/tts
      try {
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: cleanText }),
        });
        const data = await res.json();
        if (data.audio && !isCancelled) {
          activeHandle = playBase64Audio(
            data.audio,
            speed,
            onStart,
            onEnd,
            onError
          );
        } else {
          onError?.(new Error('Audio tidak dapat dimuat'));
        }
      } catch (postErr) {
        onError?.(postErr);
      }
    };

    const playPromise = directAudio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          if (isCancelled) {
            directAudio?.pause();
          } else {
            onStart?.();
          }
        })
        .catch((playErr) => {
          if (isCancelled) return;
          // Direct play was blocked or interrupted; attempt POST /api/tts + Web Audio
          fetch('/api/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: cleanText }),
          })
            .then((r) => r.json())
            .then((data) => {
              if (data.audio && !isCancelled) {
                activeHandle = playBase64Audio(data.audio, speed, onStart, onEnd, onError);
              } else {
                onError?.(playErr);
              }
            })
            .catch((e) => onError?.(e));
        });
    }
  } catch (err) {
    onError?.(err);
  }

  return {
    stop: cleanup,
  };
}
