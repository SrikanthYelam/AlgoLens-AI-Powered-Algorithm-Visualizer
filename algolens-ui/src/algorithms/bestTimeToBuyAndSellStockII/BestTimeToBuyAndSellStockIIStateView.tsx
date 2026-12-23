import { Cell, CellRow, Empty, Legend, VizSection, VizStack, type VizState } from '../../components/viz';
import type { AlgorithmStateViewProps } from '../../types/algorithm';

/** Mirrors AlgoLens.Core.Models.BestTimeToBuyAndSellStockIIState (camelCase JSON). */
interface BestTimeToBuyAndSellStockIIState {
  prices: number[];
  day: number;
  change: number | null;
  gains: [number, number][];
  profit: number;
}

export function BestTimeToBuyAndSellStockIIStateView({ step }: AlgorithmStateViewProps) {
  const state = step.state as BestTimeToBuyAndSellStockIIState;
  const tradedDays = new Set(state.gains.flat());

  return (
    <VizStack>
      <VizSection
        title={
          <>
            Prices by day (<Legend state="found">part of a rise taken</Legend>{' '}
            <Legend state="current">pair being compared</Legend>)
          </>
        }
      >
        <CellRow>
          {state.prices.map((price, i) => {
            const isPair = state.day >= 0 && (i === state.day || i === state.day - 1);
            const cellState: VizState = isPair ? 'current' : tradedDays.has(i) ? 'found' : 'plain';

            return (
              <Cell
                key={i}
                value={price}
                state={cellState}
                index={i}
                pointer={isPair ? (i === state.day ? 'sell?' : 'buy?') : null}
              />
            );
          })}
        </CellRow>
      </VizSection>

      {state.change !== null && (
        <p className="text-ink">
          Change from day {state.day - 1} to day {state.day}: {state.change > 0 ? `+${state.change}` : state.change}
        </p>
      )}

      <VizSection title="Rises taken (buy day → sell day: gain)">
        <CellRow>
          {state.gains.length === 0 ? (
            <Empty>—</Empty>
          ) : (
            state.gains.map(([buy, sell]) => (
              <Cell
                key={buy}
                wide
                state="found"
                value={`${buy}→${sell}: +${state.prices[sell] - state.prices[buy]}`}
              />
            ))
          )}
        </CellRow>
      </VizSection>

      <p className="font-medium text-ink">Profit so far: {state.profit}</p>
    </VizStack>
  );
}
