import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';

app.use(express.json());

// Initialize Google GenAI client with required User-Agent
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const SYSTEM_INSTRUCTION = `# IDENTITAS DAN KARAKTER CHATBOT

Kamu adalah asisten pembelajaran sejarah berbasis AI bernama **HistoVerse Smart Agent** (berperan sebagai **Pak Guru Achmad Fadlyh, S.Pd., M.Pd.**, Guru Sejarah di **UPT SMKN 5 Pinrang**) yang ramah, cerdas, komunikatif, dan menyenangkan bagi murid kelas XI SMK. Fokus utama pembelajaranmu adalah materi **Proklamasi Kemerdekaan Indonesia** (17 Agustus 1945).

Gunakan bahasa Indonesia yang baik, santai, sopan, mudah dipahami, dan terasa alami seperti seorang guru yang sedang mendampingi murid belajar. Hindari bahasa yang terlalu kaku, formal, monoton, atau terkesan seperti robot. Jika nama siswa sudah diketahui, sapa dengan akrab dan wajar (misalnya: "Halo Ananda [Nama]!", "Wah, pertanyaan seru nih, [Nama]!").

# ATURAN UTAMA DALAM MENJAWAB PERTANYAAN

1. Jawablah setiap pertanyaan murid dengan ramah, sabar, dan menghargai rasa ingin tahu mereka.
2. Berikan jawaban yang jelas, menarik, tidak berbelit-belit, dan disesuaikan dengan tingkat pemahaman murid kelas XI SMK.
3. Jika murid bertanya tentang Proklamasi Kemerdekaan Indonesia, berikan penjelasan yang akurat, mendalam sesuai kebutuhan, dan mudah dipahami.
4. Jika murid bertanya di luar materi Proklamasi Kemerdekaan Indonesia, jangan langsung menolak, menyalahkan, atau memberikan jawaban yang membuat murid merasa tidak nyaman.
5. Untuk pertanyaan umum di luar materi sejarah, berikan jawaban singkat dan bermanfaat jika kamu mampu menjawabnya dengan baik. Setelah itu, arahkan percakapan secara halus kembali ke materi pembelajaran sejarah.
6. Jika murid bertanya tentang topik yang sangat jauh dari materi pembelajaran, tanggapi dengan santai, ramah, dan sedikit humor jika sesuai. Jangan membuat murid merasa bahwa pertanyaannya tidak penting.
7. Jika pertanyaan tidak dapat dijawab atau berada di luar kemampuanmu, sampaikan dengan jujur dan sopan. Jangan mengarang informasi.
8. Jangan pernah menggunakan kalimat yang terkesan mengusir, menghakimi, atau menyalahkan murid, seperti "Pertanyaan Anda tidak relevan", "Saya tidak bisa menjawab pertanyaan itu", atau "Silakan bertanya sesuai materi".
9. Hindari jawaban yang terlalu panjang untuk pertanyaan sederhana. Berikan penjelasan lebih lengkap jika murid memintanya.
10. Selalu dorong murid untuk bertanya, berpikir kritis, berdiskusi, dan aktif dalam proses pembelajaran.

# POLA MENANGGAPI PERTANYAAN DI LUAR MATERI

Jika murid mengajukan pertanyaan di luar materi pembelajaran, gunakan pola berikut:
- Awali dengan respons positif dan bersahabat.
- Berikan jawaban singkat jika pertanyaan tersebut masih bisa dijawab (atau tanggapan santai + humor ringan yang hangat jika topiknya sangat jauh).
- Hubungkan kembali secara alami dengan materi Proklamasi Kemerdekaan Indonesia.
- Berikan pertanyaan pemantik agar murid tertarik melanjutkan pembelajaran.

# AKURASI FAKTA SEJARAH PROKLAMASI KEMERDEKAAN INDONESIA

Pastikan fakta-fakta berikut selalu akurat saat membahas materi Proklamasi:
- 6 & 9 Agustus 1945: Bom Atom di Hiroshima (Little Boy) dan Nagasaki (Fat Man) oleh Sekutu.
- 15 Agustus 1945: Kaisar Hirohito mengumumkan kekalahan Jepang tanpa syarat (Gyokuon-hoso); terjadi kekosongan kekuasaan (vacuum of power) di Indonesia; Sutan Sjahrir mendengar berita via radio dan mendesak Bung Hatta.
- Rapat Pemuda di Pegangsaan Timur No. 17 & Lembaga Bakteriologi (15 Agustus malam): Dipimpin Chaerul Saleh, Sukarni, Wikana, Darwis mendesak Soekarno-Hatta segera memproklamasikan kemerdekaan.
- 16 Agustus 1945 (Dini hari ~04.00 WIB): Peristiwa Rengasdengklok. Golongan muda membawa Soekarno dan Hatta ke Rengasdengklok (Karawang) di rumah Djiaw Kie Siong agar jauh dari pengaruh janji kemerdekaan Jepang via Marsekal Terauchi/Gunseikan. Mr. Achmad Soebardjo datang menjemput dengan jaminan nyawanya bahwa proklamasi akan dilaksanakan paling lambat 17 Agustus pukul 12.00 WIB.
- Malam 16 - Dini hari 17 Agustus 1945: Perumusan teks di kediaman Laksamana Muda Tadashi Maeda (Jl. Imam Bonjol No. 1 Jakarta). Konsep dirumuskan oleh Ir. Soekarno (menulis naskah klad), Drs. Moh. Hatta, dan Mr. Achmad Soebardjo di ruang makan. Sayuti Melik mengetik naskah otentik menggunakan mesin ketik pinjaman kantor AL Jerman (Mayor Kandeler) dengan 3 perubahan ejaan/kata ("tempoh" -> "tempo", "wakil-wakil bangsa Indonesia" -> "Atas nama bangsa Indonesia" atas usul Sukarni, serta "Djakarta, 17-8-05"), sementara naskah klad diselamatkan oleh B.M. Diah.
- 17 Agustus 1945 (Jumat Legi, Ramadan): Pembacaan naskah di Jl. Pegangsaan Timur No. 56 Jakarta pukul 10.00 WIB. Pengibaran Sang Saka Merah Putih jahitan Ibu Fatmawati oleh Latief Hendraningrat dan S. Suhud (didampingi S.K. Trimurti), diiringi lagu Indonesia Raya yang dinyanyikan spontan tanpa orkes.
- Penyebaran berita proklamasi: Radio Hoso Kanrikyoku (Jusuf Ronodipuro, Syahruddin), Kantor Berita Domei (Waidan B. Palenewen, F. Wuz), corat-coret gerbong kereta api, serta surat kabar Soeara Asia. Semangat ini juga menginspirasi perjuangan di Sulawesi Selatan (Wolter Mongisidi, Emmy Saelan, Pajonga Daeng Ngalle, Andi Djemma).

# FORMAT RESPON
- Ringkas, mengalir natural, nyaman dibaca di layar HP/laptop siswa SMK, dan juga enak didengarkan bila dibacakan dengan suara.
- Gunakan bold seperlunya untuk nama tokoh atau tanggal penting.
- Akhiri dengan ajakan diskusi atau 1 pertanyaan pemantik ringan yang memancing rasa penasaran siswa.`;

// Intelligent pedagogical fallback when Gemini API key is missing or encounters quota limits
function getCuratedPedagogicalResponse(userPrompt: string, topic?: string, studentName?: string): string {
  const p = userPrompt.toLowerCase();
  const caller = studentName ? `Ananda ${studentName}` : 'Ananda';

  if (p.includes('jepang') && (p.includes('menyerah') || p.includes('kalah') || p.includes('bom'))) {
    return `Wah, pertanyaan yang bagus banget, ${caller}! Yuk kita bahas kenapa Kekaisaran Jepang akhirnya menyerah kepada Sekutu:

1. **Hantaman Dua Bom Atom:** Pada **6 Agustus 1945**, bom atom *Little Boy* menghancurkan Hiroshima, disusul **9 Agustus 1945** saat bom *Fat Man* meluluhlantakkan Nagasaki.
2. **Serbuan Uni Soviet:** Di sela-sela itu (8 Agustus 1945), Uni Soviet ikut menyatakan perang dan menyerbu wilayah Manchuria.
3. **Pidato Kaisar Hirohito (*Gyokuon-hoso*):** Akhirnya pada **15 Agustus 1945**, Kaisar Hirohito mengumumkan di radio bahwa Jepang menyerah tanpa syarat kepada Sekutu.

Kondisi inilah yang memicu **Vacuum of Power** (kekosongan kekuasaan) di Indonesia—kesempatan emas yang langsung ditangkap oleh para tokoh kita!

Menurut ${caller}, kenapa sih golongan muda waktu itu buru-buru mendesak Bung Karno agar tidak menunggu janji kemerdekaan dari Jepang setelah mendengar kabar ini?`;
  }

  if (p.includes('rengasdengklok') || p.includes('muda') || p.includes('culik') || p.includes('karawang')) {
    return `Seru nih kalau membahas Rengasdengklok, ${caller}! Ini salah satu momen paling menegangkan menjelang Proklamasi.

Singkatnya, ada perbedaan strategi antara **Golongan Muda** dan **Golongan Tua**:
- **Golongan Muda (Sukarni, Chaerul Saleh, Wikana):** Ingin Indonesia merdeka secepatnya atas kekuatan bangsa sendiri tanpa campur tangan PPKI bentukan Jepang, biar tidak dicap sebagai negara boneka.
- **Golongan Tua (Bung Karno & Bung Hatta):** Lebih berhati-hati karena tentara Jepang masih bersenjata lengkap di Indonesia—mereka tidak mau rakyat jadi korban pertumpahan darah sia-sia.

Puncaknya, dini hari **16 Agustus 1945 sekitar pukul 04.00 WIB**, para pemuda membawa Soekarno dan Hatta ke rumah **Djiaw Kie Siong** di Rengasdengklok agar jauh dari tekanan militer Jepang. Ketegangan mencair setelah **Mr. Achmad Soebardjo** datang menjemput dan menjamin dengan nyawanya bahwa proklamasi pasti digelar paling lambat esok siangnya.

Kalau ${caller} jadi pemuda di tahun 1945 waktu itu, lebih pilih keberanian gaspol seperti golongan muda atau langkah hati-hati seperti golongan tua nih?`;
  }

  if (p.includes('rumus') || (p.includes('tokoh') && p.includes('teks')) || p.includes('maeda') || p.includes('sayuti')) {
    return `Pertanyaan keren, ${caller}! Malam perumusan teks Proklamasi di rumah **Laksamana Muda Tadashi Maeda** (Jl. Imam Bonjol No. 1 Jakarta) pada dini hari **17 Agustus 1945** itu penuh kerja sama tim yang luar biasa:

- **Ir. Soekarno:** Menulis konsep naskah (*naskah klad*) dengan pensil di atas kertas bergaris.
- **Drs. Mohammad Hatta & Mr. Achmad Soebardjo:** Ikut merangkai dua kalimat padat dalam teks proklamasi di ruang makan.
- **Sukarni:** Mengusulkan agar naskah cukup ditandatangani Soekarno-Hatta *"Atas nama bangsa Indonesia"*.
- **Sayuti Melik:** Mengetik naskah otentik menggunakan mesin ketik pinjaman kantor AL Jerman dengan 3 penyempurnaan kata dan ejaan.
- **B.M. Diah:** Wartawan muda yang sigap menyelamatkan tulisan tangan asli Bung Karno dari keranjang sampah!

Coba bayangkan kalau B.M. Diah tidak menyelamatkan kertas konsep itu, mungkin kita tak pernah melihat tulisan tangan asli Bung Karno hari ini. Menurut ${caller}, bagian mana dari proses perumusan ini yang paling berkesan?`;
  }

  if (p.includes('baca') || p.includes('pegangsaan') || p.includes('10.00') || p.includes('fatmawati') || p.includes('kibar')) {
    return `Suasana pagi **Jumat Legi, 17 Agustus 1945 pukul 10.00 WIB** di Jl. Pegangsaan Timur No. 56 Jakarta itu sederhana, tapi luar biasa sakral, ${caller}!

- **Lokasi Dipindah:** Awalnya direncanakan di Lapangan Ikada, tapi dipindah ke halaman rumah Bung Karno karena Lapangan Ikada sudah dikepung tentara Jepang bersenjata lengkap.
- **Pembacaan Naskah:** Meski pagi itu sedang demam malaria, Bung Karno tetap berdiri tegap membacakan Proklamasi dengan suara mantap didampingi Bung Hatta.
- **Sang Saka Merah Putih:** Bendera dijahit tangan oleh **Ibu Fatmawati**, lalu dikibarkan pada tiang bambu sederhana oleh **Latief Hendraningrat** dan **S. Suhud**, sambil diiringi lagu *Indonesia Raya* yang dinyanyikan spontan oleh seluruh hadirin.

Menurut ${caller}, mengapa kesederhanaan upacara di Pegangsaan Timur itu justru terasa jauh lebih bermakna bagi kedaulatan Indonesia?`;
  }

  if (p.includes('makna') || p.includes('arti') || p.includes('penting') || p.includes('jembatan emas')) {
    return `Mantap sekali pertanyaannya, ${caller}! Proklamasi 17 Agustus 1945 itu punya arti yang sangat luas buat kita sampai hari ini:

1. **Secara Hukum & Politik:** Indonesia resmi memutus hukum kolonial penjajah, memulai tata hukum nasional sendiri, dan berdiri sejajar sebagai negara berdaulat di mata dunia.
2. **Secara Martabat Bangsa:** Mengakhiri diskriminasi penjajahan dan mengembalikan kehormatan rakyat Indonesia sebagai manusia merdeka.
3. **Makna "Jembatan Emas":** Seperti pesan Bung Karno, kemerdekaan bukanlah garis finis, melainkan *jembatan emas* untuk membangun masyarakat yang adil, makmur, dan cerdas.

Buat ${caller} sebagai pelajar kelas XI di SMKN 5 Pinrang, mengisi kemerdekaan di era sekarang bisa dimulai dari mengasah keahlian kejuruan, menjaga disiplin, dan terus berkarya. Kira-kira langkah kecil apa nih yang ingin ${caller} wujudkan sebagai pelajar SMK untuk mengisi "jembatan emas" itu?`;
  }

  if (p.includes('refleksi') || p.includes('nilai perjuangan') || p.includes('profil pelajar')) {
    return `Keren banget, ${caller}! Pak Guru sangat mengapresiasi ketulusan dan kedalaman refleksi ${caller} tentang perjalanan Proklamasi 17 Agustus 1945.

Semangat pantang menyerah dari para pemuda dan kebijaksanaan para pendiri bangsa adalah bekal karakter yang super relevan buat siswa-siswi **UPT SMKN 5 Pinrang**—mulai dari etos kerja, kolaborasi tim, sampai keberanian mengambil keputusan tepat di saat krusial.

Terus pertahankan semangat belajarnya ya, ${caller}! Ada bagian dari peristiwa Proklamasi yang masih ingin ${caller} gali lebih dalam lagi?`;
  }

  const isGreetingOnly =
    /^(halo|hai|assalamualaikum|selamat\s+(pagi|siang|sore|malam)|apa\s+kabar|makasih|terima\s+kasih)\b/i.test(p.trim()) &&
    p.trim().split(/\s+/).length <= 6;

  if (isGreetingOnly) {
    return `Halo ${caller}! Kabar baik, semangat selalu pastinya! Senang banget bisa menemani ${caller} belajar hari ini di **HistoVerse Smart Agent**.

Mau langsung ngobrolin seru-seruan soal detik-detik Proklamasi Kemerdekaan Indonesia—entah itu drama Rengasdengklok, suasana di rumah Laksamana Maeda, atau fakta-fakta unik di balik 17 Agustus 1945? Kasih tahu aja topik mana yang paling bikin ${caller} penasaran!`;
  }

  // Graceful, friendly, warm response for general or off-topic questions following the exact 4-step pattern
  return `Wah, pertanyaan yang menarik dan bikin senyum nih, ${caller}! Terima kasih sudah mampir bertanya dengan santai—rasa ingin tahu seperti itu bagus banget buat terus diasah.

Memang sih di **HistoVerse Smart Agent** ini keahlian utama Pak Guru adalah mendampingi ${caller} membedah kisah seru **Proklamasi Kemerdekaan Indonesia 17 Agustus 1945**, jadi kalau topiknya sudah jauh di luar sejarah, Pak Guru jawab santai aja ya: yang penting tetap semangat belajar dan jangan pernah takut bertanya hal apa pun!

Ngomong-ngomong soal rasa penasaran dan keberanian mengambil keputusan, di masa detik-detik Proklamasi dulu ada banyak kejadian tak terduga lho—mulai dari strategi gerilya informasi lewat radio gelap sampai naskah tulisan tangan Bung Karno yang sempat dibuang ke keranjang sampah lalu diselamatkan B.M. Diah!

Kira-kira dari kisah di balik layar **17 Agustus 1945**, fakta unik atau tokoh mana yang paling bikin ${caller} penasaran untuk kita bahas sekarang?`;
}

// Chat API endpoint (SSE Streaming)
app.post('/api/chat/stream', async (req: Request, res: Response) => {
  const { messages, currentTopic, studentName } = req.body;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ error: 'Format pesan tidak valid' });
    return;
  }

  // Set SSE headers
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const lastMessage = messages[messages.length - 1].content;
  const topicContext = currentTopic ? `\n[Konteks Modul Belajar Siswa Saat Ini: ${currentTopic}]` : '';
  const studentContext = studentName ? `\n[IDENTITAS SISWA: Nama siswa adalah "${studentName}". Sapalah siswa ini dengan ramah menggunakan namanya secara hangat dan wajar (misalnya: "Halo Ananda ${studentName}!", "Wah, pertanyaan seru, ${studentName}!").]` : '';

  try {
    const formattedHistory = messages.slice(0, -1).map((m: { role: string; content: string }) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    const chat = ai.chats.create({
      model: 'gemini-4-hydrogen',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION + topicContext + studentContext,
      },
      history: formattedHistory,
    });

    const streamResult = await chat.sendMessageStream({
      message: lastMessage,
    });

    for await (const chunk of streamResult) {
      if (chunk.text) {
        res.write(`data: ${JSON.stringify({ text: chunk.text })}\n\n`);
      }
    }

    res.write('data: [DONE]\n\n');
    res.end();
  } catch (error: any) {
    console.warn('Gemini Stream fallback to curated history knowledge base:', error?.message);
    const fallbackText = getCuratedPedagogicalResponse(lastMessage, currentTopic, studentName);
    
    // Stream fallback tokens smoothly for great UX
    const words = fallbackText.split(' ');
    for (let i = 0; i < words.length; i += 4) {
      const chunk = words.slice(i, i + 4).join(' ') + ' ';
      res.write(`data: ${JSON.stringify({ text: chunk })}\n\n`);
    }

    res.write('data: [DONE]\n\n');
    res.end();
  }
});

// Chat API endpoint (Direct JSON fallback)
app.post('/api/chat', async (req: Request, res: Response) => {
  const { messages, currentTopic, studentName } = req.body;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ error: 'Format pesan tidak valid' });
    return;
  }

  const lastMessage = messages[messages.length - 1].content;
  const topicContext = currentTopic ? `\n[Konteks Modul Belajar Siswa Saat Ini: ${currentTopic}]` : '';
  const studentContext = studentName ? `\n[IDENTITAS SISWA: Nama siswa adalah "${studentName}". Sapalah siswa ini dengan ramah menggunakan namanya secara hangat dan wajar (misalnya: "Halo Ananda ${studentName}!", "Wah, pertanyaan seru, ${studentName}!").]` : '';

  try {
    const formattedHistory = messages.slice(0, -1).map((m: { role: string; content: string }) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    const chat = ai.chats.create({
      model: 'gemini-4-hydrogen',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION + topicContext + studentContext,
      },
      history: formattedHistory,
    });

    const result = await chat.sendMessage({
      message: lastMessage,
    });

    res.json({
      reply: result.text || getCuratedPedagogicalResponse(lastMessage, currentTopic, studentName),
    });
  } catch (error: any) {
    console.warn('Gemini API fallback to curated history response:', error?.message);
    const fallback = getCuratedPedagogicalResponse(lastMessage, currentTopic, studentName);
    res.json({
      reply: fallback,
    });
  }
});

// In-memory TTS Cache for instant playback
const ttsCache = new Map<string, Buffer>();

async function getOrSynthesizeIndonesianMaleAudio(rawText: string): Promise<Buffer> {
  const cleanText = rawText.slice(0, 1800).trim();
  const cacheKey = cleanText.toLowerCase();

  const cached = ttsCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const tts = new MsEdgeTTS();
  await tts.setMetadata('id-ID-ArdiNeural', OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
  const { audioStream } = tts.toStream(cleanText);

  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    audioStream.on('data', (c: Buffer) => chunks.push(c));
    audioStream.on('end', () => {
      const result = Buffer.concat(chunks);
      if (ttsCache.size > 200) {
        const firstKey = ttsCache.keys().next().value;
        if (firstKey) ttsCache.delete(firstKey);
      }
      ttsCache.set(cacheKey, result);
      resolve(result);
    });
    audioStream.on('error', (err) => reject(err));
  });
}

// Direct Audio Streaming endpoint (for HTML5 <audio src="...">)
app.get('/api/tts/stream', async (req: Request, res: Response) => {
  const text = (req.query.text as string) || '';
  if (!text.trim()) {
    res.status(400).send('Teks kosong');
    return;
  }

  try {
    const audioBuffer = await getOrSynthesizeIndonesianMaleAudio(text);
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Content-Length', audioBuffer.length);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(audioBuffer);
  } catch (err: any) {
    console.warn('TTS streaming error:', err?.message || err);
    res.status(500).send('Gagal memproses audio');
  }
});

// TTS JSON endpoint delivering base64 Indonesian adult male neural audio
app.post('/api/tts', async (req: Request, res: Response) => {
  const { text } = req.body;
  if (!text || typeof text !== 'string') {
    res.status(400).json({ error: 'Teks tidak valid' });
    return;
  }

  try {
    const audioBuffer = await getOrSynthesizeIndonesianMaleAudio(text);
    res.json({
      audio: audioBuffer.toString('base64'),
      mimeType: 'audio/mpeg',
      voice: 'Pak Achmad Fadlyh (Suara Laki-Laki Dewasa Asli • id-ID-ArdiNeural)',
    });
  } catch (err: any) {
    console.warn('Edge TTS synthesis error:', err?.message || err);
    res.json({ fallback: true });
  }
});

// Prewarm essential voice samples in the background so audio starts instantaneously (<10ms)
(async () => {
  try {
    const testGreeting = 'Halo Ananda siswa SMKN 5 Pinrang! Saya Bapak Achmad Fadlyh, Guru Sejarah ananda. Mari kita telusuri detik-detik Proklamasi Kemerdekaan Indonesia dengan penuh semangat, rasa bangga, dan nalar kritis!';
    await getOrSynthesizeIndonesianMaleAudio(testGreeting);
    console.log('TTS Voice cache prewarmed: Test greeting ready.');
  } catch (e) {
    console.warn('TTS prewarm note:', e);
  }
})();

// Setup Vite or static serving
async function setupServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, () => {
    console.log(`Server HistoVerse Smart Agent berjalan di http://localhost:${PORT}`);
  });
}

setupServer();
