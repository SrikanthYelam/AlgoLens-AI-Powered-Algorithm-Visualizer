namespace AlgoLens.Core.Models;

/// <summary>
/// State snapshot for Best Time to Buy and Sell Stock III at a given step. The algorithm itself
/// keeps only four running values; `Buy1`/`Sell1`/`Buy2`/`Sell2` record each one's value at the end
/// of every day processed so far (`null` = that day not reached yet), purely so the view can draw
/// them as a table. `Day`/`Variable` name the value just updated (`-1`/`null` outside the scan).
/// `Answer` stays `null` until the final step.
/// </summary>
public sealed record BestTimeToBuyAndSellStockIIIState(
    IReadOnlyList<int> Prices,
    IReadOnlyList<int?> Buy1,
    IReadOnlyList<int?> Sell1,
    IReadOnlyList<int?> Buy2,
    IReadOnlyList<int?> Sell2,
    int Day,
    string? Variable,
    int? Answer
);
