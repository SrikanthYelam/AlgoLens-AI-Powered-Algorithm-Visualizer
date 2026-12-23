using AlgoLens.Core.Models;

namespace AlgoLens.Core.Algorithms;

/// <summary>
/// Best Time to Buy and Sell Stock II via a two-state DP: at the end of each day you either hold
/// no share (`cash`) or hold exactly one (`hold`). Each state's best profit depends only on the
/// previous day's two states:
///   cash[i] = max(cash[i-1], hold[i-1] + prices[i])   — rest, or sell today
///   hold[i] = max(hold[i-1], cash[i-1] - prices[i])   — keep holding, or buy today
/// with cash[0] = 0 and hold[0] = -prices[0]. Both use day i-1's values, never day i's, so a buy
/// and a sell can't happen on the same day. The answer is cash[n-1], since ending with a share
/// unsold is never better than not having bought it.
/// </summary>
public sealed class BestTimeToBuyAndSellStockII : IAlgorithmVisualizer<int[]>
{
    public string Id => "best-time-to-buy-and-sell-stock-ii";

    public IReadOnlyList<AlgorithmStep> Run(int[] prices)
    {
        var steps = new List<AlgorithmStep>();
        var stepNumber = 0;

        if (prices.Length == 0)
        {
            StepRecorder.Add(steps, ref stepNumber, "No prices — no trade is possible, so the profit is 0.",
                new BestTimeToBuyAndSellStockIIState([], [], [], -1, null, 0), [], spanLines: 2);
            return steps;
        }

        var n = prices.Length;
        var cash = new int?[n];
        var hold = new int?[n];

        BestTimeToBuyAndSellStockIIState Snapshot(int day, string? row, int? answer) =>
            new(prices.ToList(), cash.ToList(), hold.ToList(), day, row, answer);

        cash[0] = 0;
        hold[0] = -prices[0];
        StepRecorder.Add(steps, ref stepNumber,
            $"Day 0: holding nothing is profit 0; buying at {prices[0]} leaves you at {hold[0]}.",
            Snapshot(0, null, null),
            ["cash,0", "hold,0"],
            spanLines: 2);

        for (var day = 1; day < n; day++)
        {
            var rest = cash[day - 1]!.Value;
            var sell = hold[day - 1]!.Value + prices[day];
            cash[day] = Math.Max(rest, sell);
            StepRecorder.Add(steps, ref stepNumber,
                sell > rest
                    ? $"cash[{day}] = max(rest {rest}, sell at {prices[day]}: {sell}) = {cash[day]} — selling today is better."
                    : $"cash[{day}] = max(rest {rest}, sell at {prices[day]}: {sell}) = {cash[day]} — keep the cash.",
                Snapshot(day, "cash", null),
                [$"cash,{day}", $"cash,{day - 1}", $"hold,{day - 1}"],
                spanLines: 3);

            var keep = hold[day - 1]!.Value;
            var buy = cash[day - 1]!.Value - prices[day];
            hold[day] = Math.Max(keep, buy);
            StepRecorder.Add(steps, ref stepNumber,
                buy > keep
                    ? $"hold[{day}] = max(keep {keep}, buy at {prices[day]}: {buy}) = {hold[day]} — buying today is better."
                    : $"hold[{day}] = max(keep {keep}, buy at {prices[day]}: {buy}) = {hold[day]} — keep the share already held.",
                Snapshot(day, "hold", null),
                [$"hold,{day}", $"hold,{day - 1}", $"cash,{day - 1}"],
                spanLines: 3);
        }

        var answer = cash[n - 1]!.Value;
        StepRecorder.Add(steps, ref stepNumber,
            $"Done: the best profit ends holding no share, cash[{n - 1}] = {answer}.",
            Snapshot(-1, null, answer),
            [$"cash,{n - 1}"],
            spanLines: 1);

        return steps;
    }
}
