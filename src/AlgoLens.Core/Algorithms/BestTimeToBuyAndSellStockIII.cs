using AlgoLens.Core.Models;

namespace AlgoLens.Core.Algorithms;

/// <summary>
/// Best Time to Buy and Sell Stock III (at most two transactions) via four running DP values, one
/// per stage of the two trades — each the best balance reachable having just completed that stage:
///   buy1  = max(buy1,  -price)          — first buy
///   sell1 = max(sell1, buy1 + price)    — first sell
///   buy2  = max(buy2,  sell1 - price)   — second buy, funded by the first trade's profit
///   sell2 = max(sell2, buy2 + price)    — second sell
/// updated in that order each day, each reading the value just updated above it. That lets a stage
/// "happen" on the same day as the one before it, but a same-day buy and sell nets to zero, so it
/// never changes the answer. Starting from buy1 = buy2 = -prices[0] and sell1 = sell2 = 0, sell2 at
/// the end is the best profit with at most two trades (one trade, or none, are covered too).
/// </summary>
public sealed class BestTimeToBuyAndSellStockIII : IAlgorithmVisualizer<int[]>
{
    public string Id => "best-time-to-buy-and-sell-stock-iii";

    public IReadOnlyList<AlgorithmStep> Run(int[] prices)
    {
        var steps = new List<AlgorithmStep>();
        var stepNumber = 0;

        if (prices.Length == 0)
        {
            StepRecorder.Add(steps, ref stepNumber, "No prices — no trade is possible, so the profit is 0.",
                new BestTimeToBuyAndSellStockIIIState([], [], [], [], [], -1, null, 0), [], spanLines: 2);
            return steps;
        }

        var n = prices.Length;
        // Per-day history of the four values, for display only.
        var buy1History = new int?[n];
        var sell1History = new int?[n];
        var buy2History = new int?[n];
        var sell2History = new int?[n];

        BestTimeToBuyAndSellStockIIIState Snapshot(int day, string? variable, int? answer) =>
            new(prices.ToList(), buy1History.ToList(), sell1History.ToList(), buy2History.ToList(),
                sell2History.ToList(), day, variable, answer);

        var buy1 = -prices[0];
        var sell1 = 0;
        var buy2 = -prices[0];
        var sell2 = 0;
        (buy1History[0], sell1History[0], buy2History[0], sell2History[0]) = (buy1, sell1, buy2, sell2);
        StepRecorder.Add(steps, ref stepNumber,
            $"Day 0: either buy at {prices[0]} (buy1 = buy2 = {buy1}) or do nothing (sell1 = sell2 = 0).",
            Snapshot(0, null, null),
            ["buy1,0", "sell1,0", "buy2,0", "sell2,0"],
            spanLines: 5);

        for (var day = 1; day < n; day++)
        {
            var price = prices[day];

            var keepBuy1 = buy1;
            buy1 = Math.Max(buy1, -price);
            buy1History[day] = buy1;
            StepRecorder.Add(steps, ref stepNumber,
                $"buy1 = max(keep {keepBuy1}, buy at {price}: {-price}) = {buy1}.",
                Snapshot(day, "buy1", null),
                [$"buy1,{day}", $"buy1,{day - 1}"],
                spanLines: 3);

            var keepSell1 = sell1;
            sell1 = Math.Max(sell1, buy1 + price);
            sell1History[day] = sell1;
            StepRecorder.Add(steps, ref stepNumber,
                $"sell1 = max(keep {keepSell1}, buy1 {buy1} + sell at {price}: {buy1 + price}) = {sell1}.",
                Snapshot(day, "sell1", null),
                [$"sell1,{day}", $"sell1,{day - 1}", $"buy1,{day}"],
                spanLines: 3);

            var keepBuy2 = buy2;
            buy2 = Math.Max(buy2, sell1 - price);
            buy2History[day] = buy2;
            StepRecorder.Add(steps, ref stepNumber,
                $"buy2 = max(keep {keepBuy2}, sell1 {sell1} − buy at {price}: {sell1 - price}) = {buy2}.",
                Snapshot(day, "buy2", null),
                [$"buy2,{day}", $"buy2,{day - 1}", $"sell1,{day}"],
                spanLines: 3);

            var keepSell2 = sell2;
            sell2 = Math.Max(sell2, buy2 + price);
            sell2History[day] = sell2;
            StepRecorder.Add(steps, ref stepNumber,
                $"sell2 = max(keep {keepSell2}, buy2 {buy2} + sell at {price}: {buy2 + price}) = {sell2}.",
                Snapshot(day, "sell2", null),
                [$"sell2,{day}", $"sell2,{day - 1}", $"buy2,{day}"],
                spanLines: 3);
        }

        StepRecorder.Add(steps, ref stepNumber,
            $"Done: the best profit with at most two transactions is sell2 = {sell2}.",
            Snapshot(-1, null, sell2),
            [$"sell2,{n - 1}"],
            spanLines: 2);

        return steps;
    }
}
