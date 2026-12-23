namespace AlgoLens.Core.Models;

/// <summary>
/// State snapshot for Best Time to Buy and Sell Stock II (DP) at a given step. `Cash[i]` is the
/// best profit at the end of day `i` holding no share, `Hold[i]` the best profit at the end of day
/// `i` holding one; `null` means not computed yet. `Day`/`Row` (`"cash"` or `"hold"`) name the
/// cell just computed (`-1`/`null` outside the fill). `Answer` stays `null` until the final step.
/// </summary>
public sealed record BestTimeToBuyAndSellStockIIState(
    IReadOnlyList<int> Prices,
    IReadOnlyList<int?> Cash,
    IReadOnlyList<int?> Hold,
    int Day,
    string? Row,
    int? Answer
);
