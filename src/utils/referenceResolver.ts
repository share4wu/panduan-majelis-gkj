import { GKJ_SOURCE_DOCUMENT_URLS } from '../data/gkjSearchData';
import { PPA_TOPICS, TGTL_TOPICS } from '../data/materiData';
import type { BookKey, MateriTopic } from '../data/materiData';

export interface MateriNavigationTarget {
  book: BookKey;
  topicId: string;
  sectionHeading?: string;
  topicTitle: string;
}

export function getExternalDocumentUrl(book: BookKey): string | null {
  const raw = GKJ_SOURCE_DOCUMENT_URLS[book]?.trim();
  if (!raw) return null;
  return raw;
}

function buildTarget(
  topic: MateriTopic,
  sectionIndex?: number
): MateriNavigationTarget {
  const section =
    typeof sectionIndex === 'number' ? topic.sections[sectionIndex] : undefined;
  return {
    book: topic.book,
    topicId: topic.id,
    sectionHeading: section?.heading,
    topicTitle: topic.title,
  };
}

function resolvePpaTarget(refLower: string, contextLower: string): MateriNavigationTarget {
  const findTopic = (id: string) =>
    PPA_TOPICS.find((t) => t.id === id) ?? PPA_TOPICS[0];

  if (/\bbab\s*vi\b|hukum\s*(?:ke-?\s*\d+|kasih|sepuluh)|pengakuan\s*iman|doa\s*bapa/i.test(refLower)) {
    const topic = findTopic('ppa-bab6-warisan-rohani');
    const secIdx = /\bvi\.[34]\b|pengakuan\s*iman|\bdoa\b/i.test(refLower) ? 1 : 0;
    return buildTarget(topic, secIdx);
  }

  if (/\bbab\s*v\b|\bnegara\b|\bpolitik\b|\bagama\b|\balam\b|\biptek\b|\bbudaya\b/i.test(refLower)) {
    const topic = findTopic('ppa-bab5-orang-percaya-dunia');
    if (/\bv\.5\b|\bnegara\b|\bpolitik\b/i.test(refLower)) return buildTarget(topic, 1);
    if (/\bv\.6\b|\bagama\b/i.test(refLower)) return buildTarget(topic, 2);
    return buildTarget(topic, 0);
  }

  if (/\bbab\s*iv\b|\bgereja\b|\bmajelis\b|\bsakramen\b|\bbaptis\b|\bperjamuan\b|\bibadah\b/i.test(refLower)) {
    const topic = findTopic('ppa-bab4-gereja');
    if (/\biv\.4\b|\bmajelis\b|\bkepemimpinan\b/i.test(refLower)) return buildTarget(topic, 1);
    if (/\biv\.[56]\b|\bsakramen\b|\bbaptis\b|\bperjamuan\b|\bibadah\b|hal\.?\s*4[6-9]|hal\.?\s*5[01]/i.test(refLower)) {
      return buildTarget(topic, 2);
    }
    return buildTarget(topic, 0);
  }

  if (/\bbab\s*iii\b|\bpenyelamatan\b|\btritunggal\b|\bpertobatan\b/i.test(refLower)) {
    const topic = findTopic('ppa-bab3-penyelamatan');
    if (/tritunggal|peristiwa/i.test(refLower)) return buildTarget(topic, 1);
    if (/percaya|tobat|pertobatan/i.test(refLower)) return buildTarget(topic, 2);
    return buildTarget(topic, 0);
  }

  if (/\bbab\s*ii\b|\b66\s*kitab\b|\bkanonik\b|\broh\s*kudus\b|\balkitab\b/i.test(refLower)) {
    const topic = findTopic('ppa-bab2-alkitab');
    return buildTarget(topic, /roh\s*kudus|kewibawaan/i.test(refLower) ? 1 : 0);
  }

  if (/pendahuluan|\bbab\s*i\b|\breformasi\b|\bfungsi\s*ppa\b/i.test(refLower)) {
    const topic = findTopic('ppa-pendahuluan-bab1');
    return buildTarget(topic, /\bbab\s*i\b|fungsi/i.test(refLower) ? 1 : 0);
  }

  // Fallback berbasis kecocokan teks terhadap topik PPA
  return fallbackTopicMatch(PPA_TOPICS, `${refLower} ${contextLower}`);
}

function resolveTgtlTarget(refLower: string, contextLower: string): MateriNavigationTarget {
  const findTopic = (id: string) =>
    TGTL_TOPICS.find((t) => t.id === id) ?? TGTL_TOPICS[0];

  // Prioritaskan Pedoman II.C–E (Sakramen, Sidi, Pernikahan) jika disebut eksplisit
  if (/(?:bagian|pedoman)\s*ii\.[cde]\b|sakramen|baptis|perjamuan|\bsidi\b|pernikahan|nikah|hal\.?\s*12[0-9]|hal\.?\s*130/i.test(refLower)) {
    const topic = findTopic('tgtl-pedoman-sakramen-pernikahan');
    if (/ii\.e\b|pernikahan|\bnikah\b|hal\.?\s*12[7-9]|hal\.?\s*130/i.test(refLower)) {
      return buildTarget(topic, 2);
    }
    if (/perjamuan|hal\.?\s*12[45]/i.test(refLower)) {
      return buildTarget(topic, 1);
    }
    return buildTarget(topic, 0);
  }

  // Pembiakan pepanthan (Pedoman V / Pasal 3) sebelum Klasis/Sinode
  if (/pedoman\s*(?:iii[–-]v|\bv\b)|pepanthan|pembiakan|\bpasal\s*3\b|hal\.?\s*14[5-7]/i.test(refLower)) {
    const topic = findTopic('tgtl-sistem-keanggotaan');
    return buildTarget(topic, 2);
  }

  // Harta & Kerjasama (TL Bab VI–VII, Pasal 19–20, Pedoman VIII)
  if (/\bbab\s*(?:vi|vii)\b|\bpasal\s*(?:19|20)\b|pedoman\s*viii\b|\bharta\b|\bidkk\b|\baudit\b|kerjasama|hal\.?\s*(?:9[89]|10[0-3]|15[4-7])/i.test(refLower)) {
    const topic = findTopic('tgtl-harta-kerjasama');
    const secIdx = /\bpasal\s*20\b|\baudit\b|kerjasama/i.test(refLower) ? 1 : 0;
    return buildTarget(topic, secIdx);
  }

  // Klasis & Sinode (TL Bab V, Pasal 17–18, Pedoman III–IV)
  if (/\bbab\s*v\b|\bpasal\s*(?:17|18)\b|pedoman\s*(?:iii|iv)\b|\bklasis\b|\bsinode\b|visitasi|hal\.?\s*(?:7[5-9]|8[0-9]|9[0-7]|13[1-9]|14[0-4])/i.test(refLower)) {
    const topic = findTopic('tgtl-klasis-sinode');
    const secIdx = /\bpasal\s*18\b|\bsinode\b|pedoman\s*iv\b/i.test(refLower) ? 1 : 0;
    return buildTarget(topic, secIdx);
  }

  // Kepemimpinan & Persidangan Majelis (TL Bab IV, Pasal 9–16)
  if (/\bbab\s*iv\b|\bpasal\s*(?:9|10|11|12|13|14|15|16)\b|\bmajelis\b|\bpenatua\b|\bdiaken\b|\bpendeta\b|konsulen|emeritus|\bpmg\b|kuorum|hal\.?\s*(?:5[6-9]|6[0-9]|7[0-4])/i.test(refLower)) {
    const topic = findTopic('tgtl-kepemimpinan-majelis');
    if (/\bpasal\s*11\b|\bpmg\b|kuorum|persidangan/i.test(refLower)) {
      return buildTarget(topic, 2);
    }
    if (/\bpasal\s*(?:10\.2|12|13|14|15|16)\b|konsulen|emeritus|\bpendeta\b/i.test(refLower)) {
      return buildTarget(topic, 1);
    }
    return buildTarget(topic, 0);
  }

  // Tugas Panggilan (TL Bab III, Pasal 7–8, Pedoman II.A–B & II.F)
  if (/\bbab\s*iii\b|\bpasal\s*[78]\b|(?:bagian|pedoman)\s*ii\.[abf]\b|katekisasi|perkunjungan|\bibadah\b|hal\.?\s*(?:4[2-9]|5[0-5]|11[4-9])/i.test(refLower)) {
    const topic = findTopic('tgtl-tugas-panggilan');
    const secIdx = /(?:bagian|pedoman)\s*ii\.[abf]\b|katekisasi|perkunjungan|\bibadah\b/i.test(refLower)
      ? 1
      : 0;
    return buildTarget(topic, secIdx);
  }

  // Sistem Gereja & Keanggotaan / Attestasi (TG, TL Bab I–II, Pasal 1–6, Pedoman I)
  if (/\bbab\s*(?:i|ii)\b|\bpasal\s*[1-6]\b|pedoman\s*i\b|attestasi|atestasi|keanggotaan|keberatan|mukadimah|lampiran|\btg\b/i.test(refLower)) {
    const topic = findTopic('tgtl-sistem-keanggotaan');
    if (/\bpasal\s*6\b|pedoman\s*i\b|attestasi|atestasi|pindah/i.test(refLower)) {
      return buildTarget(topic, 1);
    }
    return buildTarget(topic, 0);
  }

  return fallbackTopicMatch(TGTL_TOPICS, `${refLower} ${contextLower}`);
}

function fallbackTopicMatch(topics: MateriTopic[], combinedLower: string): MateriNavigationTarget {
  const words = combinedLower
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3);

  let bestTopic = topics[0];
  let bestSecIdx = 0;
  let bestScore = -1;

  for (const topic of topics) {
    topic.sections.forEach((sec, idx) => {
      const text = `${topic.title} ${topic.sourceRef} ${sec.heading} ${sec.reference} ${sec.points.join(' ')}`.toLowerCase();
      let score = 0;
      for (const w of words) {
        if (sec.reference.toLowerCase().includes(w)) score += 4;
        if (sec.heading.toLowerCase().includes(w)) score += 3;
        if (text.includes(w)) score += 1;
      }
      if (score > bestScore) {
        bestScore = score;
        bestTopic = topic;
        bestSecIdx = idx;
      }
    });
  }

  return buildTarget(bestTopic, bestSecIdx);
}

/**
 * Mengurai baris rujukan (misalnya "Rujukan PPA GKJ 2019: ..." atau "Rujukan TGTL & Pedoman: ...")
 * menjadi target navigasi langsung ke Tab Materi beserta sub-bagiannya.
 */
export function resolveReferenceTarget(
  referenceLine: string,
  contextText = ''
): MateriNavigationTarget | null {
  const cleanLine = referenceLine.replace(/\*\*/g, '').trim();
  if (!cleanLine) return null;

  const isPpaLine = /^Rujukan\s+PPA/i.test(cleanLine);
  const isTgtlLine = /^Rujukan\s+(?:TGTL|Tata\s+Gereja|Pedoman)/i.test(cleanLine);

  const colonIdx = cleanLine.indexOf(':');
  const refValue = colonIdx >= 0 ? cleanLine.slice(colonIdx + 1).trim() : cleanLine;
  const refLower = refValue.toLowerCase();
  const contextLower = contextText.toLowerCase();

  // Jika tertulis "Tidak diatur secara khusus" / "tidak merinci" tanpa rujukan Bab/Pasal/Pedoman bernomor, jangan paksa tautan
  const hasExplicitCitation =
    /\b(?:bab\s*[ivx]+|pasal\s*\d+|bagian\s*[ivx]+|pedoman\s*[ivx]+|pendahuluan|mukadimah|lampiran|hal\.?\s*\d+)\b/i.test(
      refValue
    );
  if (
    /tidak\s+(?:diatur|merinci|disebut)/i.test(refLower) &&
    !hasExplicitCitation
  ) {
    return null;
  }

  // Jika baris rujukan hanya menyebut ayat Alkitab tanpa PPA/TGTL, jangan arahkan paksa
  const mentionsBookCitation =
    isPpaLine ||
    isTgtlLine ||
    /\b(?:ppa|tgtl|tl|tg|pedoman|bagian\s+ii)\b/i.test(refLower);
  if (!mentionsBookCitation && !hasExplicitCitation) {
    return null;
  }

  if (isPpaLine) {
    if (
      /alkitab/i.test(refLower) &&
      !hasExplicitCitation
    ) {
      return null;
    }
    return resolvePpaTarget(refLower, contextLower);
  }

  if (isTgtlLine) {
    return resolveTgtlTarget(refLower, contextLower);
  }

  if (/\bppa\b/i.test(cleanLine)) {
    return resolvePpaTarget(cleanLine.toLowerCase(), contextLower);
  }

  return resolveTgtlTarget(cleanLine.toLowerCase(), contextLower);
}

/**
 * Mengekstrak rujukan tambahan yang muncul di isi jawaban (misalnya "Bagian II.E",
 * "PPA Bab IV", "TGTL Bab VI") apabila jawaban tidak menyertakan baris "Rujukan ...:".
 */
export function extractFallbackCitations(answerText: string): Array<{
  label: string;
  target: MateriNavigationTarget;
}> {
  const lines = answerText.split(/\r?\n/).map((l) => l.trim());
  const hasPpaRujukanLine = lines.some(
    (l) => /^Rujukan\s+PPA/i.test(l) && resolveReferenceTarget(l, answerText) !== null
  );
  const hasTgtlRujukanLine = lines.some(
    (l) =>
      /^Rujukan\s+(?:TGTL|Tata\s+Gereja|Pedoman)/i.test(l) &&
      resolveReferenceTarget(l, answerText) !== null
  );

  const results: Array<{ label: string; target: MateriNavigationTarget }> = [];
  const seenKeys = new Set<string>();

  const citationRegex =
    /\b(PPA(?:\s+GKJ(?:\s+2019)?)?\s+Bab\s+[IVX]+(?:\.\d+(?:[–-]\d+)?)?|(?:TGTL|TL)\s+Bab\s+[IVX]+(?:[–-][IVX]+)?(?:\s+Pasal\s+\d+(?:[–-]\d+)?)?|(?:Bagian|Pedoman(?:-pedoman\s+GKJ)?(?:\s+Bagian)?)\s+II\.[A-F]|Pedoman\s+[IVX]+(?:[–-][IVX]+)?)\b/gi;

  for (const match of answerText.matchAll(citationRegex)) {
    const label = match[0].trim();
    const isPpa = /^ppa/i.test(label);
    if (isPpa && hasPpaRujukanLine) continue;
    if (!isPpa && hasTgtlRujukanLine) continue;

    const target = isPpa
      ? resolvePpaTarget(label.toLowerCase(), answerText.toLowerCase())
      : resolveTgtlTarget(label.toLowerCase(), answerText.toLowerCase());

    const key = `${target.book}:${target.topicId}:${target.sectionHeading ?? ''}`;
    if (!seenKeys.has(key)) {
      seenKeys.add(key);
      results.push({ label, target });
    }
  }

  return results;
}
