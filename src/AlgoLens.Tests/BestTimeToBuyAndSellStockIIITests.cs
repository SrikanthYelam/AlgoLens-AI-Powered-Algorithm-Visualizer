using AlgoLens.Core.Algorithms;
using AlgoLens.Core.Models;
using FluentAssertions;
using Xunit;

namespace AlgoLens.Tests;

public class BestTimeToBuyAndSellStockIIITests
{
    private readonly BestTimeToBuyAndSellStockIII _algorithm = new();

    private BestTimeToBuyAndSellStockIIIState Final(int[] prices) =>
        (BestTimeToBuyAndSellStockIIIState)_algorithm.Run(prices)[^1].State;

    [Fact]
    public void Run_LeetCodeExample1_ReturnsSixWithFullHistory()
    {
        var state = Final([3, 3, 5, 0, 0, 3, 1, 4]);

        state.Answer.Should().Be(6);
        state.Buy1.Should().Equal(-3, -3, -3, 0, 0, 0, 0, 0);
        state.Sell1.Should().Equal(0, 0, 2, 2, 2, 3, 3, 4);
        state.Buy2.Should().Equal(-3, -3, -3, 2, 2, 2, 2, 2);
        state.Sell2.Should().Equal(0, 0, 2, 2, 2, 5, 5, 6);
    }

    [Fact]
    public void Run_SteadyRise_OneTradeIsBest()
    {
        Final([1, 2, 3, 4, 5]).Answer.Should().Be(4);
    }

    [Fact]
    public void Run_SteadyFall_ReturnsZero()
    {
        Final([7, 6, 4, 3, 1]).Answer.Should().Be(0);
    }

    [Fact]
    public void Run_TwoTradesBeatTheBestSingleTrade()
    {
        // Best single trade is 1 -> 9 (8); two trades 1 -> 7 and 2 -> 9 give 6 + 7 = 13.
        Final([1, 2, 4, 2, 5, 7, 2, 4, 9, 0]).Answer.Should().Be(13);
    }

    [Fact]
    public void Run_ThreeRises_KeepsOnlyTheTwoLargest()
    {
        // Rises of 4, 2 and 5: Stock II would take all three (11); at most two trades take 5 + 4 = 9.
        Final([1, 5, 3, 5, 0, 5]).Answer.Should().Be(9);
    }

    [Fact]
    public void Run_SingleDay_ReturnsZero()
    {
        Final([5]).Answer.Should().Be(0);
    }

    [Fact]
    public void Run_AnswerStaysNullUntilTheFinalStep()
    {
        var steps = _algorithm.Run([3, 3, 5, 0, 0, 3, 1, 4]);

        steps.Take(steps.Count - 1)
            .Select(s => ((BestTimeToBuyAndSellStockIIIState)s.State).Answer)
            .Should().OnlyContain(a => a == null);
    }

    [Fact]
    public void Run_EmptyInput_ReturnsSingleStepWithZero()
    {
        var steps = _algorithm.Run([]);

        steps.Should().HaveCount(1);
        ((BestTimeToBuyAndSellStockIIIState)steps[0].State).Answer.Should().Be(0);
    }
}
