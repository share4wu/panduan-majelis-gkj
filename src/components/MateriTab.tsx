import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  ChevronRight,
  Scale,
  Square,
  Volume2,
} from 'lucide-react';
import { PPA_TOPICS, TGTL_TOPICS } from '../data/materiData';
import type { BookKey } from '../data/materiData';
import { useSpeechReader } from '../hooks/useSpeechReader';
import type { MateriNavigationTarget } from '../utils/referenceResolver';

interface MateriTabProps {
  navigationTarget?: (MateriNavigationTarget & { nonce: number }) | null;
}

export function MateriTab({ navigationTarget }: MateriTabProps) {
  const [selectedBook, setSelectedBook] = useState<BookKey>(
    navigationTarget?.book ?? 'ppa'
  );
  const [selectedId, setSelectedId] = useState<string | null>(
    navigationTarget?.topicId ?? null
  );
  const [highlightedSection, setHighlightedSection] = useState<string | null>(
    navigationTarget?.sectionHeading ?? null
  );
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const { isSupported, speakingId, toggleSpeak, stop } = useSpeechReader();

  useEffect(() => {
    if (!navigationTarget) return;
    setSelectedBook(navigationTarget.book);
    setSelectedId(navigationTarget.topicId);
    setHighlightedSection(navigationTarget.sectionHeading ?? null);

    const timer = window.setTimeout(() => {
      if (navigationTarget.sectionHeading) {
        const targetEl = sectionRefs.current[navigationTarget.sectionHeading];
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 90);

    return () => window.clearTimeout(timer);
  }, [navigationTarget]);

  const currentBookTopics = selectedBook === 'ppa' ? PPA_TOPICS : TGTL_TOPICS;
  const selectedIndex = currentBookTopics.findIndex((t) => t.id === selectedId);
  const selectedTopic =
    selectedIndex >= 0 ? currentBookTopics[selectedIndex] : null;
  const nextTopic =
    selectedIndex >= 0 && selectedIndex + 1 < currentBookTopics.length
      ? currentBookTopics[selectedIndex + 1]
      : null;

  function handleSelectBook(book: BookKey) {
    stop();
    setSelectedBook(book);
    setSelectedId(null);
    setHighlightedSection(null);
  }

  function openTopic(id: string) {
    stop();
    setSelectedId(id);
    setHighlightedSection(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function backToList() {
    stop();
    setSelectedId(null);
    setHighlightedSection(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (selectedTopic) {
    const isSpeaking = speakingId === selectedTopic.id;
    const bookLabel =
      selectedTopic.book === 'ppa'
        ? 'Buku 1: PPA GKJ (Ajaran)'
        : 'Buku 2: TGTL & Pedoman (Aturan)';

    return (
      <section aria-labelledby="materi-detail-heading" className="space-y-4">
        <button
          type="button"
          onClick={backToList}
          className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-white hover:bg-[#E9F2FA] border border-[#C9BFA9] text-[#0F4C81] font-bold text-body-scaled flex items-center gap-2 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>Kembali ke Daftar Materi</span>
        </button>

        <article className="bg-white rounded-2xl border border-[#E2D9C6] p-4 sm:p-5 shadow-xs space-y-5">
          <header className="space-y-2 pb-4 border-b border-[#E2D9C6]">
            <p className="text-sm-scaled font-bold text-[#0F4C81] m-0">
              {bookLabel}
            </p>
            <p className="text-sm-scaled font-medium text-[#445063] m-0">
              Bagian {selectedTopic.orderNumber} dari {currentBookTopics.length}{' '}
              · {selectedTopic.sourceRef}
            </p>
            <h2
              id="materi-detail-heading"
              className="font-serif-title text-title-scaled font-bold text-[#141E2E] m-0"
            >
              {selectedTopic.title}
            </h2>

            {isSupported ? (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    toggleSpeak(selectedTopic.id, selectedTopic.speechText)
                  }
                  className={`w-full min-h-[52px] px-4 py-3 rounded-xl font-bold text-body-scaled flex items-center justify-center gap-2.5 transition-colors cursor-pointer ${
                    isSpeaking
                      ? 'bg-[#0A3861] text-white'
                      : 'bg-[#0F4C81] hover:bg-[#0A3861] text-white'
                  }`}
                >
                  {isSpeaking ? (
                    <>
                      <Square className="w-5 h-5 fill-current shrink-0" aria-hidden="true" />
                      <span>Hentikan Suara</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                      <span>Bacakan Suara (Audio)</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <p className="text-sm-scaled text-[#445063] pt-1 m-0">
                Fitur pembaca suara tidak tersedia pada peramban ini.
              </p>
            )}
          </header>

          <div className="space-y-6">
            {selectedTopic.sections.map((section, idx) => {
              const isHighlighted = highlightedSection === section.heading;
              return (
                <div
                  key={section.heading}
                  ref={(el) => {
                    sectionRefs.current[section.heading] = el;
                  }}
                  className={`scroll-mt-24 ${
                    isHighlighted
                      ? 'rounded-xl bg-[#E9F2FA]/75 border-2 border-[#0F4C81] p-3.5'
                      : idx > 0
                        ? 'pt-5 border-t border-[#E2D9C6]'
                        : ''
                  }`}
                >
                  {isHighlighted && (
                    <p className="text-sm-scaled font-bold text-[#0F4C81] mb-1.5 m-0">
                      Rujukan Terkait:
                    </p>
                  )}
                  <h3 className="font-serif-title text-heading-scaled font-bold text-[#0F4C81] m-0">
                    {section.heading}
                  </h3>
                  <p className="text-sm-scaled font-semibold text-[#445063] mt-1 mb-3">
                    {section.reference}
                  </p>

                  <ul className="space-y-3 list-none p-0 m-0">
                    {section.points.map((point, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-2.5 text-body-scaled text-[#141E2E]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.58em] w-2 h-2 rounded-full bg-[#0F4C81] shrink-0"
                        />
                        <span className="flex-1">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </article>

        <div className="flex flex-col gap-3 pt-1">
          {nextTopic && (
            <button
              type="button"
              onClick={() => openTopic(nextTopic.id)}
              className="w-full min-h-[52px] px-4 py-3 rounded-xl bg-[#0F4C81] hover:bg-[#0A3861] text-white font-bold text-body-scaled flex items-center justify-between gap-2 transition-colors cursor-pointer"
            >
              <span className="text-left">Lanjut: {nextTopic.title}</span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={backToList}
            className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-white hover:bg-[#E9F2FA] border border-[#C9BFA9] text-[#0F4C81] font-bold text-body-scaled flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Kembali ke Daftar Materi</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="materi-list-heading" className="space-y-4">
      <div className="space-y-1.5">
        <h2
          id="materi-list-heading"
          className="font-serif-title text-title-scaled font-bold text-[#0F4C81]"
        >
          Ringkasan Materi Praktis
        </h2>
        <p className="text-sm-scaled text-[#445063]">
          Pilih buku di bawah untuk membuka materi sesuai struktur asli masing-masing dokumen.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Pilih buku panduan GKJ"
        className="flex flex-col gap-2.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedBook === 'ppa'}
          onClick={() => handleSelectBook('ppa')}
          className={`w-full min-h-[56px] px-4 py-3 rounded-2xl border-2 text-left font-bold text-body-scaled flex items-center gap-3 transition-colors cursor-pointer ${
            selectedBook === 'ppa'
              ? 'bg-[#0F4C81] border-[#0F4C81] text-white shadow-xs'
              : 'bg-white border-[#C9BFA9] text-[#141E2E] hover:bg-[#E9F2FA]'
          }`}
        >
          <BookMarked className="w-6 h-6 shrink-0" aria-hidden="true" />
          <div className="flex-1 min-w-0">
            <div className="leading-snug">Buku 1: PPA GKJ (Ajaran)</div>
            <div
              className={`text-sm-scaled font-medium ${
                selectedBook === 'ppa' ? 'text-[#DCEAF7]' : 'text-[#445063]'
              }`}
            >
              Edisi 2019 (Uraian) · 6 Bab Pokok Ajaran
            </div>
          </div>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={selectedBook === 'tgtl'}
          onClick={() => handleSelectBook('tgtl')}
          className={`w-full min-h-[56px] px-4 py-3 rounded-2xl border-2 text-left font-bold text-body-scaled flex items-center gap-3 transition-colors cursor-pointer ${
            selectedBook === 'tgtl'
              ? 'bg-[#0F4C81] border-[#0F4C81] text-white shadow-xs'
              : 'bg-white border-[#C9BFA9] text-[#141E2E] hover:bg-[#E9F2FA]'
          }`}
        >
          <Scale className="w-6 h-6 shrink-0" aria-hidden="true" />
          <div className="flex-1 min-w-0">
            <div className="leading-snug">Buku 2: TGTL &amp; Pedoman (Aturan)</div>
            <div
              className={`text-sm-scaled font-medium ${
                selectedBook === 'tgtl' ? 'text-[#DCEAF7]' : 'text-[#445063]'
              }`}
            >
              Tata Gereja, Tata Laksana &amp; Pedoman Praktis
            </div>
          </div>
        </button>
      </div>

      <div className="pt-1 flex flex-col gap-3.5" role="tabpanel">
        {currentBookTopics.map((topic) => (
          <button
            key={topic.id}
            type="button"
            onClick={() => openTopic(topic.id)}
            className="w-full min-h-[76px] text-left bg-white hover:bg-[#E9F2FA]/60 active:bg-[#E9F2FA] rounded-2xl border border-[#C9BFA9] p-4 shadow-xs flex items-center justify-between gap-3 transition-colors cursor-pointer"
          >
            <div className="space-y-1.5 min-w-0 flex-1">
              <div className="flex items-center gap-2 text-sm-scaled font-bold text-[#0F4C81]">
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{topic.sourceRef}</span>
              </div>
              <h3 className="font-serif-title text-heading-scaled font-bold text-[#141E2E] m-0">
                {topic.title}
              </h3>
              <p className="text-sm-scaled text-[#445063] m-0">
                {topic.shortDesc}
              </p>
            </div>
            <ChevronRight
              className="w-6 h-6 text-[#0F4C81] shrink-0"
              aria-hidden="true"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
