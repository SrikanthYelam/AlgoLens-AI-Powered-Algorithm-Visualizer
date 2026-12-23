namespace AlgoLens.Core.Models;

/// <summary>
/// State snapshot for Best Time to Buy and Sell Stock II at a given step. `Day` is the day whose
/// price change (from `Day - 1`) was just examined, `-1` outside the scan. `Change` is that
/// day-over-day change (`null` outside the scan). `Gains` lists every `[buyDay, sellDay]` rise
/// taken so far, and `Profit` is their running sum.
/// </summary>
public sealed record BestTimeToBuyAndSellStockIIState(
    IReadOnlyList<int> Prices,
    int Day,
    int? Change,
    IReadOnlyList<int[]> Gains,
    int Profit
);
