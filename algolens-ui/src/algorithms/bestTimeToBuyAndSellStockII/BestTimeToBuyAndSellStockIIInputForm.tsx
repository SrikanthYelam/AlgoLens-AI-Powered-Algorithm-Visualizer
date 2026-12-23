import { useState, type FormEvent } from 'react';
import type { AlgorithmInputFormProps } from '../../types/algorithm';

const DEFAULT_PRICES = '7,1,5,3,6,4';
const MAX_LENGTH = 30;

function parseIntArray(text: string): number[] {
  return text
    .split(',')
    .map((token) => token.trim())
    .filter((token) => token.length > 0)
    .map(Number);
}

export function BestTimeToBuyAndSellStockIIInputForm({ onSubmit, isLoading, initialInput }: AlgorithmInputFormProps) {
  const [text, setText] = useState(() => (initialInput as { prices?: number[] })?.prices?.join(',') ?? DEFAULT_PRICES);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const prices = parseIntArray(text);

    if (prices.length === 0) {
      setError('Enter at least one price.');
      return;
    }
    if (prices.length > MAX_LENGTH) {
      setError(`Use at most ${MAX_LENGTH} prices so the chart stays readable.`);
      return;
    }
    if (prices.some((p) => !Number.isInteger(p) || p < 0)) {
      setError('Each price must be a non-negative integer.');
      return;
    }

    setError(null);
    onSubmit({ prices });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <label htmlFor="stock-ii-prices" className="text-body-sm font-medium text-ink-muted">
        Daily prices (comma-separated)
      </label>
      <div className="flex gap-2">
        <input
          id="stock-ii-prices"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 input"
          placeholder={DEFAULT_PRICES}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="btn btn-primary"
        >
          {isLoading ? 'Running…' : 'Run'}
        </button>
      </div>
      {error && (
        <p className="notice">
          <span aria-hidden="true">✕ </span>
          {error}
        </p>
      )}
    </form>
  );
}
