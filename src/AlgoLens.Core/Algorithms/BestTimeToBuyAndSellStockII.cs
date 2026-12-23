using AlgoLens.Core.Models;

namespace AlgoLens.Core.Algorithms;

/// <summary>
/// Best Time to Buy and Sell Stock II via the greedy "collect every rise" observation: with
/// unlimited transactions (holding at most one share at a time), any profitable trade from day a
/// to day b earns exactly the sum of the day-over-day changes between them, so taking every
/// positive change prices[i] - prices[i-1] on its own reaches the same total as any longer trade,
/// and skipping every drop costs nothing. One pass, one step per day from day 1 on.
/// </summary>
public sealed class BestTimeToBuyAndSellStockII : IAlgorithmVisualizer<int[]>
{
    public string Id => "best-time-to-buy-and-sell-stock-ii";

    public IReadOnlyList<AlgorithmStep> Run(int[] prices)
    {
        var steps = new List<AlgorithmStep>();
        var stepNumber = 0;

        if (prices.Length < 2)
        {
            StepRecorder.Add(steps, ref stepNumber, "Fewer than two days — no trade is possible, so the profit is 0.",
                new BestTimeToBuyAndSellStockIIState(prices.ToList(), -1, null, [], 0), [], spanLines: 2);
            return steps;
        }

        var profit = 0;
        var gains = new List<int[]>();

        for (var day = 1; day < prices.Length; day++)
        {
            var change = prices[day] - prices[day - 1];
            string action;
            if (change > 0)
            {
                profit += change;
                gains.Add([day - 1, day]);
                action = $"Price rises {prices[day - 1]} → {prices[day]} — buy on day {day - 1}, sell on day {day}: +{change} (profit {profit}).";
            }
            else
            {
                action = $"Price goes {prices[day - 1]} → {prices[day]} (change {change}) — not a rise, so skip it.";
            }

            StepRecorder.Add(steps, ref stepNumber, action,
                new BestTimeToBuyAndSellStockIIState(prices.ToList(), day, change, gains.ToList(), profit),
                [(day - 1).ToString(), day.ToString()],
                spanLines: 13);
        }

        StepRecorder.Add(steps, ref stepNumber,
            $"Done: collecting every rise gives a maximum profit of {profit}.",
            new BestTimeToBuyAndSellStockIIState(prices.ToList(), -1, null, gains.ToList(), profit),
            [],
            spanLines: 2);

        return steps;
    }
}
