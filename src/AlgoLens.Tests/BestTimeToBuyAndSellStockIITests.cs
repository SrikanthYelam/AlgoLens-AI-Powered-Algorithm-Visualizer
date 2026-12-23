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
    public void Run_LeetCodeExample1_ReturnsSevenWithFullTables()
    {
        var state = Final([7, 1, 5, 3, 6, 4]);

        state.Answer.Should().Be(7);
        state.Cash.Should().Equal(0, 0, 4, 4, 7, 7);
        state.Hold.Should().Equal(-7, -1, -1, 1, 1, 3);
    }

    [Fact]
    public void Run_SteadyRise_ReturnsFour()
    {
        Final([1, 2, 3, 4, 5]).Answer.Should().Be(4);
    }

    [Fact]
    public void Run_SteadyFall_ReturnsZero()
    {
        Final([7, 6, 4, 3, 1]).Answer.Should().Be(0);
    }

    [Fact]
    public void Run_SingleDay_ReturnsZero()
    {
        Final([5]).Answer.Should().Be(0);
    }

    [Fact]
    public void Run_AnswerStaysNullUntilTheFinalStep()
    {
        var steps = _algorithm.Run([7, 1, 5, 3, 6, 4]);

        steps.Take(steps.Count - 1)
            .Select(s => ((BestTimeToBuyAndSellStockIIState)s.State).Answer)
            .Should().OnlyContain(a => a == null);
    }

    [Fact]
    public void Run_EmptyInput_ReturnsSingleStepWithZero()
    {
        var steps = _algorithm.Run([]);

        steps.Should().HaveCount(1);
        ((BestTimeToBuyAndSellStockIIState)steps[0].State).Answer.Should().Be(0);
    }
}
