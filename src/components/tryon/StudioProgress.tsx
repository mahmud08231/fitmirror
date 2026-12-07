import { Check, LockKeyhole } from 'lucide-react';

interface StudioProgressProps {
  step: number;
  stepNames: string[];
  onStepClick: (step: number) => void;
  canVisit: (step: number) => boolean;
}

export function StudioProgress({ step, stepNames, onStepClick, canVisit }: StudioProgressProps) {
  return (
    <ol className={`grid gap-2 ${stepNames.length === 6 ? 'grid-cols-6' : 'grid-cols-5'}`} aria-label="Virtual try-on steps">
      {stepNames.map((name, index) => {
        const isCurrent = step === index;
        const isDone = step > index;
        const canClick = canVisit(index);
        return (
          <li key={name}>
            <button type="button" onClick={() => canClick && onStepClick(index)} disabled={!canClick} aria-current={isCurrent ? 'step' : undefined} className="group w-full text-left disabled:cursor-default">
              <span className={`mb-3 block h-[2px] w-full transition ${isCurrent || isDone ? 'bg-bronze' : 'bg-line'}`} />
              <span className="flex items-center gap-2">
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[9px] transition ${isCurrent ? 'bg-ink text-white' : isDone ? 'bg-bronze/15 text-bronze' : 'bg-stone text-muted'}`}>{isDone ? <Check size={13} /> : canClick ? `0${index + 1}` : <LockKeyhole size={12} />}</span>
                <span className={`hidden text-[9px] font-medium sm:inline ${isCurrent ? 'text-ink' : 'text-muted'}`}>{name}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
