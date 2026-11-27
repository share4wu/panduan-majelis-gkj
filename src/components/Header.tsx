export type FontScale = 'normal' | 'large' | 'xlarge';

interface HeaderProps {
  fontScale: FontScale;
  onChangeFontScale: (scale: FontScale) => void;
}

const FONT_OPTIONS: { value: FontScale; label: string; ariaLabel: string }[] = [
  { value: 'normal', label: 'A', ariaLabel: 'Ukuran huruf standar (18px)' },
  { value: 'large', label: 'A+', ariaLabel: 'Ukuran huruf besar (20px)' },
  { value: 'xlarge', label: 'A++', ariaLabel: 'Ukuran huruf sangat besar (23px)' },
];

export function Header({ fontScale, onChangeFontScale }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#E2D9C6] px-3 py-1.5">
      <div className="flex items-center justify-between gap-2 min-h-[48px]">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src="/assets/aistudio/logo_gkj_74f4d796.png"
            alt="Logo Gereja-Gereja Kristen Jawa"
            className="w-9 h-9 object-contain shrink-0"
          />
          <div className="min-w-0">
            <h1 className="font-serif-title text-[17px] font-bold leading-tight text-[#0F4C81] truncate">
              Panduan Majelis GKJ
            </h1>
            <p className="text-[12px] font-medium text-[#445063] leading-tight truncate">
              PPA 2019 · TGTL &amp; Pedoman
            </p>
          </div>
        </div>

        <div
          className="flex items-center gap-1 shrink-0"
          role="group"
          aria-label="Pengatur ukuran huruf"
        >
          {FONT_OPTIONS.map((opt) => {
            const active = fontScale === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChangeFontScale(opt.value)}
                aria-label={opt.ariaLabel}
                aria-pressed={active}
                className={`min-h-[48px] min-w-[44px] px-2.5 rounded-xl font-bold transition-colors flex items-center justify-center cursor-pointer ${
                  opt.value === 'normal'
                    ? 'text-[15px]'
                    : opt.value === 'large'
                      ? 'text-[17px]'
                      : 'text-[19px]'
                } ${
                  active
                    ? 'bg-[#0F4C81] text-white shadow-sm'
                    : 'bg-white text-[#141E2E] border border-[#C9BFA9] hover:bg-[#E9F2FA]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
