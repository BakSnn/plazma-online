'use client';

import { ChevronDown, FlaskConical } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { startTransition, useOptimistic } from 'react';

export function StagePicker({ stage, options }: {
  stage: string;
  options: readonly { id: string; label: string }[];
}) {
  const router = useRouter();
  const [selection, setSelection] = useOptimistic(stage);

  return (
    <label className="stage-picker">
      <span className="stage-picker-label"><FlaskConical size={15} aria-hidden="true" /> Демо-сценарий</span>
      <span className="stage-picker-control">
        <select value={selection} onChange={(event) => {
          const stageId = event.target.value;
          startTransition(() => {
            setSelection(stageId);
            router.push(`/?stage=${stageId}`, { scroll: false });
          });
        }}>
          {options.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
        </select>
        <ChevronDown size={15} aria-hidden="true" />
      </span>
    </label>
  );
}
