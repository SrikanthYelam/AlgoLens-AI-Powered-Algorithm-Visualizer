import { DpTable, VizSection, VizStack, markSources, type DpSource } from '../../components/viz';
import type { AlgorithmStateViewProps } from '../../types/algorithm';

/** Mirrors AlgoLens.Core.Models.BestTimeToBuyAndSellStockIIState (camelCase JSON). */
interface BestTimeToBuyAndSellStockIIState {
  prices: number[];
  cash: (number | null)[];
  hold: (number | null)[];
  day: number;
  row: 'cash' | 'hold' | null;
  answer: number | null;
}

const CASH = 0;
const HOLD = 1;

export function BestTimeToBuyAndSellStockIIStateView({ step }: AlgorithmStateViewProps) {
  const state = step.state as BestTimeToBuyAndSellStockIIState;
  const { prices, cash, hold, day, row } = state;

  // cash[i] ← cash[i-1] (rest) or hold[i-1] + price (sell); hold[i] ← hold[i-1] (keep) or cash[i-1] - price (buy).
  const target: [number, number] = [row === 'hold' ? HOLD : CASH, day];
  const sources: DpSource[] = [];
  if (row !== null && day > 0) {
    const restOrKeep = row === 'cash' ? cash[day - 1]! : hold[day - 1]!;
    const trade = row === 'cash' ? hold[day - 1]! + prices[day] : cash[day - 1]! - prices[day];
    const best = Math.max(restOrKeep, trade);
    const same = target[0];
    const other = same === CASH ? HOLD : CASH;
    sources.push({ at: [same, day - 1], strong: restOrKeep === best }, { at: [other, day - 1], strong: trade === best });
  }
  const mark = markSources(target, sources);
  const isCurrent = (r: number, c: number) =>
    c === day && (row === null ? day === 0 : r === (row === 'hold' ? HOLD : CASH));

  return (
    <VizStack>
      <VizSection title="DP Table (columns = days, headed by that day's price)">
        <DpTable
          colHeaders={prices.map((p) => String(p))}
          rowHeaders={['cash', 'hold']}
          rows={[cash, hold].map((values, r) =>
            values.map((v, c) => {
              const m = mark(r, c);
              return {
                value: v === null ? '' : String(v),
                state: isCurrent(r, c) ? 'current' : (m?.state ?? (state.answer !== null && r === CASH && c === prices.length - 1 ? 'found' : 'plain')),
                badge: m?.badge,
                unused: v === null,
              };
            }),
          )}
        />
        <p className="text-caption text-ink-subtle">
          cash = best profit holding no share at the end of the day · hold = best profit holding one. The filled arrow
          is the option that won.
        </p>
      </VizSection>

      {state.answer !== null && <p className="font-medium text-ink">Max profit: {state.answer}</p>}
    </VizStack>
  );
}
