import { GoogleGenAI } from '@google/genai';
import { GKJ_SEARCH_ITEMS } from '../data/gkjSearchData';
import type { SearchKnowledgeItem } from '../data/gkjSearchData';

export type AnswerSource = 'ai' | 'local';

export interface MajelisAnswerResult {
  answer: string;
  source: AnswerSource;
}

const STOPWORDS = new Set([
  'yang',
  'dan',
  'atau',
  'di',
  'ke',
  'dari',
  'untuk',
  'pada',
  'dalam',
  'dengan',
  'itu',
  'ini',
  'ada',
  'adalah',
  'apa',
  'apakah',
  'bagaimana',
  'siapa',
  'kapan',
  'dimana',
  'berapa',
  'bila',
  'jika',
  'kalau',
  'boleh',
  'bolehkah',
  'bisa',
  'bisakah',
  'dapat',
  'dapatkah',
  'harus',
  'wajib',
  'tentang',
  'mengenai',
  'menurut',
  'gkj',
  'gereja',
  'aturan',
  'syarat',
  'prosedur',
  'cara',
  'hukum',
  'tolong',
  'jelaskan',
  'mohon',
  'secara',
  'setelah',
  'sudah',
  'belum',
  'pernah',
  'status',
  'hidup',
  'mati',
  'lagi',
  'ulang',
]);

const SYNONYM_MAP: Record<string, string[]> = {
  kawin: ['nikah', 'pernikahan', 'pemberkatan'],
  menikah: ['nikah', 'pernikahan', 'pemberkatan'],
  nikah: ['nikah', 'pernikahan'],
  diberkati: ['nikah', 'pernikahan', 'pemberkatan'],
  pemberkatan: ['nikah', 'pernikahan'],
  cerai: ['cerai', 'perceraian', 'janda', 'duda'],
  bercerai: ['cerai', 'perceraian', 'janda', 'duda'],
  perceraian: ['cerai', 'perceraian', 'janda', 'duda'],
  janda: ['janda', 'duda', 'cerai', 'perceraian'],
  duda: ['janda', 'duda', 'cerai', 'perceraian'],
  pindah: ['attestasi', 'perpindahan'],
  atestasi: ['attestasi', 'pindah', 'perpindahan'],
  pensiun: ['emeritus', 'pendeta'],
  protes: ['keberatan', 'sah'],
  komplain: ['keberatan', 'sah'],
  rapat: ['persidangan', 'pmg', 'sidang', 'kuorum'],
  duid: ['harta', 'keuangan', 'uang'],
  uang: ['harta', 'keuangan', 'idkk', 'audit'],
  dana: ['harta', 'keuangan', 'idkk'],
  pemekaran: ['pembiakan', 'pepanthan'],
  pendewasaan: ['pembiakan', 'pepanthan'],
  lansia: ['adiyuswa', 'sakit'],
  pemilu: ['politik', 'negara'],
};

function buildFullClientCorpus(): string {
  const ppaList = GKJ_SEARCH_ITEMS.filter((i) => i.book === 'ppa')
    .map(
      (i) =>
        `[${i.title} | ${i.reference}]\nSikap Utama: ${i.directStance}\n${i.points.map((p) => `- ${p}`).join('\n')}`
    )
    .join('\n\n');

  const tgtlList = GKJ_SEARCH_ITEMS.filter((i) => i.book === 'tgtl')
    .map(
      (i) =>
        `[${i.title} | ${i.reference}]\nKetentuan Utama: ${i.directStance}\n${i.points.map((p) => `- ${p}`).join('\n')}`
    )
    .join('\n\n');

  return `=== BUKU 1: PPA GKJ EDISI 2019 (DASAR AJARAN) ===\n${ppaList}\n\n=== BUKU 2: TGTL 2015 & PEDOMAN-PEDOMAN GKJ 2018 (ATURAN PELAKSANAAN) ===\n${tgtlList}`;
}

const CLIENT_SYSTEM_INSTRUCTION = `Anda adalah "Asisten Cerdas Majelis GKJ", pendamping praktis bagi anggota Majelis GKJ (Penatua, Diaken, dan Pendeta), termasuk warga adiyuswa.

ATURAN UTAMA:
1. Jadikan dua dokumen resmi GKJ di bawah ini (PPA GKJ Edisi 2019 dan TGTL & Pedoman-pedoman GKJ) sebagai dasar utama jawaban Anda, lengkap dengan rujukan Bab/Pasal/Halaman apabila relevan.
2. Apabila suatu pertanyaan membutuhkan peneguhan lebih lanjut atau tidak terjawab rinci pada kedua dokumen tersebut, Anda DIPERBOLEHKAN melengkapi jawaban dengan rujukan ayat/perikop Alkitab yang relevan serta penjelasan pastoral yang SELARAS dan TIDAK BERTENTANGAN dengan semangat teologis PPA GKJ maupun watak pastoral transformatif TGTL GKJ.
3. JANGAN mengarang aturan tata gereja, pasal, atau halaman baru yang tidak ada di referensi. Jika suatu perkara bergantung pada kebijakan lokal, keputusan Persidangan Majelis Gereja/Klasis, atau pertimbangan pastoral khusus, jelaskan dengan jujur, singkat, dan terarah.
4. POLA JAWABAN WAJIB DI AWAL (langsung ke inti, tanpa salam pembuka panjang):
   - Baris pertama WAJIB berupa pernyataan sikap utama yang ringkas dan tegas menjawab pertanyaan (contoh: "**Sikap Utama:** Dapat dilayani dengan syarat...", "**Sikap Utama:** Pada prinsipnya...", atau "**Sikap Utama:** Secara ketentuan...").
   - Jangan melenceng ke topik yang tidak berkaitan dengan pertanyaan.
5. Buat isi tiap bagian SINGKAT, PADAT, maksimal 3–4 poin pendek per bagian agar mudah dibaca cepat di layar HP, menggunakan format baku berikut:
**Sikap Utama:** (1 kalimat tegas langsung menjawab pertanyaan)

### Menurut PPA GKJ (Dasar Ajaran):
- (maks. 3–4 poin pendek dari PPA GKJ 2019; dapat ditambah peneguhan ayat/perikop Alkitab yang selaras bila relevan)
Rujukan PPA GKJ 2019: (Bab, hal. ... — atau cantumkan rujukan Alkitab pendukung bila PPA tidak merinci)

### Menurut TGTL & Pedoman (Aturan Pelaksanaan):
- (maks. 3–4 poin pendek tentang aturan, syarat, dan prosedur; bila bergantung pada keputusan Majelis/Klasis atau pertimbangan pastoral khusus, nyatakan secara jujur dan singkat)
Rujukan TGTL & Pedoman: (Bab/Bagian, Pasal, hal. ... — atau nyatakan bila tidak diatur sebagai pasal khusus)

### Langkah Terarah bagi Majelis:
- (1–2 poin tindakan praktis yang penuh kasih saat percakapan gerejawi, perkunjungan, atau rapat Majelis)

SUMBER REFERENSI RESMI GKJ:
${buildFullClientCorpus()}`;

function tokenize(text: string): string[] {
  const cleaned = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);

  const expanded = new Set<string>();
  for (const token of cleaned) {
    if (!STOPWORDS.has(token)) {
      expanded.add(token);
      const syns = SYNONYM_MAP[token];
      if (syns) {
        syns.forEach((s) => expanded.add(s));
      }
    }
  }
  return Array.from(expanded);
}

function scoreItem(
  item: SearchKnowledgeItem,
  normalizedQuery: string,
  tokens: string[]
): number {
  let score = 0;

  for (const phrase of item.phrases) {
    if (normalizedQuery.includes(phrase)) {
      score += 22;
    }
  }

  const titleLower = item.title.toLowerCase();
  const bodyLower = `${item.directStance} ${item.points.join(' ')}`.toLowerCase();

  for (const token of tokens) {
    if (item.keywords.includes(token)) {
      score += 6;
    } else if (
      item.keywords.some((kw) => kw.includes(token) || token.includes(kw))
    ) {
      score += 3;
    }

    if (titleLower.includes(token)) {
      score += 5;
    }
    if (bodyLower.includes(token)) {
      score += 1.5;
    }
  }

  return score;
}

export function searchLocalGkjKnowledge(question: string): string {
  const normalizedQuery = question
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const tokens = tokenize(normalizedQuery);

  const rankedPpa = GKJ_SEARCH_ITEMS.filter((i) => i.book === 'ppa')
    .map((item) => ({ item, score: scoreItem(item, normalizedQuery, tokens) }))
    .filter((x) => x.score >= 6)
    .sort((a, b) => b.score - a.score);

  const rankedTgtl = GKJ_SEARCH_ITEMS.filter((i) => i.book === 'tgtl')
    .map((item) => ({ item, score: scoreItem(item, normalizedQuery, tokens) }))
    .filter((x) => x.score >= 6)
    .sort((a, b) => b.score - a.score);

  const bestTgtlEntry = rankedTgtl[0] ?? null;
  const bestPpaEntry = rankedPpa[0] ?? null;

  // Pastikan pasangan PPA tetap relevan secara domain dengan topik TGTL terbaik (mencegah nyasar ke topik lain seperti politik atau perceraian)
  let selectedPpa: SearchKnowledgeItem | null = bestPpaEntry?.item ?? null;
  const selectedTgtl: SearchKnowledgeItem | null = bestTgtlEntry?.item ?? null;

  if (selectedTgtl && bestTgtlEntry && bestTgtlEntry.score >= 12) {
    const sameDomainPpa = rankedPpa.find(
      (entry) => entry.item.domain === selectedTgtl.domain
    );
    selectedPpa = sameDomainPpa ? sameDomainPpa.item : null;
  }

  if (!selectedPpa && !selectedTgtl) {
    return [
      '**Sikap Utama:** Kata kunci tersebut belum ditemukan secara spesifik dalam ringkasan dokumen internal PPA GKJ 2019 maupun TGTL & Pedoman GKJ.',
      '',
      '- Coba kata kunci singkat seperti: **baptis anak**, **perjamuan**, **nikah beda agama**, **nikah beda gereja**, **menikah lagi**, **cerai hidup**, **attestasi**, **penatua**, **kuorum PMG**, atau **pepanthan**.',
      '- Anda juga dapat membuka Tab **Materi** di bawah untuk membaca per bab.',
    ].join('\n');
  }

  const primaryStance =
    selectedTgtl &&
    (!selectedPpa ||
      (bestTgtlEntry?.score ?? 0) >= (bestPpaEntry?.score ?? 0) - 2)
      ? selectedTgtl.directStance
      : selectedPpa!.directStance;

  const parts: string[] = [];
  parts.push(`**Sikap Utama:** ${primaryStance}`);
  parts.push('');

  if (selectedPpa) {
    parts.push('### Menurut PPA GKJ (Dasar Ajaran):');
    for (const point of selectedPpa.points.slice(0, 4)) {
      parts.push(`- ${point}`);
    }
    parts.push(`Rujukan PPA GKJ 2019: ${selectedPpa.reference}`);
  } else {
    parts.push('### Menurut PPA GKJ (Dasar Ajaran):');
    parts.push(
      '- Hal teknis ini tidak diatur rinci dalam PPA GKJ Edisi 2019; pelaksanaannya berpedoman pada aturan gerejawi di bawah.'
    );
    parts.push('Rujukan PPA GKJ 2019: Tidak diatur secara khusus.');
  }

  parts.push('');

  if (selectedTgtl) {
    parts.push('### Menurut TGTL & Pedoman (Aturan Pelaksanaan):');
    for (const point of selectedTgtl.points.slice(0, 4)) {
      parts.push(`- ${point}`);
    }
    parts.push(`Rujukan TGTL & Pedoman: ${selectedTgtl.reference}`);
  } else {
    parts.push('### Menurut TGTL & Pedoman (Aturan Pelaksanaan):');
    parts.push(
      '- Topik ajaran iman ini berfokus pada PPA GKJ 2019 dan tidak diatur sebagai pasal prosedural tersendiri di TGTL & Pedoman.'
    );
    parts.push('Rujukan TGTL & Pedoman: Tidak diatur secara khusus.');
  }

  const actionPool: string[] = [];
  if (selectedTgtl) {
    actionPool.push(...selectedTgtl.actionSteps);
  }
  if (selectedPpa && actionPool.length < 2) {
    for (const step of selectedPpa.actionSteps) {
      if (!actionPool.includes(step)) {
        actionPool.push(step);
      }
    }
  }

  if (actionPool.length > 0) {
    parts.push('');
    parts.push('### Langkah Terarah bagi Majelis:');
    for (const step of actionPool.slice(0, 2)) {
      parts.push(`- ${step}`);
    }
  }

  return parts.join('\n');
}

function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error('Request timeout'));
    }, timeoutMs);

    promise
      .then((val) => {
        clearTimeout(timer);
        resolve(val);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

export async function askMajelisAssistant(
  question: string
): Promise<MajelisAnswerResult> {
  const trimmed = question.trim();
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY?.trim();
  const isOnline = typeof navigator === 'undefined' ? true : navigator.onLine;

  if (!apiKey || !isOnline) {
    return {
      answer: searchLocalGkjKnowledge(trimmed),
      source: 'local',
    };
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await withTimeout(
      ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: trimmed,
        config: {
          systemInstruction: CLIENT_SYSTEM_INSTRUCTION,
          temperature: 0.2,
        },
      }),
      12000
    );

    const text = response.text?.trim();
    if (text) {
      return {
        answer: text,
        source: 'ai',
      };
    }
  } catch {
    // Otomatis alihkan ke Pencarian Cerdas Lokal tanpa menampilkan pesan error merah
  }

  return {
    answer: searchLocalGkjKnowledge(trimmed),
    source: 'local',
  };
}
