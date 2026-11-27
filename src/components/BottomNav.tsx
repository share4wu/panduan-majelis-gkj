import { BookOpen, ClipboardCheck, MessageCircleQuestion } from 'lucide-react';

export type ActiveTab = 'tanya' | 'materi' | 'latihan';

interface BottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

const NAV_ITEMS: {
  id: ActiveTab;
  label: string;
  Icon: typeof MessageCircleQuestion;
}[] = [
  { id: 'tanya', label: 'Tanya', Icon: MessageCircleQuestion },
  { id: 'materi', label: 'Materi', Icon: BookOpen },
  { id: 'latihan', label: 'Latihan Kasus', Icon: ClipboardCheck },
];

export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  return (
    <nav
      aria-label="Menu utama"
      className="fixed bottom-[calc(60px+env(safe-area-inset-bottom))] left-0 right-0 z-40 pointer-events-none"
    >
      <div className="max-w-[480px] mx-auto px-3">
        <div className="bg-white/95 backdrop-blur-md border border-[#C9BFA9] rounded-2xl overflow-hidden pointer-events-auto shadow-[0_6px_22px_rgba(15,76,129,0.12)]">
          <div className="grid grid-cols-3 items-stretch">
            {NAV_ITEMS.map(({ id, label, Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectTab(id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative min-h-[58px] py-2 px-1 flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#E9F2FA] text-[#0F4C81] font-bold'
                      : 'text-[#445063] hover:bg-[#FAF7F0] font-medium'
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-3 right-3 h-[3px] bg-[#0F4C81] rounded-b-full"
                    />
                  )}
                  <Icon
                    className="w-6 h-6 shrink-0"
                    strokeWidth={isActive ? 2.4 : 1.9}
                    aria-hidden="true"
                  />
                  <span className="text-[13.5px] leading-tight text-center">
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
