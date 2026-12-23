using AlgoLens.Core.Algorithms;
using AlgoLens.Core.Models;
using FluentAssertions;
using Xunit;

namespace AlgoLens.Tests;

public class BestTimeToBuyAndSellStockIITests
{
    private readonly BestTimeToBuyAndSellStockII _algorithm = new();

    private BestTimeToBuyAndSellStockIIState Final(int[] prices) =>
        (BestTimeToBuyAndSellStockIIState)_algorithm.Run(prices)[^1].State;

    [Fact]
    public void Run_LeetCodeExample1_CollectsBothRises()
    {
        var state = Final([7, 1, 5, 3, 6, 4]);

        state.Profit.Should().Be(7);
        state.Gains.Should().BeEquivalentTo(new[] { new[] { 1, 2 }, new[] { 3, 4 } }, o => o.WithStrictOrdering());
    }

    [Fact]
    public void Run_SteadyRise_EqualsOneLongTrade()
    {
        // Four separate +1 gains add up to the single buy-at-1, sell-at-5 trade.
        var state = Final([1, 2, 3, 4, 5]);

        state.Profit.Should().Be(4);
        state.Gains.Should().HaveCount(4);
    }

    [Fact]
    public void Run_SteadyFall_ReturnsZero()
    {
        var state = Final([7, 6, 4, 3, 1]);

        state.Profit.Should().Be(0);
        state.Gains.Should().BeEmpty();
    }

    [Fact]
    public void Run_FlatPrices_ReturnsZero()
    {
        Final([3, 3, 3]).Profit.Should().Be(0);
    }

    [Theory]
    [InlineData(new int[0])]
    [InlineData(new[] { 5 })]
    public void Run_FewerThanTwoDays_ReturnsSingleStepWithZero(int[] prices)
    {
        var steps = _algorithm.Run(prices);

        steps.Should().HaveCount(1);
        ((BestTimeToBuyAndSellStockIIState)steps[0].State).Profit.Should().Be(0);
    }
}
