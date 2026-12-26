import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Item } from "../config/checklists";

interface Props {
  items: Item[];
  onDone: (answers: { item: Item; answer: string }[]) => void;
  onCancel: () => void;
}

export default function Questions({ items, onDone, onCancel }: Props) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const first = useRef<HTMLInputElement>(null);
  useEffect(() => first.current?.focus(), []);

  function submit(e: FormEvent) {
    e.preventDefault();
    onDone(items.map((item) => ({ item, answer: answers[item.id] ?? "" })));
  }

  return (
    <form className="questions" onSubmit={submit} onKeyDown={(e) => e.key === "Escape" && onCancel()}>
      <p className="hint">Answer what you can and leave a box empty to skip it. The grey text is only an example: use it if it fits.</p>
      {items.map((item, i) => (
        <div key={item.id}>
          <label htmlFor={`q-${item.id}`}>{item.question}</label>
          <input
            id={`q-${item.id}`}
            ref={i === 0 ? first : undefined}
            className="input"
            autoComplete="off"
            placeholder={item.suggestion}
            value={answers[item.id] ?? ""}
            onChange={(e) => setAnswers({ ...answers, [item.id]: e.target.value })}
          />
          <button
            type="button"
            className="pill accent use"
            aria-label={`Use suggestion for ${item.label}`}
            onClick={() => setAnswers((a) => ({ ...a, [item.id]: item.suggestion }))}
          >
            Use this
          </button>
        </div>
      ))}
      <div className="row">
        <button type="submit" className="btn">Add to my prompt</button>
        <button
          type="button"
          className="btn alt"
          onClick={() => setAnswers((a) => Object.fromEntries(items.map((i) => [i.id, a[i.id]?.trim() ? a[i.id] : i.suggestion])))}
        >
          Use all suggestions
        </button>
        <button type="button" className="btn alt" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
