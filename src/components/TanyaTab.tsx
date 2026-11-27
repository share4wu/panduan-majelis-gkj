import { useEffect, useRef } from 'react';
import {
  BookOpen,
  BookOpenCheck,
  ChevronRight,
  ExternalLink,
  Loader2,
  Send,
  Sparkles,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import type { TanyaSessionState } from '../App';
import { useSpeechReader } from '../hooks/useSpeechReader';
import {
  extractFallbackCitations,
  getExternalDocumentUrl,
  resolveReferenceTarget,
} from '../utils/referenceResolver';
import type { MateriNavigationTarget } from '../utils/referenceResolver';

const QUICK_QUESTIONS = [
  'Syarat baptis anak',
  'Prosedur nikah beda gereja',
  'Tugas Penatua & Diaken',
  'Aturan masa jabatan majelis',
  'Syarat pembiakan pepanthan',
];

function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-[#0F4C81]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function FormattedAnswer({
  text,
  askedQuestion,
  onOpenMateri,
}: {
  text: string;
  askedQuestion: string;
  onOpenMateri?: (target: MateriNavigationTarget) => void;
}) {
  const lines = text.split(/\r?\n/);
  const fallbackCitations = extractFallbackCitations(text);

  return (
    <div className="space-y-2.5 text-body-scaled text-[#141E2E]">
      {lines.map((rawLine, index) => {
        const line = rawLine.trim();
        if (!line) {
          return <div key={index} className="h-1" aria-hidden="true" />;
        }

        if (/^Rujukan/i.test(line)) {
          const target = resolveReferenceTarget(
            line,
            `${askedQuestion} ${text}`
          );

          if (!target || !onOpenMateri) {
            return (
              <div
                key={index}
                className="mt-2 mb-3 pt-2.5 border-t border-[#E2D9C6] text-sm-scaled font-bold text-[#0F4C81]"
              >
                {renderInlineBold(line)}
              </div>
            );
          }

          const externalUrl = getExternalDocumentUrl(target.book);
          const cleanLine = line.replace(/\*\*/g, '');

          return (
            <div
              key={index}
              className="mt-2 mb-3 pt-2.5 border-t border-[#E2D9C6] space-y-2"
            >
              <button
                type="button"
                onClick={() => onOpenMateri(target)}
                aria-label={`${cleanLine}. Ketuk untuk buka di Tab Materi`}
                className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl bg-[#E9F2FA] hover:bg-[#DCEAF7] active:bg-[#CEE3F6] border border-[#BBD4EC] text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-2.5 min-w-0 flex-1">
                  <BookOpen
                    className="w-5 h-5 text-[#0F4C81] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="text-sm-scaled font-bold text-[#0F4C81] underline decoration-[#0F4C81]/60 underline-offset-2 leading-snug">
                      {cleanLine}
                    </div>
                    <div className="text-[13px] font-semibold text-[#445063] leading-snug">
                      Buka di Materi: {target.topicTitle}
                      {target.sectionHeading ? ` · ${target.sectionHeading}` : ''}
                    </div>
                  </div>
                </div>
                <ChevronRight
                  className="w-5 h-5 text-[#0F4C81] shrink-0"
                  aria-hidden="true"
                />
              </button>

              {externalUrl && (
                <a
                  href={externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] px-3.5 py-2 rounded-xl bg-white hover:bg-[#F3EEE3] border border-[#C9BFA9] text-sm-scaled font-bold text-[#0F4C81] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Buka Dokumen Asli</span>
                </a>
              )}
            </div>
          );
        }

        if (/^#{1,3}\s+/.test(line)) {
          const heading = line.replace(/^#{1,3}\s+/, '').replace(/\*\*/g, '');
          const isBookSection = /^Menurut\s+(PPA|TGTL)/i.test(heading);
          const isActionSection = /^Langkah\s+Terarah/i.test(heading);

          if (isBookSection) {
            return (
              <h4
                key={index}
                className="mt-4 first:mt-0 px-3.5 py-2.5 rounded-xl bg-[#E9F2FA] border border-[#C6DCF0] font-serif-title font-bold text-[#0F4C81] text-heading-scaled"
              >
                {heading}
              </h4>
            );
          }

          if (isActionSection) {
            return (
              <h4
                key={index}
                className="mt-4 first:mt-0 px-3.5 py-2.5 rounded-xl bg-[#F3EEE3] border border-[#D8CEBA] font-serif-title font-bold text-[#141E2E] text-heading-scaled"
              >
                {heading}
              </h4>
            );
          }

          return (
            <h4
              key={index}
              className="font-serif-title font-bold text-[#0F4C81] text-heading-scaled pt-2"
            >
              {renderInlineBold(heading)}
            </h4>
          );
        }

        if (/^[-•*]\s+/.test(line)) {
          const item = line.replace(/^[-•*]\s+/, '');
          return (
            <div key={index} className="flex items-start gap-2.5 pl-1">
              <span
                aria-hidden="true"
                className="mt-[0.58em] w-2 h-2 rounded-full bg-[#0F4C81] shrink-0"
              />
              <p className="flex-1 m-0">{renderInlineBold(item)}</p>
            </div>
          );
        }

        if (/^\d+[.)]\s+/.test(line)) {
          const match = line.match(/^(\d+[.)])\s+(.*)$/);
          if (match) {
            return (
              <div key={index} className="flex items-start gap-2 pl-1">
                <span className="font-bold text-[#0F4C81] shrink-0">
                  {match[1]}
                </span>
                <p className="flex-1 m-0">{renderInlineBold(match[2])}</p>
              </div>
            );
          }
        }

        return (
          <p key={index} className="m-0">
            {renderInlineBold(line)}
          </p>
        );
      })}

      {onOpenMateri && fallbackCitations.length > 0 && (
        <div className="pt-3 mt-2 border-t border-[#E2D9C6] space-y-2">
          <p className="text-sm-scaled font-bold text-[#445063] m-0">
            Buka Rujukan Terkait di Tab Materi:
          </p>
          {fallbackCitations.map(({ label, target }) => {
            const externalUrl = getExternalDocumentUrl(target.book);
            return (
              <div key={`${label}-${target.topicId}`} className="space-y-2">
                <button
                  type="button"
                  onClick={() => onOpenMateri(target)}
                  className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl bg-[#E9F2FA] hover:bg-[#DCEAF7] active:bg-[#CEE3F6] border border-[#BBD4EC] text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-2.5 min-w-0 flex-1">
                    <BookOpen
                      className="w-5 h-5 text-[#0F4C81] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="text-sm-scaled font-bold text-[#0F4C81] underline decoration-[#0F4C81]/60 underline-offset-2 leading-snug">
                        {label}
                      </div>
                      <div className="text-[13px] font-semibold text-[#445063] leading-snug">
                        {target.topicTitle}
                        {target.sectionHeading ? ` · ${target.sectionHeading}` : ''}
                      </div>
                    </div>
                  </div>
                  <ChevronRight
                    className="w-5 h-5 text-[#0F4C81] shrink-0"
                    aria-hidden="true"
                  />
                </button>

                {externalUrl && (
                  <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] px-3.5 py-2 rounded-xl bg-white hover:bg-[#F3EEE3] border border-[#C9BFA9] text-sm-scaled font-bold text-[#0F4C81] inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Buka Dokumen Asli</span>
                  </a>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface TanyaTabProps {
  state: TanyaSessionState;
  loading: boolean;
  onChangeQuestion: (question: string) => void;
  onSubmitQuestion: (question: string) => void;
  onOpenMateri?: (target: MateriNavigationTarget) => void;
}

export function TanyaTab({
  state,
  loading,
  onChangeQuestion,
  onSubmitQuestion,
  onOpenMateri,
}: TanyaTabProps) {
  const { question, askedQuestion, answer, answerSource, scrollY, answerNonce } =
    state;
  const answerRef = useRef<HTMLDivElement | null>(null);
  const lastHandledNonceRef = useRef<number>(answerNonce);
  const { isSupported, speakingId, toggleSpeak, stop } = useSpeechReader();

  // Pulihkan posisi scroll terakhir saat kembali dari Tab Materi / Latihan Kasus
  useEffect(() => {
    if (answer) {
      const raf = window.requestAnimationFrame(() => {
        window.scrollTo({ top: scrollY, behavior: 'auto' });
      });
      return () => window.cancelAnimationFrame(raf);
    }
    return undefined;
    // Hanya dijalankan saat TanyaTab di-mount kembali
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll halus ke kotak jawaban hanya ketika jawaban BARU selesai dimuat
  useEffect(() => {
    if (answer && answerNonce > lastHandledNonceRef.current) {
      lastHandledNonceRef.current = answerNonce;
      window.requestAnimationFrame(() => {
        answerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }, [answer, answerNonce]);

  function submitQuestion(textToAsk: string) {
    if (!textToAsk.trim() || loading) return;
    stop();
    onSubmitQuestion(textToAsk);
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    submitQuestion(question);
  }

  const speechCleanText = answer.replace(/\*\*/g, '').replace(/^[-•*]\s+/gm, '');
  const isSpeaking = speakingId === 'tanya-answer';

  return (
    <section aria-labelledby="tanya-heading" className="space-y-5">
      <div className="space-y-1.5">
        <h2
          id="tanya-heading"
          className="font-serif-title text-title-scaled font-bold text-[#0F4C81]"
        >
          Tanya Asisten Majelis
        </h2>
        <p className="text-sm-scaled text-[#445063]">
          Jawaban memisahkan dasar ajaran (<strong>PPA GKJ 2019</strong>) dan
          aturan pelaksanaan (<strong>TGTL &amp; Pedoman GKJ</strong>) beserta
          rujukan masing-masing buku.
        </p>
      </div>

      <form
        onSubmit={handleFormSubmit}
        className="bg-white rounded-2xl border border-[#E2D9C6] p-4 shadow-xs space-y-3"
      >
        <label
          htmlFor="majelis-question-input"
          className="block font-bold text-body-scaled text-[#141E2E]"
        >
          Tulis pertanyaan pelayanan atau ajaran:
        </label>

        <div className="relative">
          <textarea
            id="majelis-question-input"
            rows={3}
            value={question}
            onChange={(e) => onChangeQuestion(e.target.value)}
            placeholder="Contoh: Bagaimana prosedur warga pindah tanpa surat attestasi?"
            className="w-full min-h-[108px] rounded-xl border-2 border-[#C9BFA9] bg-[#FAF7F0] px-3.5 py-3 pr-12 text-body-scaled text-[#141E2E] placeholder:text-[#6B7688] focus:border-[#0F4C81] focus:bg-white transition-colors resize-y"
          />
          {question.length > 0 && (
            <button
              type="button"
              onClick={() => {
                onChangeQuestion('');
                stop();
              }}
              aria-label="Hapus teks pertanyaan"
              className="absolute top-2 right-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-[#445063] hover:bg-[#EDE7DA] cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="w-full min-h-[52px] px-5 py-3 rounded-xl bg-[#0F4C81] hover:bg-[#0A3861] disabled:bg-[#9DB4C9] text-white font-bold text-body-scaled flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin shrink-0" aria-hidden="true" />
              <span>Sedang Mencari Rujukan...</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Tanyakan Sekarang</span>
            </>
          )}
        </button>
      </form>

      <div className="space-y-2.5">
        <p className="text-sm-scaled font-bold text-[#445063]">
          Atau ketuk pertanyaan cepat di bawah ini:
        </p>
        <div className="flex flex-col gap-2.5">
          {QUICK_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              disabled={loading}
              onClick={() => submitQuestion(q)}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white hover:bg-[#E9F2FA] active:bg-[#DCEAF7] border border-[#C9BFA9] text-left text-body-scaled font-semibold text-[#0F4C81] flex items-center justify-between gap-3 transition-colors cursor-pointer disabled:opacity-60"
            >
              <span>{q}</span>
              <Sparkles className="w-5 h-5 shrink-0 text-[#0F4C81]" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      {answer && (
        <div
          ref={answerRef}
          className="bg-white rounded-2xl border border-[#C9BFA9] p-4 sm:p-5 shadow-xs space-y-4"
        >
          <div className="pb-3 border-b border-[#E2D9C6] space-y-2.5">
            {answerSource && (
              <div className="flex items-center justify-end">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F3EEE3] border border-[#E2D9C6] text-[13px] font-semibold text-[#0F4C81]">
                  {answerSource === 'ai' ? (
                    <>
                      <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Dijawab oleh Asisten AI</span>
                    </>
                  ) : (
                    <>
                      <BookOpenCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Pencarian Cepat Dokumen Internal</span>
                    </>
                  )}
                </span>
              </div>
            )}

            <p className="text-sm-scaled font-bold text-[#0F4C81] m-0">
              Jawaban untuk: &ldquo;{askedQuestion}&rdquo;
            </p>
            {isSupported && (
              <button
                type="button"
                onClick={() => toggleSpeak('tanya-answer', speechCleanText)}
                className={`w-full min-h-[48px] px-4 py-2.5 rounded-xl font-bold text-sm-scaled flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  isSpeaking
                    ? 'bg-[#0A3861] text-white'
                    : 'bg-[#E9F2FA] text-[#0F4C81] border border-[#BBD4EC] hover:bg-[#DCEAF7]'
                }`}
              >
                {isSpeaking ? (
                  <>
                    <Square className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                    <span>Hentikan Suara</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Bacakan Jawaban</span>
                  </>
                )}
              </button>
            )}
          </div>

          <FormattedAnswer
            text={answer}
            askedQuestion={askedQuestion}
            onOpenMateri={onOpenMateri}
          />
        </div>
      )}
    </section>
  );
}
