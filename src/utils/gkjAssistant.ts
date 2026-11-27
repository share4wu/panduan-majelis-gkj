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
]);

const SYNONYM_MAP: Record<string, string[]> = {
  kawin: ['nikah', 'pernikahan', 'pemberkatan'],
  menikah: ['nikah', 'pernikahan', 'pemberkatan'],
  pemberkatan: ['nikah', 'pernikahan'],
  pindah: ['attestasi', 'perpindahan', 'warga'],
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
  agama: ['agama', 'lain', 'toleransi', 'dialog'],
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

const CLIENT_SYSTEM_INSTRUCTION = `Anda adalah "Asisten Cerdas Majelis GKJ", pendamping belajar dan pelayanan bagi anggota Majelis Gereja Kristen Jawa (Penatua, Diaken, dan Pendeta), termasuk warga adiyuswa (lansia).

ATURAN MUTLAK:
1. Jawablah HANYA berdasarkan isi dua dokumen resmi GKJ di bawah ini:
   - Pokok-pokok Ajaran GKJ (PPA GKJ) Edisi 2019
   - Tata Gereja dan Tata Laksana (TGTL) GKJ 2015 & Pedoman-pedoman GKJ 2018
2. JANGAN mengarang aturan, ayat, pasal, atau halaman yang tidak ada di referensi.
3. Apabila hal yang ditanyakan tidak diatur dalam kedua dokumen tersebut, sampaikan dengan ramah bahwa hal itu belum diatur secara khusus di PPA GKJ 2019 maupun TGTL & Pedoman GKJ, dan sarankan pembahasan secara pastoral transformatif di Persidangan Majelis Gereja.
4. Gunakan bahasa Indonesia yang hangat, santun, kalimat pendek, serta poin-poin ("-") agar nyaman dibaca warga dewasa dan adiyuswa.
5. PISAHKAN jawaban secara tegas menggunakan dua sub-judul baku berikut (bila terkait keduanya, tampilkan keduanya terpisah; bila hanya ada di satu buku, jelaskan secara singkat untuk buku satunya):
### Menurut PPA GKJ (Dasar Ajaran):
- (poin-poin dari PPA GKJ 2019)
Rujukan PPA GKJ 2019: (Bab dan Halaman)

### Menurut TGTL & Pedoman (Aturan Pelaksanaan):
- (poin-poin dari TGTL & Pedoman GKJ)
Rujukan TGTL & Pedoman: (Bab/Bagian, Pasal, dan Halaman)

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
      score += 14;
    }
  }

  const titleLower = item.title.toLowerCase();
  const bodyLower = item.points.join(' ').toLowerCase();

  for (const token of tokens) {
    if (item.keywords.includes(token)) {
      score += 6;
    } else if (item.keywords.some((kw) => kw.includes(token) || token.includes(kw))) {
      score += 4;
    }

    if (titleLower.includes(token)) {
      score += 5;
    }
    if (bodyLower.includes(token)) {
      score += 2;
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

  const scoredPpa = GKJ_SEARCH_ITEMS.filter((i) => i.book === 'ppa')
    .map((item) => ({ item, score: scoreItem(item, normalizedQuery, tokens) }))
    .filter((x) => x.score >= 4)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  const scoredTgtl = GKJ_SEARCH_ITEMS.filter((i) => i.book === 'tgtl')
    .map((item) => ({ item, score: scoreItem(item, normalizedQuery, tokens) }))
    .filter((x) => x.score >= 4)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  if (scoredPpa.length === 0 && scoredTgtl.length === 0) {
    return [
      'Salam kasih, Bapak/Ibu Majelis. Kata kunci tersebut belum ditemukan secara spesifik dalam ringkasan dokumen internal PPA GKJ 2019 maupun TGTL & Pedoman GKJ.',
      '',
      'Silakan coba gunakan kata kunci yang lebih singkat (misalnya: **baptis anak**, **perjamuan**, **nikah beda gereja**, **attestasi**, **penatua**, **diaken**, **kuorum PMG**, **keberatan sah**, **pepanthan**, atau **IDKK**), atau buka Tab **Materi** di bawah untuk membaca per bab.',
    ].join('\n');
  }

  const parts: string[] = [];

  parts.push('### Menurut PPA GKJ (Dasar Ajaran):');
  if (scoredPpa.length > 0) {
    for (const { item } of scoredPpa) {
      parts.push(`**${item.title}**`);
      for (const point of item.points) {
        parts.push(`- ${point}`);
      }
    }
    parts.push(
      `Rujukan PPA GKJ 2019: ${scoredPpa.map((s) => s.item.reference).join(' ; ')}`
    );
  } else {
    parts.push(
      '- Topik teknis yang ditanyakan tidak diatur secara rinci dalam buku PPA GKJ Edisi 2019; silakan merujuk pada aturan pelaksanaan di bawah.'
    );
    parts.push('Rujukan PPA GKJ 2019: Tidak diatur secara khusus.');
  }

  parts.push('');
  parts.push('### Menurut TGTL & Pedoman (Aturan Pelaksanaan):');
  if (scoredTgtl.length > 0) {
    for (const { item } of scoredTgtl) {
      parts.push(`**${item.title}**`);
      for (const point of item.points) {
        parts.push(`- ${point}`);
      }
    }
    parts.push(
      `Rujukan TGTL & Pedoman: ${scoredTgtl.map((s) => s.item.reference).join(' ; ')}`
    );
  } else {
    parts.push(
      '- Topik teologis/ajaran ini berfokus pada pokok iman dalam PPA GKJ 2019 dan tidak diatur sebagai pasal teknis tersendiri di TGTL & Pedoman.'
    );
    parts.push('Rujukan TGTL & Pedoman: Tidak diatur secara khusus.');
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
