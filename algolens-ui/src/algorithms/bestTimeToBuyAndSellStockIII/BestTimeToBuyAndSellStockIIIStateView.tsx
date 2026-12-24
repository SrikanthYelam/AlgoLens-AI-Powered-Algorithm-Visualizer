import { DpTable, VizSection, VizStack, markSources, type DpSource } from '../../components/viz';
import type { AlgorithmStateViewProps } from '../../types/algorithm';

/** Mirrors AlgoLens.Core.Models.BestTimeToBuyAndSellStockIIIState (camelCase JSON). */
interface BestTimeToBuyAndSellStockIIIState {
  prices: number[];
  buy1: (number | null)[];
  sell1: (number | null)[];
  buy2: (number | null)[];
  sell2: (number | null)[];
  day: number;
  variable: 'buy1' | 'sell1' | 'buy2' | 'sell2' | null;
  answer: number | null;
}

const VARIABLES = ['buy1', 'sell1', 'buy2', 'sell2'] as const;

export function BestTimeToBuyAndSellStockIIIStateView({ step }: AlgorithmStateViewProps) {
  const state = step.state as BestTimeToBuyAndSellStockIIIState;
  const { prices, day, variable } = state;
  const rows = VARIABLES.map((v) => state[v]);
  const last = prices.length - 1;

  // Each value is max(keep yesterday's ←, the stage above it today ↓ ± today's price). buy1's
  // "trade" option is just -price, so it has no cell to point from.
  const r = variable === null ? -1 : VARIABLES.indexOf(variable);
  const sources: DpSource[] = [];
  if (r >= 0 && day > 0) {
    const price = prices[day];
    const keep = rows[r][day - 1]!;
    const above = r === 0 ? null : rows[r - 1][day]!;
    const trade = r === 0 ? -price : r % 2 === 1 ? above! + price : above! - price;
    const best = Math.max(keep, trade);
    sources.push({ at: [r, day - 1], strong: keep === best });
    if (r > 0) sources.push({ at: [r - 1, day], strong: trade === best });
  }
  const mark = markSources([r, day], sources);

  return (
    <VizStack>
      <VizSection title="Running values by day (columns headed by that day's price)">
        <DpTable
          colHeaders={prices.map((p) => String(p))}
          rowHeaders={[...VARIABLES]}
          rows={rows.map((values, row) =>
            values.map((v, c) => {
              const m = mark(row, c);
              const isCurrent = c === day && (r === row || (variable === null && day === 0));
              const isAnswer = state.answer !== null && row === 3 && c === last;
              return {
                value: v === null ? '' : String(v),
                state: isCurrent ? 'current' : (m?.state ?? (isAnswer ? 'found' : 'plain')),
                badge: m?.badge,
                unused: v === null,
              };
            }),
          )}
        />
        <p className="text-caption text-ink-subtle">
          Each value is the best balance after that stage of the two trades. It either keeps yesterday's value (←) or
          builds on the stage above it today, adding the price for a sell and subtracting it for a buy (↓). The filled
          arrow won.
        </p>
      </VizSection>

      {state.answer !== null && <p className="font-medium text-ink">Max profit with at most two trades: {state.answer}</p>}
    </VizStack>
  );
}
