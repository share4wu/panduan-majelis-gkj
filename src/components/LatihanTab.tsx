import { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Square,
  Volume2,
} from 'lucide-react';
import { KASUS_LIST } from '../data/kasusData';
import { useSpeechReader } from '../hooks/useSpeechReader';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function LatihanTab() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const { isSupported, speakingId, toggleSpeak, stop } = useSpeechReader();

  const currentCase = KASUS_LIST[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect =
    hasAnswered && selectedOption === currentCase.correctIndex;

  function handleSelectOption(optionIdx: number) {
    if (hasAnswered) return;
    stop();
    setSelectedOption(optionIdx);
    if (optionIdx === currentCase.correctIndex) {
      setCorrectCount((c) => c + 1);
    }
  }

  function handleNextCase() {
    stop();
    if (currentIndex + 1 < KASUS_LIST.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setIsFinished(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleRestart(startAtIndex = 0) {
    stop();
    setCurrentIndex(startAtIndex);
    setSelectedOption(null);
    setCorrectCount(0);
    setIsFinished(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (isFinished) {
    return (
      <section aria-labelledby="latihan-done-heading" className="space-y-5">
        <div className="bg-white rounded-2xl border border-[#E2D9C6] p-5 shadow-xs space-y-4 text-center">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#E9F2FA] text-[#0F4C81] flex items-center justify-center">
            <Award className="w-8 h-8" aria-hidden="true" />
          </div>
          <h2
            id="latihan-done-heading"
            className="font-serif-title text-title-scaled font-bold text-[#0F4C81] m-0"
          >
            Latihan Kasus Selesai
          </h2>
          <p className="text-body-scaled text-[#141E2E] m-0">
            Anda menjawab tepat <strong>{correctCount}</strong> dari{' '}
            <strong>{KASUS_LIST.length}</strong> studi kasus Majelis GKJ.
          </p>
          <p className="text-sm-scaled text-[#445063] m-0">
            Kiranya latihan ini menolong pelayanan kita sebagai Majelis agar
            semakin selaras dengan PPA GKJ 2019 dan semangat pastoral
            transformatif TGTL GKJ.
          </p>

          <button
            type="button"
            onClick={() => handleRestart(0)}
            className="w-full min-h-[52px] px-5 py-3 rounded-xl bg-[#0F4C81] hover:bg-[#0A3861] text-white font-bold text-body-scaled flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Ulangi Semua Latihan</span>
          </button>
        </div>
      </section>
    );
  }

  const progressPercent = Math.round(
    ((currentIndex + (hasAnswered ? 1 : 0)) / KASUS_LIST.length) * 100
  );
  const explanationSpeech = `${
    isCorrect ? 'Jawaban Anda tepat.' : 'Mari kita cermati bersama.'
  } ${currentCase.explanation} Rujukan: ${currentCase.reference}`;
  const isSpeaking = speakingId === `kasus-${currentCase.id}`;

  return (
    <section aria-labelledby="latihan-heading" className="space-y-4">
      <div className="space-y-2">
        <div className="flex items-baseline justify-between gap-2">
          <h2
            id="latihan-heading"
            className="font-serif-title text-title-scaled font-bold text-[#0F4C81] m-0"
          >
            Latihan Kasus Majelis
          </h2>
          <span className="text-sm-scaled font-bold text-[#0F4C81] shrink-0">
            {currentIndex + 1} / {KASUS_LIST.length}
          </span>
        </div>

        <div
          className="w-full h-2.5 bg-[#E2D9C6] rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Progres latihan kasus ${currentIndex + 1} dari ${KASUS_LIST.length}`}
        >
          <div
            className="h-full bg-[#0F4C81] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <article className="bg-white rounded-2xl border border-[#E2D9C6] p-4 sm:p-5 shadow-xs space-y-4">
        <p className="text-sm-scaled font-bold text-[#0F4C81] m-0">
          Kasus {currentIndex + 1} · {currentCase.category}
        </p>

        <p className="text-body-scaled text-[#141E2E] bg-[#FAF7F0] rounded-xl border border-[#E2D9C6] p-3.5 m-0">
          {currentCase.scenario}
        </p>

        <p className="font-bold text-body-scaled text-[#141E2E] m-0">
          {currentCase.question}
        </p>

        <div className="flex flex-col gap-3 pt-1">
          {currentCase.options.map((optionText, idx) => {
            const isSelected = selectedOption === idx;
            const isRightOption = idx === currentCase.correctIndex;

            let buttonStyle =
              'bg-white hover:bg-[#E9F2FA] border-[#C9BFA9] text-[#141E2E]';
            let badgeStyle = 'bg-[#F3EEE3] text-[#0F4C81] border-[#C9BFA9]';

            if (hasAnswered) {
              if (isRightOption) {
                buttonStyle =
                  'bg-[#ECFDF5] border-[#0E6B47] text-[#0A4D33] font-semibold';
                badgeStyle = 'bg-[#0E6B47] text-white border-[#0E6B47]';
              } else if (isSelected) {
                buttonStyle =
                  'bg-[#FFFBEB] border-[#B45309] text-[#78350F]';
                badgeStyle = 'bg-[#B45309] text-white border-[#B45309]';
              } else {
                buttonStyle =
                  'bg-[#FAF7F0] border-[#E2D9C6] text-[#445063] opacity-75';
                badgeStyle = 'bg-[#EDE7DA] text-[#445063] border-[#E2D9C6]';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full min-h-[56px] p-3.5 rounded-xl border-2 text-left text-body-scaled flex items-start gap-3 transition-colors ${
                  hasAnswered ? 'cursor-default' : 'cursor-pointer'
                } ${buttonStyle}`}
              >
                <span
                  aria-hidden="true"
                  className={`w-8 h-8 rounded-lg border font-bold text-[15px] flex items-center justify-center shrink-0 mt-0.5 ${badgeStyle}`}
                >
                  {OPTION_LETTERS[idx]}
                </span>
                <span className="flex-1 leading-snug">{optionText}</span>
              </button>
            );
          })}
        </div>
      </article>

      {hasAnswered && (
        <div
          role="region"
          aria-live="polite"
          className={`rounded-2xl border-2 p-4 sm:p-5 space-y-3 ${
            isCorrect
              ? 'bg-[#ECFDF5] border-[#0E6B47] text-[#0A4D33]'
              : 'bg-[#FFFBEB] border-[#B45309] text-[#78350F]'
          }`}
        >
          <div className="flex items-center gap-2.5 font-bold text-heading-scaled">
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                <span>Tepat Sekali!</span>
              </>
            ) : (
              <>
                <HelpCircle className="w-6 h-6 shrink-0" aria-hidden="true" />
                <span>Mari Kita Cermati Bersama</span>
              </>
            )}
          </div>

          <p className="text-body-scaled text-[#141E2E] m-0">
            {currentCase.explanation}
          </p>

          <p className="text-sm-scaled font-bold text-[#0F4C81] pt-2 border-t border-black/10 m-0">
            Rujukan: {currentCase.reference}
          </p>

          {isSupported && (
            <button
              type="button"
              onClick={() =>
                toggleSpeak(`kasus-${currentCase.id}`, explanationSpeech)
              }
              className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-white hover:bg-[#FAF7F0] border border-black/20 text-[#141E2E] font-bold text-sm-scaled flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {isSpeaking ? (
                <>
                  <Square className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                  <span>Hentikan Suara</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Bacakan Penjelasan</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={handleNextCase}
            className="w-full min-h-[52px] px-5 py-3 rounded-xl bg-[#0F4C81] hover:bg-[#0A3861] text-white font-bold text-body-scaled flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>
              {currentIndex + 1 < KASUS_LIST.length
                ? 'Kasus Berikutnya'
                : 'Lihat Hasil Latihan'}
            </span>
            <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
