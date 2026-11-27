import { useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import type { ActiveTab } from './components/BottomNav';
import { Header } from './components/Header';
import type { FontScale } from './components/Header';
import { LatihanTab } from './components/LatihanTab';
import { MateriTab } from './components/MateriTab';
import { TanyaTab } from './components/TanyaTab';

const FONT_STORAGE_KEY = 'gkj_majelis_font_scale';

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

  useEffect(() => {
    document.documentElement.dataset.fontScale = fontScale;
    try {
      window.localStorage.setItem(FONT_STORAGE_KEY, fontScale);
    } catch {
      // Ignore storage access errors
    }
  }, [fontScale]);

  function handleSelectTab(tab: ActiveTab) {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="min-h-dvh w-full bg-[#EDE7DA]">
      <div className="max-w-[480px] mx-auto min-h-dvh bg-[#FAF7F0] sm:border-x sm:border-[#E2D9C6] flex flex-col">
        <Header fontScale={fontScale} onChangeFontScale={setFontScale} />

        <main className="flex-1 px-4 pt-4 pb-24">
          {activeTab === 'tanya' && <TanyaTab />}
          {activeTab === 'materi' && <MateriTab />}
          {activeTab === 'latihan' && <LatihanTab />}
        </main>

        <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />
      </div>
    </div>
  );
}
