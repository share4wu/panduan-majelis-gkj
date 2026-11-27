import { useEffect, useRef, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import type { ActiveTab } from './components/BottomNav';
import { Header } from './components/Header';
import type { FontScale } from './components/Header';
import { LatihanTab } from './components/LatihanTab';
import { MateriTab } from './components/MateriTab';
import { TanyaTab } from './components/TanyaTab';
import { askMajelisAssistant } from './utils/gkjAssistant';
import type { AnswerSource } from './utils/gkjAssistant';
import type { MateriNavigationTarget } from './utils/referenceResolver';

const FONT_STORAGE_KEY = 'gkj_majelis_font_scale';

export interface TanyaSessionState {
  question: string;
  askedQuestion: string;
  answer: string;
  answerSource: AnswerSource | null;
  scrollY: number;
  answerNonce: number;
}

function getInitialFontScale(): FontScale {
  if (typeof window === 'undefined') return 'normal';
  try {
    const saved = window.localStorage.getItem(FONT_STORAGE_KEY);
    if (saved === 'normal' || saved === 'large' || saved === 'xlarge') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'normal';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('tanya');
  const [fontScale, setFontScale] = useState<FontScale>(getInitialFontScale);
  const [materiTarget, setMateriTarget] = useState<
    (MateriNavigationTarget & { nonce: number }) | null
  >(null);

  const [tanyaState, setTanyaState] = useState<TanyaSessionState>({
    question: '',
    askedQuestion: '',
    answer: '',
    answerSource: null,
    scrollY: 0,
    answerNonce: 0,
  });
  const [tanyaLoading, setTanyaLoading] = useState(false);
  const tanyaLoadingRef = useRef(false);

  useEffect(() => {
    document.documentElement.dataset.fontScale = fontScale;
    try {
      window.localStorage.setItem(FONT_STORAGE_KEY, fontScale);
    } catch {
      // Ignore storage access errors
    }
  }, [fontScale]);

  function saveCurrentTanyaScroll() {
    if (activeTab === 'tanya' && typeof window !== 'undefined') {
      const currentY = window.scrollY;
      setTanyaState((prev) =>
        prev.scrollY === currentY ? prev : { ...prev, scrollY: currentY }
      );
    }
  }

  function handleSelectTab(tab: ActiveTab) {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (tab !== activeTab) {
      saveCurrentTanyaScroll();
    }
    setActiveTab(tab);
    if (tab !== 'tanya' || !tanyaState.answer) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleOpenMateriReference(target: MateriNavigationTarget) {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    saveCurrentTanyaScroll();
    setMateriTarget({ ...target, nonce: Date.now() });
    setActiveTab('materi');
  }

  function handleTanyaQuestionChange(question: string) {
    setTanyaState((prev) => ({ ...prev, question }));
  }

  async function handleTanyaSubmit(textToAsk: string) {
    const trimmed = textToAsk.trim();
    if (!trimmed || tanyaLoadingRef.current) return;

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    tanyaLoadingRef.current = true;
    setTanyaLoading(true);
    setTanyaState((prev) => ({
      ...prev,
      question: trimmed,
      askedQuestion: trimmed,
      answer: '',
      answerSource: null,
      scrollY: 0,
    }));

    try {
      const result = await askMajelisAssistant(trimmed);
      setTanyaState((prev) => ({
        ...prev,
        answer: result.answer,
        answerSource: result.source,
        answerNonce: prev.answerNonce + 1,
      }));
    } finally {
      tanyaLoadingRef.current = false;
      setTanyaLoading(false);
    }
  }

  return (
    <div className="min-h-dvh w-full bg-[#EDE7DA]">
      <div className="max-w-[480px] mx-auto min-h-dvh bg-[#FAF7F0] sm:border-x sm:border-[#E2D9C6] flex flex-col">
        <Header fontScale={fontScale} onChangeFontScale={setFontScale} />

        <main className="flex-1 px-4 pt-4 pb-24">
          {activeTab === 'tanya' && (
            <TanyaTab
              state={tanyaState}
              loading={tanyaLoading}
              onChangeQuestion={handleTanyaQuestionChange}
              onSubmitQuestion={handleTanyaSubmit}
              onOpenMateri={handleOpenMateriReference}
            />
          )}
          {activeTab === 'materi' && (
            <MateriTab navigationTarget={materiTarget} />
          )}
          {activeTab === 'latihan' && <LatihanTab />}
        </main>

        <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />
      </div>
    </div>
  );
}
