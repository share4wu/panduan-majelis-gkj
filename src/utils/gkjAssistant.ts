import { GoogleGenAI } from '@google/genai';
import { GKJ_SEARCH_ITEMS } from '../data/gkjSearchData';
import type { SearchKnowledgeItem, TopicDomain } from '../data/gkjSearchData';
import { KASUS_LIST } from '../data/kasusData';
import { ALL_MATERI_TOPICS } from '../data/materiData';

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
  'punya',
  'memiliki',
  'lebih',
  'satu',
  'dua',
  'tiga',
  'jemaat',
  'warga',
  'orang',
  'orangtua',
  'anggota',
  'bagian',
  'perkara',
  'masalah',
  'kasus',
  'soal',
  'hal',
  'hanya',
  'saja',
  'tetap',
  'bukan',
  'tidak',
  'misal',
  'misalnya',
  'ingin',
  'mau',
  'bolehkan',
  'dilayankan',
  'mengikuti',
]);

const SYNONYM_MAP: Record<string, string[]> = {
  kawin: ['nikah', 'pernikahan', 'pemberkatan'],
  menikah: ['nikah', 'pernikahan', 'pemberkatan'],
  nikah: ['nikah', 'pernikahan'],
  diberkati: ['nikah', 'pernikahan', 'pemberkatan'],
  pemberkatan: ['nikah', 'pernikahan'],
  poligami: ['poligami', 'monogami', 'istri', 'suami'],
  poliandri: ['poligami', 'monogami', 'istri', 'suami'],
  istri: ['istri', 'suami', 'nikah', 'pernikahan', 'poligami'],
  suami: ['istri', 'suami', 'nikah', 'pernikahan', 'poligami'],
  selingkuh: ['poligami', 'perzinahan', 'zina'],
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
  lansia: ['lansia', 'adiyuswa', 'sakit'],
  adiyuswa: ['lansia', 'adiyuswa', 'sakit'],
  pemilu: ['politik', 'negara'],
};

const FAMILY_SACRAMENT_TRIGGERS = new Set([
  'nikah',
  'menikah',
  'pernikahan',
  'kawin',
  'istri',
  'suami',
  'poligami',
  'poliandri',
  'cerai',
  'perceraian',
  'janda',
  'duda',
  'baptis',
  'baptisan',
  'sidi',
  'perjamuan',
  'katekisasi',
  'pendadaran',
  'selingkuh',
  'zina',
]);

const ALLOWED_FAMILY_DOMAINS = new Set<TopicDomain>([
  'nikah-monogami-poligami',
  'nikah-cerai',
  'nikah-beda-agama',
  'nikah-beda-gereja',
  'baptis-anak',
  'baptis-dewasa-sidi',
  'sidi-khusus-lansia',
  'perjamuan',
  'ibadah-katekisasi',
]);

const HIGH_PRIORITY_DOMAIN_TERMS = new Set([
  'katekisasi',
  'pendadaran',
  'poligami',
  'poliandri',
  'monogami',
  'pepanthan',
  'attestasi',
  'atestasi',
  'idkk',
  'audit',
  'kuorum',
  'pmg',
  'emeritus',
  'konsulen',
  'adiyuswa',
  'lansia',
]);

const OTHER_DOMAIN_EXPLICIT_TRIGGERS = new Set([
  'penatua',
  'diaken',
  'pendeta',
  'majelis',
  'pepanthan',
  'klasis',
  'sinode',
  'idkk',
  'audit',
  'politik',
  'negara',
  'attestasi',
  'atestasi',
  'kuorum',
  'pmg',
]);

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

function tokenize(text: string): { rawTokens: string[]; expandedTokens: string[] } {
  const cleaned = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOPWORDS.has(w));

  const expanded = new Set<string>();
  for (const token of cleaned) {
    expanded.add(token);
    const syns = SYNONYM_MAP[token];
    if (syns) {
      syns.forEach((s) => expanded.add(s));
    }
  }
  return { rawTokens: cleaned, expandedTokens: Array.from(expanded) };
}

function scoreItem(
  item: SearchKnowledgeItem,
  normalizedQuery: string,
  rawTokens: string[]
): { score: number; directHits: number } {
  let score = 0;
  let directHits = 0;

  const hasNegatedDivorce = /\b(tanpa|belum|tidak|bukan)\s+(?:ber)?cerai\b/.test(
    normalizedQuery
  );
  if (item.domain === 'nikah-cerai' && hasNegatedDivorce) {
    return { score: 0, directHits: 0 };
  }

  const hasElderSickHomeContext =
    /\b(lansia|adiyuswa|usia\s+lanjut|sepuh|tua|sakit|di\s+rumah|luar\s+hari\s+minggu)\b/.test(
      normalizedQuery
    );
  if (item.domain === 'sidi-khusus-lansia' && !hasElderSickHomeContext) {
    return { score: 0, directHits: 0 };
  }

  for (const phrase of item.phrases) {
    if (normalizedQuery.includes(phrase)) {
      score += 28;
      directHits += 2;
    }
  }

  const titleWords = new Set(
    item.title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
  );
  const bodyLower = `${item.directStance} ${item.points.join(' ')}`.toLowerCase();

  for (const rawToken of rawTokens) {
    const group = [rawToken, ...(SYNONYM_MAP[rawToken] ?? [])];
    const matchedKeyword = group.find((t) => item.keywords.includes(t));
    if (matchedKeyword) {
      score += HIGH_PRIORITY_DOMAIN_TERMS.has(matchedKeyword) ? 14 : 8;
      directHits += 1;
    }
    if (group.some((t) => titleWords.has(t))) {
      score += 6;
      directHits += 1;
    }
  }

  // Hanya beri bonus kecocokan isi paragraf apabila sudah ada minimal 1 kecocokan topik yang kuat
  if (directHits > 0) {
    for (const rawToken of rawTokens) {
      const group = [rawToken, ...(SYNONYM_MAP[rawToken] ?? [])];
      if (group.some((t) => bodyLower.includes(t))) {
        score += 1.5;
      }
    }
  }

  return { score, directHits };
}

function searchMateriAndKasusFallback(
  rawTokens: string[],
  expandedTokens: string[],
  isFamilyScopedOnly: boolean
): string | null {
  if (rawTokens.length === 0) return null;

  // Pencarian cadangan ke materiData.ts (wajib minimal 2 kata kunci cocok di teks/judul)
  const materiHits = ALL_MATERI_TOPICS.filter((topic) => {
    if (isFamilyScopedOnly) {
      return (
        topic.id === 'ppa-bab4-gereja' ||
        topic.id === 'ppa-bab6-warisan-rohani' ||
        topic.id === 'tgtl-pedoman-sakramen-pernikahan' ||
        topic.id === 'tgtl-tugas-panggilan'
      );
    }
    return true;
  })
    .map((topic) => {
      const fullText = `${topic.title} ${topic.shortDesc} ${topic.sections
        .map((s) => `${s.heading} ${s.points.join(' ')}`)
        .join(' ')}`.toLowerCase();
      let matchedDistinct = 0;
      let titleHits = 0;
      for (const token of expandedTokens) {
        if (topic.title.toLowerCase().includes(token)) titleHits += 1;
        if (fullText.includes(token)) matchedDistinct += 1;
      }
      const bestSection = topic.sections
        .map((sec) => {
          const secText = `${sec.heading} ${sec.points.join(' ')}`.toLowerCase();
          const secScore = expandedTokens.reduce(
            (acc, t) => acc + (secText.includes(t) ? 1 : 0),
            0
          );
          return { sec, secScore };
        })
        .sort((a, b) => b.secScore - a.secScore)[0];

      return {
        topic,
        matchedDistinct,
        score: titleHits * 8 + matchedDistinct * 3,
        bestSection: bestSection?.sec ?? topic.sections[0],
      };
    })
    .filter((x) => x.matchedDistinct >= 2 && x.score >= 10)
    .sort((a, b) => b.score - a.score);

  const kasusHits = KASUS_LIST.filter((kasus) => {
    if (isFamilyScopedOnly) {
      return /Pernikahan|Sakramen|Baptis/i.test(kasus.category);
    }
    return true;
  })
    .map((kasus) => {
      const fullText = `${kasus.category} ${kasus.scenario} ${kasus.question} ${kasus.explanation}`.toLowerCase();
      let matchedDistinct = 0;
      for (const token of expandedTokens) {
        if (fullText.includes(token)) matchedDistinct += 1;
      }
      return { kasus, matchedDistinct, score: matchedDistinct * 4 };
    })
    .filter((x) => x.matchedDistinct >= 2 && x.score >= 10)
    .sort((a, b) => b.score - a.score);

  const topMateri = materiHits[0];
  const topKasus = kasusHits[0];

  if (!topMateri && !topKasus) {
    return null;
  }

  if (topKasus && (!topMateri || topKasus.score >= topMateri.score)) {
    const k = topKasus.kasus;
    const correctOption = k.options[k.correctIndex];
    return [
      `**Sikap Utama:** ${correctOption}`,
      '',
      '### Menurut TGTL & Pedoman (Aturan Pelaksanaan):',
      `- ${k.explanation}`,
      `Rujukan TGTL & Pedoman: ${k.reference}`,
      '',
      '### Langkah Terarah bagi Majelis:',
      `- Anda dapat meninjau studi kasus ini secara lengkap di Tab **Latihan Kasus** (topik: ${k.category}).`,
    ].join('\n');
  }

  const m = topMateri!;
  const isPpa = m.topic.book === 'ppa';
  const sectionHeading = isPpa
    ? '### Menurut PPA GKJ (Dasar Ajaran):'
    : '### Menurut TGTL & Pedoman (Aturan Pelaksanaan):';
  const rujukanLabel = isPpa
    ? `Rujukan PPA GKJ 2019: ${m.bestSection.reference}`
    : `Rujukan TGTL & Pedoman: ${m.bestSection.reference}`;

  return [
    `**Sikap Utama:** ${m.bestSection.points[0] ?? m.topic.shortDesc}`,
    '',
    sectionHeading,
    ...m.bestSection.points.slice(0, 4).map((p) => `- ${p}`),
    rujukanLabel,
    '',
    '### Langkah Terarah bagi Majelis:',
    `- Buka Tab **Materi** -> **${isPpa ? 'Buku 1: PPA GKJ' : 'Buku 2: TGTL & Pedoman'}** -> **${m.topic.title}** untuk membaca uraian dan mendengarkan audio.`,
  ].join('\n');
}

export function searchLocalGkjKnowledge(question: string): string {
  const normalizedQuery = question
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const { rawTokens, expandedTokens } = tokenize(normalizedQuery);

  const hasFamilyTrigger = expandedTokens.some((t) =>
    FAMILY_SACRAMENT_TRIGGERS.has(t)
  );
  const hasOtherDomainTrigger = expandedTokens.some((t) =>
    OTHER_DOMAIN_EXPLICIT_TRIGGERS.has(t)
  );
  const isFamilyScopedOnly = hasFamilyTrigger && !hasOtherDomainTrigger;

  const eligibleItems = isFamilyScopedOnly
    ? GKJ_SEARCH_ITEMS.filter((i) => ALLOWED_FAMILY_DOMAINS.has(i.domain))
    : GKJ_SEARCH_ITEMS;

  const rankedPpa = eligibleItems
    .filter((i) => i.book === 'ppa')
    .map((item) => {
      const { score, directHits } = scoreItem(
        item,
        normalizedQuery,
        rawTokens
      );
      return { item, score, directHits };
    })
    .filter((x) => x.directHits >= 1 && x.score >= 10)
    .sort((a, b) => b.score - a.score);

  const rankedTgtl = eligibleItems
    .filter((i) => i.book === 'tgtl')
    .map((item) => {
      const { score, directHits } = scoreItem(
        item,
        normalizedQuery,
        rawTokens
      );
      return { item, score, directHits };
    })
    .filter((x) => x.directHits >= 1 && x.score >= 10)
    .sort((a, b) => b.score - a.score);

  const bestTgtlEntry = rankedTgtl[0] ?? null;
  const bestPpaEntry = rankedPpa[0] ?? null;

  let selectedPpa: SearchKnowledgeItem | null = bestPpaEntry?.item ?? null;
  const selectedTgtl: SearchKnowledgeItem | null = bestTgtlEntry?.item ?? null;

  // Pastikan pasangan PPA tetap relevan secara domain dengan topik TGTL terbaik
  if (selectedTgtl && bestTgtlEntry && bestTgtlEntry.score >= 12) {
    const sameDomainPpa = rankedPpa.find(
      (entry) => entry.item.domain === selectedTgtl.domain
    );
    selectedPpa = sameDomainPpa ? sameDomainPpa.item : null;
  }

  // Jika belum ada kecocokan kuat di indeks utama, coba cari di materiData.ts dan kasusData.ts
  if (!selectedPpa && !selectedTgtl) {
    const fallbackMatch = searchMateriAndKasusFallback(
      rawTokens,
      expandedTokens,
      isFamilyScopedOnly
    );
    if (fallbackMatch) {
      return fallbackMatch;
    }

    const suggestionHint = isFamilyScopedOnly
      ? 'Tab **Materi** (Buku 1: Bab IV/VI atau Buku 2: Pedoman Sakramen & Pernikahan) dan Tab **Latihan Kasus** (kasus pernikahan/sakramen).'
      : 'Tab **Materi** (Buku 1: PPA GKJ dan Buku 2: TGTL & Pedoman) atau Tab **Latihan Kasus**.';

    return [
      '**Sikap Utama:** Topik spesifik tersebut belum tercantum secara rinci dalam ringkasan pencarian lokal PPA GKJ 2019 maupun TGTL & Pedoman GKJ.',
      '',
      '- Pencarian lokal sengaja tidak memaksakan jawaban dari topik lain yang tidak berkaitan agar Majelis tidak memperoleh rujukan yang keliru.',
      '- Bila memerlukan peneguhan khusus atau penanganan kasus di luar ketentuan umum, hal tersebut perlu dibahas secara pastoral transformatif dalam Persidangan Majelis Gereja.',
      '',
      '### Langkah Terarah bagi Majelis:',
      `- Silakan buka ${suggestionHint}`,
      '- Jika tersedia koneksi internet dan Asisten AI aktif, ajukan pertanyaan kembali untuk memperoleh rujukan ayat Alkitab serta penjelasan pastoral yang selaras.',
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
