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
  'bisa',
  'dapat',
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
]);

const SYNONYM_MAP: Record<string, string[]> = {
  kawin: ['nikah', 'pernikahan', 'pemberkatan'],
  menikah: ['nikah', 'pernikahan', 'pemberkatan'],
  diberkati: ['nikah', 'pernikahan', 'pemberkatan'],
  pemberkatan: ['nikah', 'pernikahan'],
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
        `[${i.title} | ${i.reference}]\n${i.points.map((p) => `- ${p}`).join('\n')}`
    )
    .join('\n\n');

  const tgtlList = GKJ_SEARCH_ITEMS.filter((i) => i.book === 'tgtl')
    .map(
      (i) =>
        `[${i.title} | ${i.reference}]\n${i.points.map((p) => `- ${p}`).join('\n')}`
    )
    .join('\n\n');

  return `=== BUKU 1: PPA GKJ EDISI 2019 (DASAR AJARAN) ===\n${ppaList}\n\n=== BUKU 2: TGTL 2015 & PEDOMAN-PEDOMAN GKJ 2018 (ATURAN PELAKSANAAN) ===\n${tgtlList}`;
}

const CLIENT_SYSTEM_INSTRUCTION = `Anda adalah "Asisten Cerdas Majelis GKJ", pendamping praktis bagi anggota Majelis GKJ (Penatua, Diaken, dan Pendeta), termasuk warga adiyuswa.

ATURAN MUTLAK:
1. Jawablah HANYA berdasarkan isi dua dokumen resmi GKJ di bawah ini (PPA GKJ 2019 dan TGTL & Pedoman GKJ). Jangan mengarang pasal atau halaman.
2. Buat jawaban SINGKAT, PADAT, dan LANGSUNG PADA POKOK MASALAH agar mudah dibaca cepat di layar HP:
   - Maksimal 3 sampai 5 poin pendek per bagian (satu kalimat singkat per poin).
   - Hindari paragraf pembuka atau penutup yang panjang dan bertele-tele.
3. Apabila tidak diatur dalam kedua dokumen, nyatakan singkat dan sarankan pembahasan pastoral transformatif di Persidangan Majelis Gereja.
4. WAJIB gunakan struktur baku di bawah ini (pisahkan kedua buku bila relevan):
### Menurut PPA GKJ (Dasar Ajaran):
- (maks. 3–5 poin pendek; bila hanya diuraikan prinsip umumnya, sebutkan singkat)
Rujukan PPA GKJ 2019: (Bab, hal. ...)

### Menurut TGTL & Pedoman (Aturan Pelaksanaan):
- (maks. 3–5 poin pendek langsung menjawab boleh/tidaknya, syarat, dan prosedurnya)
Rujukan TGTL & Pedoman: (Bab/Bagian, Pasal, hal. ...)

### Langkah Terarah bagi Majelis:
- (1–2 poin tindakan praktis saat percakapan gerejawi, perkunjungan, atau rapat Majelis)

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
      score += 18;
    }
  }

  const titleLower = item.title.toLowerCase();
  const bodyLower = item.points.join(' ').toLowerCase();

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
    .filter((x) => x.score >= 5)
    .sort((a, b) => b.score - a.score);

  const rankedTgtl = GKJ_SEARCH_ITEMS.filter((i) => i.book === 'tgtl')
    .map((item) => ({ item, score: scoreItem(item, normalizedQuery, tokens) }))
    .filter((x) => x.score >= 5)
    .sort((a, b) => b.score - a.score);

  const topPpa = rankedPpa[0]?.item ?? null;
  const topTgtl = rankedTgtl[0]?.item ?? null;

  if (!topPpa && !topTgtl) {
    return [
      'Kata kunci tersebut belum ditemukan di ringkasan internal PPA GKJ 2019 maupun TGTL & Pedoman GKJ.',
      '',
      '- Coba kata kunci singkat seperti: **baptis anak**, **perjamuan**, **nikah beda agama**, **nikah beda gereja**, **attestasi**, **penatua**, **kuorum PMG**, atau **pepanthan**.',
      '- Anda juga dapat membuka Tab **Materi** di bawah untuk membaca per bab.',
    ].join('\n');
  }

  const parts: string[] = [];

  if (topPpa) {
    parts.push('### Menurut PPA GKJ (Dasar Ajaran):');
    for (const point of topPpa.points.slice(0, 4)) {
      parts.push(`- ${point}`);
    }
    parts.push(`Rujukan PPA GKJ 2019: ${topPpa.reference}`);
  } else {
    parts.push('### Menurut PPA GKJ (Dasar Ajaran):');
    parts.push(
      '- Topik teknis ini tidak diatur rinci di PPA GKJ 2019; pelaksanaannya merujuk langsung pada TGTL & Pedoman di bawah.'
    );
    parts.push('Rujukan PPA GKJ 2019: Tidak diatur secara khusus.');
  }

  parts.push('');

  if (topTgtl) {
    parts.push('### Menurut TGTL & Pedoman (Aturan Pelaksanaan):');
    for (const point of topTgtl.points.slice(0, 4)) {
      parts.push(`- ${point}`);
    }
    parts.push(`Rujukan TGTL & Pedoman: ${topTgtl.reference}`);
  } else {
    parts.push('### Menurut TGTL & Pedoman (Aturan Pelaksanaan):');
    parts.push(
      '- Topik ajaran iman ini berpusat pada PPA GKJ 2019 dan tidak diatur sebagai pasal prosedural tersendiri di TGTL & Pedoman.'
    );
    parts.push('Rujukan TGTL & Pedoman: Tidak diatur secara khusus.');
  }

  const actionPool: string[] = [];
  if (topTgtl) {
    actionPool.push(...topTgtl.actionSteps);
  }
  if (topPpa && actionPool.length < 2) {
    for (const step of topPpa.actionSteps) {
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
