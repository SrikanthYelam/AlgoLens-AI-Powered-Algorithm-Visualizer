using AlgoLens.Api.Contracts;
using AlgoLens.Api.Services;
using AlgoLens.Core;
using AlgoLens.Core.Algorithms;
using AlgoLens.Core.Models;

namespace AlgoLens.Api.Endpoints;

public static class AlgorithmEndpoints
{
    /// <summary>
    /// Rate-limit policy for the "Try Your Own Solution" judge — the API's most expensive and
    /// least-trusted endpoint (it compiles and runs arbitrary submitted C#, see
    /// <see cref="Services.RoslynUserSolutionJudge"/>'s doc comment), so it gets the tightest cap.
    /// Registered against <see cref="Microsoft.AspNetCore.RateLimiting.RateLimiterOptions"/> in
    /// Program.cs; the name is shared here so both sides can't drift apart.
    /// </summary>
    public const string JudgeRateLimitPolicy = "judge";

    /// <summary>
    /// Rate-limit policy for on-demand explanation regeneration — a direct OpenAI call, looser
    /// than <see cref="JudgeRateLimitPolicy"/> but still bounded since it's an external, billed
    /// dependency.
    /// </summary>
    public const string ExplainRateLimitPolicy = "explain";

    /// <summary>
    /// Rate-limit policy for the free-form "ask a question about this step" endpoint — also a
    /// direct, billed OpenAI call like <see cref="ExplainRateLimitPolicy"/>, but kept as its own
    /// named policy (rather than reused) since it's a distinct, user-initiated endpoint with its
    /// own limit.
    /// </summary>
    public const string AskRateLimitPolicy = "ask";

    public static void MapAlgorithmEndpoints(this IEndpointRouteBuilder app)
    {
        MapAlgorithm<BinaryTreeLevelOrderTraversal, TraversalRequest, TreeNode?>(
            app,
            "/api/algorithms/binary-tree-level-order-traversal",
            request => TreeNode.FromLevelOrderArray(request.Values),
            judge: new JudgeConfig<TreeNode?>(
                root => new Dictionary<string, object?> { ["root"] = root },
                "Solve((TreeNode?)Args[\"root\"])",
                steps => ((TreeTraversalState)steps[^1].State).CompletedLevels));

        MapAlgorithm<SlidingWindowMaximum, SlidingWindowRequest, SlidingWindowInput>(
            app,
            "/api/algorithms/sliding-window-maximum",
            request => new SlidingWindowInput(request.Nums, request.WindowSize),
            judge: new JudgeConfig<SlidingWindowInput>(
                input => new Dictionary<string, object?> { ["nums"] = input.Nums.ToArray(), ["k"] = input.WindowSize },
                "Solve((int[])Args[\"nums\"], (int)Args[\"k\"])",
                steps => ((SlidingWindowState)steps[^1].State).Result));

        MapAlgorithm<LongestSubarrayAbsDiffLimit, LongestSubarrayAbsDiffLimitRequest, LongestSubarrayAbsDiffLimitInput>(
            app,
            "/api/algorithms/longest-continuous-subarray-abs-diff-limit",
            request => new LongestSubarrayAbsDiffLimitInput(request.Nums, request.Limit),
            judge: new JudgeConfig<LongestSubarrayAbsDiffLimitInput>(
                input => new Dictionary<string, object?> { ["nums"] = input.Nums.ToArray(), ["limit"] = input.Limit },
                "Solve((int[])Args[\"nums\"], (int)Args[\"limit\"])",
                steps => ((LongestSubarrayAbsDiffLimitState)steps[^1].State).BestLength));

        MapAlgorithm<LargestRectangleInHistogram, HistogramRequest, IReadOnlyList<int>>(
            app,
            "/api/algorithms/largest-rectangle-in-histogram",
            request => request.Heights,
            judge: new JudgeConfig<IReadOnlyList<int>>(
                heights => new Dictionary<string, object?> { ["heights"] = heights.ToArray() },
                "Solve((int[])Args[\"heights\"])",
                steps => ((HistogramState)steps[^1].State).MaxArea));

        MapAlgorithm<NumberOfIslands, IslandsRequest, int[][]>(
            app,
            "/api/algorithms/number-of-islands",
            request => request.Grid,
            judge: new JudgeConfig<int[][]>(
                grid => new Dictionary<string, object?> { ["grid"] = grid },
                "Solve((int[][])Args[\"grid\"])",
                steps => ((IslandsState)steps[^1].State).IslandCount));

        MapAlgorithm<CourseScheduleKahn, CourseScheduleRequest, CourseScheduleInput>(
            app,
            "/api/algorithms/course-schedule-kahn",
            request => new CourseScheduleInput(request.NumCourses, request.Prerequisites),
            judge: new JudgeConfig<CourseScheduleInput>(
                input => new Dictionary<string, object?> { ["numCourses"] = input.NumCourses, ["prerequisites"] = input.Prerequisites },
                "Solve((int)Args[\"numCourses\"], (int[][])Args[\"prerequisites\"])",
                steps => ((CourseScheduleKahnState)steps[^1].State).CanFinish));

        MapAlgorithm<CourseScheduleDfs, CourseScheduleRequest, CourseScheduleInput>(
            app,
            "/api/algorithms/course-schedule-dfs",
            request => new CourseScheduleInput(request.NumCourses, request.Prerequisites),
            judge: new JudgeConfig<CourseScheduleInput>(
                input => new Dictionary<string, object?> { ["numCourses"] = input.NumCourses, ["prerequisites"] = input.Prerequisites },
                "Solve((int)Args[\"numCourses\"], (int[][])Args[\"prerequisites\"])",
                steps => ((CourseScheduleDfsState)steps[^1].State).CanFinish));

        MapAlgorithm<ReconstructItinerary, ReconstructItineraryRequest, IReadOnlyList<IReadOnlyList<string>>>(
            app,
            "/api/algorithms/reconstruct-itinerary",
            request => request.Tickets,
            judge: new JudgeConfig<IReadOnlyList<IReadOnlyList<string>>>(
                tickets => new Dictionary<string, object?>
                {
                    // Same IList<IList<string>> invariance gotcha Accounts Merge's judge hits —
                    // rebuild as a List<IList<string>> whose element type genuinely is the interface.
                    ["tickets"] = tickets.Select(t => (IList<string>)t.ToList()).ToList(),
                },
                "Solve((IList<IList<string>>)Args[\"tickets\"])",
                steps => ((ReconstructItineraryState)steps[^1].State).Itinerary));

        MapAlgorithm<CheapestFlights, CheapestFlightsRequest, CheapestFlightsInput>(
            app,
            "/api/algorithms/cheapest-flights-within-k-stops",
            request => new CheapestFlightsInput(request.N, request.Flights, request.Src, request.Dst, request.K),
            judge: new JudgeConfig<CheapestFlightsInput>(
                input => new Dictionary<string, object?>
                {
                    ["n"] = input.N,
                    ["flights"] = input.Flights,
                    ["src"] = input.Src,
                    ["dst"] = input.Dst,
                    ["k"] = input.K,
                },
                "Solve((int)Args[\"n\"], (int[][])Args[\"flights\"], (int)Args[\"src\"], (int)Args[\"dst\"], (int)Args[\"k\"])",
                steps => ((CheapestFlightsState)steps[^1].State).Answer));

        MapAlgorithm<NumberOfWays, NumberOfWaysRequest, NumberOfWaysInput>(
            app,
            "/api/algorithms/number-of-ways-to-arrive-at-destination",
            request => new NumberOfWaysInput(request.N, request.Roads),
            judge: new JudgeConfig<NumberOfWaysInput>(
                input => new Dictionary<string, object?> { ["n"] = input.N, ["roads"] = input.Roads },
                "Solve((int)Args[\"n\"], (int[][])Args[\"roads\"])",
                steps => ((NumberOfWaysState)steps[^1].State).Answer));

        MapAlgorithm<Permutations, PermutationsRequest, IReadOnlyList<int>>(
            app,
            "/api/algorithms/permutations",
            request => request.Nums,
            judge: new JudgeConfig<IReadOnlyList<int>>(
                nums => new Dictionary<string, object?> { ["nums"] = nums.ToArray() },
                "Solve((int[])Args[\"nums\"])",
                steps => ((BacktrackingState)steps[^1].State).Solutions));

        MapAlgorithm<Combinations, CombinationsRequest, CombinationsInput>(
            app,
            "/api/algorithms/combinations",
            request => new CombinationsInput(request.N, request.K),
            judge: new JudgeConfig<CombinationsInput>(
                input => new Dictionary<string, object?> { ["n"] = input.N, ["k"] = input.K },
                "Solve((int)Args[\"n\"], (int)Args[\"k\"])",
                steps => ((BacktrackingState)steps[^1].State).Solutions));

        MapAlgorithm<Subsets, SubsetsRequest, IReadOnlyList<int>>(
            app,
            "/api/algorithms/subsets",
            request => request.Nums,
            judge: new JudgeConfig<IReadOnlyList<int>>(
                nums => new Dictionary<string, object?> { ["nums"] = nums.ToArray() },
                "Solve((int[])Args[\"nums\"])",
                steps => ((BacktrackingState)steps[^1].State).Solutions));

        MapAlgorithm<NQueens, NQueensRequest, int>(
            app,
            "/api/algorithms/n-queens",
            request => request.BoardSize,
            judge: new JudgeConfig<int>(
                n => new Dictionary<string, object?> { ["n"] = n },
                "Solve((int)Args[\"n\"])",
                steps => ((NQueensState)steps[^1].State).Solutions.Count));

        MapAlgorithm<LetterCombinationsOfPhoneNumber, LetterCombinationsRequest, string>(
            app,
            "/api/algorithms/letter-combinations-of-a-phone-number",
            request => request.Digits,
            judge: new JudgeConfig<string>(
                digits => new Dictionary<string, object?> { ["digits"] = digits },
                "Solve((string)Args[\"digits\"])",
                steps => ((StringBacktrackingState)steps[^1].State).Solutions));

        MapAlgorithm<TaskSchedulerAlgorithm, TaskSchedulerRequest, TaskSchedulerInput>(
            app,
            "/api/algorithms/task-scheduler",
            request => new TaskSchedulerInput(request.Tasks.ToCharArray(), request.N),
            judge: new JudgeConfig<TaskSchedulerInput>(
                input => new Dictionary<string, object?> { ["tasks"] = input.Tasks.ToArray(), ["n"] = input.Cooldown },
                "Solve((char[])Args[\"tasks\"], (int)Args[\"n\"])",
                steps => ((TaskSchedulerState)steps[^1].State).CurrentTick));

        MapAlgorithm<GenerateParentheses, GenerateParenthesesRequest, int>(
            app,
            "/api/algorithms/generate-parentheses",
            request => request.N,
            judge: new JudgeConfig<int>(
                n => new Dictionary<string, object?> { ["n"] = n },
                "Solve((int)Args[\"n\"])",
                steps => ((StringBacktrackingState)steps[^1].State).Solutions));

        MapAlgorithm<RemoveInvalidParenthesesBfs, RemoveInvalidParenthesesRequest, string>(
            app,
            "/api/algorithms/remove-invalid-parentheses-bfs",
            request => request.S,
            judge: new JudgeConfig<string>(
                s => new Dictionary<string, object?> { ["s"] = s },
                "Solve((string)Args[\"s\"])",
                steps => ((RemoveInvalidParenthesesBfsState)steps[^1].State).Results));

        MapAlgorithm<RemoveInvalidParenthesesDfs, RemoveInvalidParenthesesRequest, string>(
            app,
            "/api/algorithms/remove-invalid-parentheses-dfs",
            request => request.S,
            judge: new JudgeConfig<string>(
                s => new Dictionary<string, object?> { ["s"] = s },
                "Solve((string)Args[\"s\"])",
                steps => ((RemoveInvalidParenthesesDfsState)steps[^1].State).Results));

        MapAlgorithm<LongestCommonSubsequence, LongestCommonSubsequenceRequest, LongestCommonSubsequenceInput>(
            app,
            "/api/algorithms/longest-common-subsequence",
            request => new LongestCommonSubsequenceInput(request.Text1, request.Text2),
            judge: new JudgeConfig<LongestCommonSubsequenceInput>(
                input => new Dictionary<string, object?> { ["text1"] = input.Text1, ["text2"] = input.Text2 },
                "Solve((string)Args[\"text1\"], (string)Args[\"text2\"])",
                steps =>
                {
                    var table = ((LongestCommonSubsequenceState)steps[^1].State).Table;
                    return table.Count == 0 ? 0 : table[^1][^1];
                }));

        MapAlgorithm<LongestCommonSubsequenceSpaceOptimized, LongestCommonSubsequenceRequest, LongestCommonSubsequenceInput>(
            app,
            "/api/algorithms/longest-common-subsequence-space-optimized",
            request => new LongestCommonSubsequenceInput(request.Text1, request.Text2),
            judge: new JudgeConfig<LongestCommonSubsequenceInput>(
                input => new Dictionary<string, object?> { ["text1"] = input.Text1, ["text2"] = input.Text2 },
                "Solve((string)Args[\"text1\"], (string)Args[\"text2\"])",
                steps =>
                {
                    var dp = ((LongestCommonSubsequenceSpaceOptimizedState)steps[^1].State).Dp;
                    return dp.Count == 0 ? 0 : dp[^1];
                }));

        MapAlgorithm<LongestPalindromicSubsequence, LongestPalindromicSubsequenceRequest, string>(
            app,
            "/api/algorithms/longest-palindromic-subsequence",
            request => request.S,
            judge: new JudgeConfig<string>(
                s => new Dictionary<string, object?> { ["s"] = s },
                "Solve((string)Args[\"s\"])",
                steps =>
                {
                    var table = ((LongestPalindromicSubsequenceState)steps[^1].State).Table;
                    return table.Count == 0 ? 0 : table[0][^1];
                }));

        MapAlgorithm<LongestPalindromicSubsequenceSpaceOptimized, LongestPalindromicSubsequenceRequest, string>(
            app,
            "/api/algorithms/longest-palindromic-subsequence-space-optimized",
            request => request.S,
            judge: new JudgeConfig<string>(
                s => new Dictionary<string, object?> { ["s"] = s },
                "Solve((string)Args[\"s\"])",
                steps =>
                {
                    var dp = ((LongestPalindromicSubsequenceSpaceOptimizedState)steps[^1].State).Dp;
                    return dp.Count == 0 ? 0 : dp[^1];
                }));

        MapAlgorithm<LongestIncreasingSubsequence, LongestIncreasingSubsequenceRequest, IReadOnlyList<int>>(
            app,
            "/api/algorithms/longest-increasing-subsequence",
            request => request.Nums,
            judge: new JudgeConfig<IReadOnlyList<int>>(
                nums => new Dictionary<string, object?> { ["nums"] = nums.ToArray() },
                "Solve((int[])Args[\"nums\"])",
                steps =>
                {
                    var table = ((LongestIncreasingSubsequenceState)steps[^1].State).Table;
                    return table.Count == 0 ? 0 : table[0][0];
                }));

        MapAlgorithm<LongestIncreasingSubsequenceBinarySearch, LongestIncreasingSubsequenceRequest, IReadOnlyList<int>>(
            app,
            "/api/algorithms/longest-increasing-subsequence-binary-search",
            request => request.Nums,
            judge: new JudgeConfig<IReadOnlyList<int>>(
                nums => new Dictionary<string, object?> { ["nums"] = nums.ToArray() },
                "Solve((int[])Args[\"nums\"])",
                steps => ((LongestIncreasingSubsequenceBinarySearchState)steps[^1].State).Tails.Count));

        MapAlgorithm<EditDistance, EditDistanceRequest, EditDistanceInput>(
            app,
            "/api/algorithms/edit-distance",
            request => new EditDistanceInput(request.Word1, request.Word2),
            judge: new JudgeConfig<EditDistanceInput>(
                input => new Dictionary<string, object?> { ["word1"] = input.Word1, ["word2"] = input.Word2 },
                "Solve((string)Args[\"word1\"], (string)Args[\"word2\"])",
                steps => ((EditDistanceState)steps[^1].State).Table[^1][^1]));

        MapAlgorithm<LongestPalindromicSubstring, LongestPalindromicSubstringRequest, string>(
            app,
            "/api/algorithms/longest-palindromic-substring",
            request => request.S,
            judge: new JudgeConfig<string>(
                s => new Dictionary<string, object?> { ["s"] = s },
                "Solve((string)Args[\"s\"])",
                steps => ((LongestPalindromicSubstringState)steps[^1].State).LongestSoFar));

        MapAlgorithm<UniqueBinarySearchTrees, UniqueBinarySearchTreesRequest, int>(
            app,
            "/api/algorithms/unique-binary-search-trees",
            request => request.N,
            judge: new JudgeConfig<int>(
                n => new Dictionary<string, object?> { ["n"] = n },
                "Solve((int)Args[\"n\"])",
                steps => ((UniqueBstCountState)steps[^1].State).Table[^1]));

        MapAlgorithm<DecodeWays, DecodeWaysRequest, string>(
            app,
            "/api/algorithms/decode-ways",
            request => request.S,
            judge: new JudgeConfig<string>(
                s => new Dictionary<string, object?> { ["s"] = s },
                "Solve((string)Args[\"s\"])",
                steps => ((DecodeWaysState)steps[^1].State).Table[^1]));

        MapAlgorithm<MeetingRoomsII, MeetingRoomsRequest, int[][]>(
            app,
            "/api/algorithms/meeting-rooms-ii",
            request => request.Intervals,
            judge: new JudgeConfig<int[][]>(
                intervals => new Dictionary<string, object?> { ["intervals"] = intervals },
                "Solve((int[][])Args[\"intervals\"])",
                steps => ((MeetingRoomsState)steps[^1].State).MaxRooms));

        MapAlgorithm<BestTimeToBuyAndSellStockII, BestTimeToBuyAndSellStockIIRequest, int[]>(
            app,
            "/api/algorithms/best-time-to-buy-and-sell-stock-ii",
            request => request.Prices.ToArray(),
            judge: new JudgeConfig<int[]>(
                prices => new Dictionary<string, object?> { ["prices"] = prices },
                "Solve((int[])Args[\"prices\"])",
                steps => ((BestTimeToBuyAndSellStockIIState)steps[^1].State).Answer));

        MapAlgorithm<BestTimeToBuyAndSellStockIII, BestTimeToBuyAndSellStockIIRequest, int[]>(
            app,
            "/api/algorithms/best-time-to-buy-and-sell-stock-iii",
            request => request.Prices.ToArray(),
            judge: new JudgeConfig<int[]>(
                prices => new Dictionary<string, object?> { ["prices"] = prices },
                "Solve((int[])Args[\"prices\"])",
                steps => ((BestTimeToBuyAndSellStockIIIState)steps[^1].State).Answer));

        MapAlgorithm<ValidateBst, TraversalRequest, TreeNode?>(
            app,
            "/api/algorithms/validate-binary-search-tree",
            request => TreeNode.FromLevelOrderArray(request.Values),
            judge: new JudgeConfig<TreeNode?>(
                root => new Dictionary<string, object?> { ["root"] = root },
                "Solve((TreeNode?)Args[\"root\"])",
                steps => ((ValidateBstState)steps[^1].State).IsValidSoFar));

        MapAlgorithm<KthSmallestInBst, KthSmallestRequest, KthSmallestInput>(
            app,
            "/api/algorithms/kth-smallest-in-bst",
            request => new KthSmallestInput(TreeNode.FromLevelOrderArray(request.Values), request.K),
            judge: new JudgeConfig<KthSmallestInput>(
                input => new Dictionary<string, object?> { ["root"] = input.Root, ["k"] = input.K },
                "Solve((TreeNode?)Args[\"root\"], (int)Args[\"k\"])",
                steps => ((KthSmallestState)steps[^1].State).Answer));

        MapAlgorithm<LowestCommonAncestor, LowestCommonAncestorRequest, LowestCommonAncestorInput>(
            app,
            "/api/algorithms/lowest-common-ancestor",
            request => new LowestCommonAncestorInput(TreeNode.FromLevelOrderArray(request.Values), request.P, request.Q),
            judge: new JudgeConfig<LowestCommonAncestorInput>(
                input => new Dictionary<string, object?>
                {
                    ["root"] = input.Root,
                    ["p"] = FindNode(input.Root, input.P),
                    ["q"] = FindNode(input.Root, input.Q),
                },
                "Solve((TreeNode?)Args[\"root\"], (TreeNode?)Args[\"p\"], (TreeNode?)Args[\"q\"])",
                steps => ((LowestCommonAncestorState)steps[^1].State).AncestorNode));

        MapAlgorithm<ConstructBinaryTree, ConstructBinaryTreeRequest, ConstructBinaryTreeInput>(
            app,
            "/api/algorithms/construct-binary-tree",
            request => new ConstructBinaryTreeInput(request.Preorder, request.Inorder),
            judge: new JudgeConfig<ConstructBinaryTreeInput>(
                input => new Dictionary<string, object?>
                {
                    ["preorder"] = input.Preorder.ToArray(),
                    ["inorder"] = input.Inorder.ToArray(),
                },
                "Solve((int[])Args[\"preorder\"], (int[])Args[\"inorder\"])",
                steps => ((ConstructBinaryTreeState)steps[^1].State).Root));

        MapAlgorithm<RecoverBst, TraversalRequest, TreeNode?>(
            app,
            "/api/algorithms/recover-binary-search-tree",
            request => TreeNode.FromLevelOrderArray(request.Values),
            judge: new JudgeConfig<TreeNode?>(
                root => new Dictionary<string, object?> { ["root"] = root },
                "Solve((TreeNode?)Args[\"root\"]);\nArgs[\"root\"]",
                steps => ((RecoverBstState)steps[^1].State).Root));

        MapAlgorithm<FindDuplicateSubtrees, TraversalRequest, TreeNode?>(
            app,
            "/api/algorithms/find-duplicate-subtrees",
            request => TreeNode.FromLevelOrderArray(request.Values),
            judge: new JudgeConfig<TreeNode?>(
                root => new Dictionary<string, object?> { ["root"] = root },
                "Solve((TreeNode?)Args[\"root\"])",
                steps => ((FindDuplicateSubtreesState)steps[^1].State).DuplicateRoots));

        MapAlgorithm<DeleteNodeInBst, DeleteNodeInBstRequest, DeleteNodeInBstInput>(
            app,
            "/api/algorithms/delete-node-in-a-bst",
            request => new DeleteNodeInBstInput(TreeNode.FromLevelOrderArray(request.Values), request.Key),
            judge: new JudgeConfig<DeleteNodeInBstInput>(
                input => new Dictionary<string, object?> { ["root"] = input.Root, ["key"] = input.Key },
                "Solve((TreeNode?)Args[\"root\"], (int)Args[\"key\"])",
                steps => ((DeleteNodeInBstState)steps[^1].State).Root));

        MapAlgorithm<FlattenBinaryTreeRecursive, TraversalRequest, TreeNode?>(
            app,
            "/api/algorithms/flatten-binary-tree-recursive",
            request => TreeNode.FromLevelOrderArray(request.Values),
            judge: new JudgeConfig<TreeNode?>(
                root => new Dictionary<string, object?> { ["root"] = root },
                "Solve((TreeNode?)Args[\"root\"]);\nArgs[\"root\"]",
                steps => ((FlattenBinaryTreeRecursiveState)steps[^1].State).Root));

        MapAlgorithm<FlattenBinaryTreeIterative, TraversalRequest, TreeNode?>(
            app,
            "/api/algorithms/flatten-binary-tree-iterative",
            request => TreeNode.FromLevelOrderArray(request.Values),
            judge: new JudgeConfig<TreeNode?>(
                root => new Dictionary<string, object?> { ["root"] = root },
                "Solve((TreeNode?)Args[\"root\"]);\nArgs[\"root\"]",
                steps => ((FlattenBinaryTreeIterativeState)steps[^1].State).Root));

        MapAlgorithm<NumberOfProvinces, NumberOfProvincesRequest, int[][]>(
            app,
            "/api/algorithms/number-of-provinces",
            request => request.IsConnected,
            judge: new JudgeConfig<int[][]>(
                isConnected => new Dictionary<string, object?> { ["isConnected"] = isConnected },
                "Solve((int[][])Args[\"isConnected\"])",
                steps => ((NumberOfProvincesState)steps[^1].State).Components));

        MapAlgorithm<RedundantConnection, RedundantConnectionRequest, int[][]>(
            app,
            "/api/algorithms/redundant-connection",
            request => request.Edges,
            judge: new JudgeConfig<int[][]>(
                edges => new Dictionary<string, object?> { ["edges"] = edges },
                "Solve((int[][])Args[\"edges\"])",
                steps => ((RedundantConnectionState)steps[^1].State).Answer));

        MapAlgorithm<AccountsMerge, AccountsMergeRequest, IReadOnlyList<IReadOnlyList<string>>>(
            app,
            "/api/algorithms/accounts-merge",
            request => request.Accounts,
            judge: new JudgeConfig<IReadOnlyList<IReadOnlyList<string>>>(
                accounts => new Dictionary<string, object?>
                {
                    // IList<IList<string>> is invariant, so a plain List<List<string>> (what
                    // System.Text.Json deserializes IReadOnlyList<IReadOnlyList<string>> into)
                    // won't implicitly satisfy the cast the judge script needs — rebuild it as a
                    // List<IList<string>> whose element type genuinely is the interface.
                    ["accounts"] = accounts.Select(a => (IList<string>)a.ToList()).ToList(),
                },
                "Solve((IList<IList<string>>)Args[\"accounts\"])",
                steps => ((AccountsMergeState)steps[^1].State).Groups));

        MapAlgorithm<NumberOfIslandsII, NumberOfIslandsIIRequest, NumberOfIslandsIIInput>(
            app,
            "/api/algorithms/number-of-islands-ii",
            request => new NumberOfIslandsIIInput(request.Rows, request.Cols, request.Positions),
            judge: new JudgeConfig<NumberOfIslandsIIInput>(
                input => new Dictionary<string, object?>
                {
                    ["m"] = input.Rows,
                    ["n"] = input.Cols,
                    ["positions"] = input.Positions,
                },
                "Solve((int)Args[\"m\"], (int)Args[\"n\"], (int[][])Args[\"positions\"])",
                steps => ((NumberOfIslandsIIState)steps[^1].State).Counts));

        MapAlgorithm<MaxAreaOfIslandUnionFind, IslandsRequest, int[][]>(
            app,
            "/api/algorithms/max-area-of-island-union-find",
            request => request.Grid,
            judge: new JudgeConfig<int[][]>(
                grid => new Dictionary<string, object?> { ["grid"] = grid },
                "Solve((int[][])Args[\"grid\"])",
                steps => ((MaxAreaOfIslandUnionFindState)steps[^1].State).MaxArea));

        MapAlgorithm<StringCompression, StringCompressionRequest, char[]>(
            app,
            "/api/algorithms/string-compression",
            request => request.Chars.ToCharArray(),
            judge: new JudgeConfig<char[]>(
                chars => new Dictionary<string, object?> { ["chars"] = chars },
                // The real problem returns the new length and compresses `chars` in place, so — as
                // with Recover BST — call Solve for its effect, then judge the compressed prefix
                // it left in the array (which also proves the length was right).
                "var __k = Solve((char[])Args[\"chars\"]);\nnew string((char[])Args[\"chars\"], 0, __k)",
                steps => ((StringCompressionState)steps[^1].State).Compressed));

        MapAlgorithm<MoveZeroes, MoveZeroesRequest, int[]>(
            app,
            "/api/algorithms/move-zeroes",
            request => request.Nums.ToArray(),
            judge: new JudgeConfig<int[]>(
                nums => new Dictionary<string, object?> { ["nums"] = nums },
                // Real signature returns void and rearranges `nums` in place, so call Solve for
                // its effect, then judge the (now-mutated) array itself — same trick as Recover BST.
                "Solve((int[])Args[\"nums\"]);\nArgs[\"nums\"]",
                steps => ((MoveZeroesState)steps[^1].State).Nums));

        MapAlgorithm<ContainerWithMostWater, HistogramRequest, IReadOnlyList<int>>(
            app,
            "/api/algorithms/container-with-most-water",
            request => request.Heights,
            judge: new JudgeConfig<IReadOnlyList<int>>(
                heights => new Dictionary<string, object?> { ["height"] = heights.ToArray() },
                "Solve((int[])Args[\"height\"])",
                steps => ((ContainerWithMostWaterState)steps[^1].State).MaxArea));

        MapAlgorithm<TrappingRainWater, HistogramRequest, IReadOnlyList<int>>(
            app,
            "/api/algorithms/trapping-rain-water",
            request => request.Heights,
            judge: new JudgeConfig<IReadOnlyList<int>>(
                heights => new Dictionary<string, object?> { ["height"] = heights.ToArray() },
                "Solve((int[])Args[\"height\"])",
                steps => ((TrappingRainWaterState)steps[^1].State).Total));

        MapAlgorithm<DecodeString, DecodeStringRequest, string>(
            app,
            "/api/algorithms/decode-string",
            request => request.S,
            judge: new JudgeConfig<string>(
                s => new Dictionary<string, object?> { ["s"] = s },
                "Solve((string)Args[\"s\"])",
                steps => ((DecodeStringState)steps[^1].State).Result));

        MapAlgorithm<RemoveDuplicateLetters, RemoveDuplicateLettersRequest, string>(
            app,
            "/api/algorithms/remove-duplicate-letters",
            request => request.S,
            judge: new JudgeConfig<string>(
                s => new Dictionary<string, object?> { ["s"] = s },
                "Solve((string)Args[\"s\"])",
                steps => ((RemoveDuplicateLettersState)steps[^1].State).Result));

        MapAlgorithm<EncodeAndDecodeStrings, EncodeAndDecodeStringsRequest, IReadOnlyList<string>>(
            app,
            "/api/algorithms/encode-and-decode-strings",
            request => request.Strs,
            judge: new JudgeConfig<IReadOnlyList<string>>(
                strs => new Dictionary<string, object?> { ["strs"] = strs.ToList() },
                // A design problem (LeetCode's `Codec` class), so the user supplies both halves and
                // the judge checks the round trip: decoding what they encoded must give back the
                // original list.
                "Decode(Encode((IList<string>)Args[\"strs\"]))",
                steps => ((EncodeAndDecodeStringsState)steps[^1].State).Decoded));

        MapAlgorithm<SortedListToBst, SortedListToBstRequest, IReadOnlyList<int>>(
            app,
            "/api/algorithms/sorted-list-to-bst",
            request => request.Values,
            judge: new JudgeConfig<IReadOnlyList<int>>(
                values => new Dictionary<string, object?> { ["head"] = ListNode.FromArray(values) },
                "Solve((ListNode?)Args[\"head\"])",
                steps => ((SortedListToBstState)steps[^1].State).Root));

        MapAlgorithm<LruCache, LruCacheRequest, LruCacheInput>(
            app,
            "/api/algorithms/lru-cache",
            request => new LruCacheInput(
                request.Capacity,
                request.Operations.Select(o => new LruCacheOperation(o.Op, o.Key, o.Value)).ToList()),
            judge: new JudgeConfig<LruCacheInput>(
                input => new Dictionary<string, object?>
                {
                    ["capacity"] = input.Capacity,
                    ["operations"] = input.Operations.ToList(),
                },
                // A design problem (LeetCode's `LRUCache` class): the user supplies the whole class,
                // the judge constructs one instance and replays every operation against it in order,
                // and only the sequence of "get" return values is compared — "put" has nothing to check.
                "var __cache = new LRUCache((int)Args[\"capacity\"]);\n" +
                "var __ops = (List<LruCacheOperation>)Args[\"operations\"];\n" +
                "var __results = new List<int>();\n" +
                "foreach (var __op in __ops)\n" +
                "{\n" +
                "    if (__op.Op == \"get\") { __results.Add(__cache.Get(__op.Key)); }\n" +
                "    else { __cache.Put(__op.Key, __op.Value!.Value); }\n" +
                "}\n" +
                "__results",
                steps => steps
                    .Select(s => (LruCacheState)s.State)
                    .Where(s => s.Operation == "get")
                    .Select(s => s.Result ?? -1)
                    .ToList()));

        MapAlgorithm<LfuCache, LfuCacheRequest, LfuCacheInput>(
            app,
            "/api/algorithms/lfu-cache",
            request => new LfuCacheInput(
                request.Capacity,
                request.Operations.Select(o => new LfuCacheOperation(o.Op, o.Key, o.Value)).ToList()),
            judge: new JudgeConfig<LfuCacheInput>(
                input => new Dictionary<string, object?>
                {
                    ["capacity"] = input.Capacity,
                    ["operations"] = input.Operations.ToList(),
                },
                // Same shape as LRU Cache's judge: the user supplies the whole class, the judge
                // constructs one instance and replays every operation against it in order, and only
                // the sequence of "get" return values is compared — "put" has nothing to check.
                "var __cache = new LFUCache((int)Args[\"capacity\"]);\n" +
                "var __ops = (List<LfuCacheOperation>)Args[\"operations\"];\n" +
                "var __results = new List<int>();\n" +
                "foreach (var __op in __ops)\n" +
                "{\n" +
                "    if (__op.Op == \"get\") { __results.Add(__cache.Get(__op.Key)); }\n" +
                "    else { __cache.Put(__op.Key, __op.Value!.Value); }\n" +
                "}\n" +
                "__results",
                steps => steps
                    .Select(s => (LfuCacheState)s.State)
                    .Where(s => s.Operation == "get")
                    .Select(s => s.Result ?? -1)
                    .ToList()));
    }

    private static TreeNode? FindNode(TreeNode? root, int val)
    {
        if (root is null)
        {
            return null;
        }

        if (root.Val == val)
        {
            return root;
        }

        return FindNode(root.Left, val) ?? FindNode(root.Right, val);
    }

    // Explain individual steps after a run. Accepts { steps: StepDto[] } and returns { explanations: string[] }.
    public static void MapExplainEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapPost("/api/algorithms/{algorithmId}/explain", async (
            string algorithmId,
            ExplainRequest request,
            IStepExplanationService explanations,
            CancellationToken cancellationToken) =>
        {
            var algoSteps = request.Steps
                .Select(s => new AlgorithmStep(
                    s.StepNumber,
                    s.Action,
                    s.State,
                    s.Highlights,
                    s.SourceLineStart,
                    s.SourceLineEnd))
                .ToList();

            var texts = await explanations.ExplainStepsAsync(algorithmId, algoSteps, cancellationToken);
            return Results.Ok(new { explanations = texts });
        })
        .RequireRateLimiting(ExplainRateLimitPolicy)
        .WithName("ExplainSteps");
    }

    private sealed record ExplainRequest(IReadOnlyList<StepDto> Steps);

    // Answers a free-form question about one step. Accepts AskQuestionRequest and returns
    // AskQuestionResponse — see both for why the step is the only required context.
    public static void MapAskEndpoint(this IEndpointRouteBuilder app)
    {
        app.MapPost("/api/algorithms/{algorithmId}/ask", async (
            string algorithmId,
            AskQuestionRequest request,
            IQuestionAnsweringService qa,
            CancellationToken cancellationToken) =>
        {
            var step = new AlgorithmStep(
                request.Step.StepNumber,
                request.Step.Action,
                request.Step.State,
                request.Step.Highlights,
                request.Step.SourceLineStart,
                request.Step.SourceLineEnd);

            var answer = await qa.AskAsync(
                algorithmId, request.AlgorithmName, request.AlgorithmDescription, step, request.Question, cancellationToken);

            return Results.Ok(new AskQuestionResponse(answer));
        })
        .RequireRateLimiting(AskRateLimitPolicy)
        .WithName("AskQuestion");
    }

    /// <summary>
    /// Wires the "Try Your Own Solution" judge for one algorithm: <see cref="BuildArgs"/> turns the
    /// already-parsed <typeparamref name="TInput"/> into the named arguments a generated script call
    /// can reference, <see cref="InvocationExpression"/> is that call (its cast types must match the
    /// algorithm's documented `Solve` signature, shown to the user via the registry's
    /// `judgeSignature`), and <see cref="ExtractExpectedAnswer"/> reads the canonical answer back out
    /// of the last captured step's concrete state.
    /// </summary>
    private sealed record JudgeConfig<TInput>(
        Func<TInput, IReadOnlyDictionary<string, object?>> BuildArgs,
        string InvocationExpression,
        Func<IReadOnlyList<AlgorithmStep>, object?> ExtractExpectedAnswer);

    private static void MapAlgorithm<TAlgorithm, TRequest, TInput>(
        IEndpointRouteBuilder app,
        string route,
        Func<TRequest, TInput> toAlgorithmInput,
        JudgeConfig<TInput>? judge = null)
        where TAlgorithm : IAlgorithmVisualizer<TInput>
    {
        app.MapPost(route, async (
            TRequest request,
            TAlgorithm algorithm,
            IStepExplanationService explanations,
            CancellationToken cancellationToken) =>
        {
            var steps = algorithm.Run(toAlgorithmInput(request));
            var explanationTexts = await explanations.ExplainStepsAsync(algorithm.Id, steps, cancellationToken);

            var stepDtos = steps
                .Select((step, i) => new StepDto(
                    step.StepNumber,
                    step.Action,
                    step.State,
                    step.Highlights,
                    step.SourceLineStart,
                    step.SourceLineEnd,
                    explanationTexts.ElementAtOrDefault(i)))
                .ToList();

            return Results.Ok(new TraversalResponse(algorithm.Id, stepDtos));
        })
        .WithName(typeof(TAlgorithm).Name);

        app.MapGet($"{route}/source", () =>
            Results.Ok(new AlgorithmSourceResponse("csharp", AlgorithmSource.Get(typeof(TAlgorithm)))))
        .WithName($"{typeof(TAlgorithm).Name}Source");

        // /submit runs arbitrary user C# in-process (no sandbox), so outside Development it's
        // off unless ENABLE_SUBMIT=true.
        var submitEnabled = app.ServiceProvider.GetRequiredService<IHostEnvironment>().IsDevelopment()
            || Environment.GetEnvironmentVariable("ENABLE_SUBMIT") == "true";
        if (judge is not null && submitEnabled)
        {
            app.MapPost($"{route}/submit", async (
                SubmitSolutionRequest<TRequest> request,
                TAlgorithm algorithm,
                IUserSolutionJudge judgeService,
                CancellationToken cancellationToken) =>
            {
                var canonicalSteps = algorithm.Run(toAlgorithmInput(request.Input));
                var expected = judge.ExtractExpectedAnswer(canonicalSteps);

                // Parsed independently from the canonical run above, not shared with it: an
                // algorithm that mutates its input in place (e.g. Recover Binary Search Tree)
                // would otherwise hand the judged script an already-fixed tree.
                var args = judge.BuildArgs(toAlgorithmInput(request.Input));

                var result = await judgeService.RunAsync(
                    request.Code, judge.InvocationExpression, args, TimeSpan.FromSeconds(5), cancellationToken);

                return Results.Ok(new SubmitSolutionResponse(
                    result.CompileSucceeded,
                    result.CompileErrors,
                    result.RanSuccessfully,
                    result.RuntimeError,
                    result.ReturnValue,
                    expected,
                    result.ElapsedMilliseconds));
            })
            .RequireRateLimiting(JudgeRateLimitPolicy)
            .WithName($"{typeof(TAlgorithm).Name}Submit");
        }
    }
}
