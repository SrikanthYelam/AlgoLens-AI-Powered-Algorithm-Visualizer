import type { ComponentType } from 'react';
import type { AlgorithmInputFormProps, AlgorithmStateViewProps } from '../types/algorithm';
import { BacktrackingStateView } from '../components/BacktrackingStateView';
import { StringBacktrackingStateView } from '../components/StringBacktrackingStateView';
import { TreeInputForm } from './binaryTreeLevelOrder/TreeInputForm';
import { TreeStateView } from './binaryTreeLevelOrder/TreeStateView';
import { SlidingWindowInputForm } from './slidingWindowMaximum/SlidingWindowInputForm';
import { SlidingWindowStateView } from './slidingWindowMaximum/SlidingWindowStateView';
import { LongestSubarrayAbsDiffLimitInputForm } from './longestSubarrayAbsDiffLimit/LongestSubarrayAbsDiffLimitInputForm';
import { LongestSubarrayAbsDiffLimitStateView } from './longestSubarrayAbsDiffLimit/LongestSubarrayAbsDiffLimitStateView';
import { HistogramInputForm } from './largestRectangleInHistogram/HistogramInputForm';
import { HistogramStateView } from './largestRectangleInHistogram/HistogramStateView';
import { StringCompressionInputForm } from './stringCompression/StringCompressionInputForm';
import { StringCompressionStateView } from './stringCompression/StringCompressionStateView';
import { DecodeStringInputForm } from './decodeString/DecodeStringInputForm';
import { DecodeStringStateView } from './decodeString/DecodeStringStateView';
import { RemoveDuplicateLettersInputForm } from './removeDuplicateLetters/RemoveDuplicateLettersInputForm';
import { RemoveDuplicateLettersStateView } from './removeDuplicateLetters/RemoveDuplicateLettersStateView';
import { MoveZeroesInputForm } from './moveZeroes/MoveZeroesInputForm';
import { MoveZeroesStateView } from './moveZeroes/MoveZeroesStateView';
import { ContainerInputForm, TrappingRainWaterInputForm } from './waterContainers/HeightsInputForms';
import { ContainerWithMostWaterStateView } from './containerWithMostWater/ContainerWithMostWaterStateView';
import { TrappingRainWaterStateView } from './trappingRainWater/TrappingRainWaterStateView';
import { EncodeAndDecodeStringsInputForm } from './encodeAndDecodeStrings/EncodeAndDecodeStringsInputForm';
import { EncodeAndDecodeStringsStateView } from './encodeAndDecodeStrings/EncodeAndDecodeStringsStateView';
import { IslandsInputForm } from './numberOfIslands/IslandsInputForm';
import { IslandsStateView } from './numberOfIslands/IslandsStateView';
import { CourseScheduleInputForm } from './courseSchedule/CourseScheduleInputForm';
import { CourseScheduleKahnStateView } from './courseSchedule/CourseScheduleKahnStateView';
import { CourseScheduleDfsStateView } from './courseSchedule/CourseScheduleDfsStateView';
import { ReconstructItineraryInputForm } from './reconstructItinerary/ReconstructItineraryInputForm';
import { ReconstructItineraryStateView } from './reconstructItinerary/ReconstructItineraryStateView';
import { CheapestFlightsInputForm } from './cheapestFlights/CheapestFlightsInputForm';
import { CheapestFlightsStateView } from './cheapestFlights/CheapestFlightsStateView';
import { NumberOfWaysInputForm } from './numberOfWays/NumberOfWaysInputForm';
import { NumberOfWaysStateView } from './numberOfWays/NumberOfWaysStateView';
import { PermutationsInputForm } from './permutations/PermutationsInputForm';
import { CombinationsInputForm } from './combinations/CombinationsInputForm';
import { SubsetsInputForm } from './subsets/SubsetsInputForm';
import { NQueensInputForm } from './nQueens/NQueensInputForm';
import { NQueensStateView } from './nQueens/NQueensStateView';
import { LetterCombinationsInputForm } from './letterCombinations/LetterCombinationsInputForm';
import { TaskSchedulerInputForm } from './taskScheduler/TaskSchedulerInputForm';
import { TaskSchedulerStateView } from './taskScheduler/TaskSchedulerStateView';
import { GenerateParenthesesInputForm } from './generateParentheses/GenerateParenthesesInputForm';
import { RemoveInvalidParenthesesInputForm } from './removeInvalidParentheses/RemoveInvalidParenthesesInputForm';
import { RemoveInvalidParenthesesBfsStateView } from './removeInvalidParentheses/RemoveInvalidParenthesesBfsStateView';
import { RemoveInvalidParenthesesDfsStateView } from './removeInvalidParentheses/RemoveInvalidParenthesesDfsStateView';
import { LongestCommonSubsequenceInputForm } from './longestCommonSubsequence/LongestCommonSubsequenceInputForm';
import { LongestCommonSubsequenceStateView } from './longestCommonSubsequence/LongestCommonSubsequenceStateView';
import { LongestCommonSubsequenceSpaceOptimizedStateView } from './longestCommonSubsequence/LongestCommonSubsequenceSpaceOptimizedStateView';
import { LongestPalindromicSubsequenceInputForm } from './longestPalindromicSubsequence/LongestPalindromicSubsequenceInputForm';
import { LongestPalindromicSubsequenceStateView } from './longestPalindromicSubsequence/LongestPalindromicSubsequenceStateView';
import { LongestPalindromicSubsequenceSpaceOptimizedStateView } from './longestPalindromicSubsequence/LongestPalindromicSubsequenceSpaceOptimizedStateView';
import { LongestIncreasingSubsequenceInputForm } from './longestIncreasingSubsequence/LongestIncreasingSubsequenceInputForm';
import { LongestIncreasingSubsequenceStateView } from './longestIncreasingSubsequence/LongestIncreasingSubsequenceStateView';
import { LongestIncreasingSubsequenceBinarySearchStateView } from './longestIncreasingSubsequence/LongestIncreasingSubsequenceBinarySearchStateView';
import { EditDistanceInputForm } from './editDistance/EditDistanceInputForm';
import { EditDistanceStateView } from './editDistance/EditDistanceStateView';
import { LongestPalindromicSubstringInputForm } from './longestPalindromicSubstring/LongestPalindromicSubstringInputForm';
import { LongestPalindromicSubstringStateView } from './longestPalindromicSubstring/LongestPalindromicSubstringStateView';
import { UniqueBinarySearchTreesInputForm } from './uniqueBinarySearchTrees/UniqueBinarySearchTreesInputForm';
import { UniqueBinarySearchTreesStateView } from './uniqueBinarySearchTrees/UniqueBinarySearchTreesStateView';
import { DecodeWaysInputForm } from './decodeWays/DecodeWaysInputForm';
import { DecodeWaysStateView } from './decodeWays/DecodeWaysStateView';
import { MeetingRoomsInputForm } from './meetingRoomsII/MeetingRoomsInputForm';
import { MeetingRoomsStateView } from './meetingRoomsII/MeetingRoomsStateView';
import { BestTimeToBuyAndSellStockIIInputForm } from './bestTimeToBuyAndSellStockII/BestTimeToBuyAndSellStockIIInputForm';
import { BestTimeToBuyAndSellStockIIStateView } from './bestTimeToBuyAndSellStockII/BestTimeToBuyAndSellStockIIStateView';
import { BestTimeToBuyAndSellStockIIIStateView } from './bestTimeToBuyAndSellStockIII/BestTimeToBuyAndSellStockIIIStateView';
import { ValidateBstStateView } from './validateBst/ValidateBstStateView';
import { KthSmallestInputForm } from './kthSmallestInBst/KthSmallestInputForm';
import { KthSmallestStateView } from './kthSmallestInBst/KthSmallestStateView';
import { LowestCommonAncestorInputForm } from './lowestCommonAncestor/LowestCommonAncestorInputForm';
import { LowestCommonAncestorStateView } from './lowestCommonAncestor/LowestCommonAncestorStateView';
import { ConstructBinaryTreeInputForm } from './constructBinaryTree/ConstructBinaryTreeInputForm';
import { ConstructBinaryTreeStateView } from './constructBinaryTree/ConstructBinaryTreeStateView';
import { RecoverBstStateView } from './recoverBst/RecoverBstStateView';
import { FindDuplicateSubtreesStateView } from './findDuplicateSubtrees/FindDuplicateSubtreesStateView';
import { DeleteNodeInBstInputForm } from './deleteNodeInBst/DeleteNodeInBstInputForm';
import { DeleteNodeInBstStateView } from './deleteNodeInBst/DeleteNodeInBstStateView';
import { FlattenBinaryTreeRecursiveStateView } from './flattenBinaryTree/FlattenBinaryTreeRecursiveStateView';
import { FlattenBinaryTreeIterativeStateView } from './flattenBinaryTree/FlattenBinaryTreeIterativeStateView';
import { NumberOfProvincesInputForm } from './numberOfProvinces/NumberOfProvincesInputForm';
import { NumberOfProvincesStateView } from './numberOfProvinces/NumberOfProvincesStateView';
import { RedundantConnectionInputForm } from './redundantConnection/RedundantConnectionInputForm';
import { RedundantConnectionStateView } from './redundantConnection/RedundantConnectionStateView';
import { AccountsMergeInputForm } from './accountsMerge/AccountsMergeInputForm';
import { AccountsMergeStateView } from './accountsMerge/AccountsMergeStateView';
import { NumberOfIslandsIIInputForm } from './numberOfIslandsII/NumberOfIslandsIIInputForm';
import { NumberOfIslandsIIStateView } from './numberOfIslandsII/NumberOfIslandsIIStateView';
import { MaxAreaOfIslandUnionFindStateView } from './maxAreaOfIslandUnionFind/MaxAreaOfIslandUnionFindStateView';
import { SortedListToBstInputForm } from './sortedListToBst/SortedListToBstInputForm';
import { SortedListToBstStateView } from './sortedListToBst/SortedListToBstStateView';
import { LruCacheInputForm } from './lruCache/LruCacheInputForm';
import { LruCacheStateView } from './lruCache/LruCacheStateView';
import { LfuCacheInputForm } from './lfuCache/LfuCacheInputForm';
import { LfuCacheStateView } from './lfuCache/LfuCacheStateView';

export interface RelatedProblem {
  name: string;
  note: string;
}

export interface AlgorithmDefinition {
  id: string;
  name: string;
  description: string;
  category: string;
  /** The named technique this problem is an instance of, e.g. "Monotonic Stack". */
  pattern: string;
  /** Big-O time complexity, e.g. "O(n log n)". */
  timeComplexity: string;
  /** Big-O space complexity, e.g. "O(n)". */
  spaceComplexity: string;
  /** 2-3 sentence explanation of where the time/space bounds come from. */
  complexityNotes: string;
  /** Progressive hints, from vaguest to most specific. */
  hints: string[];
  relatedProblems: RelatedProblem[];
  /** The exact C# method signature "Try Your Own Solution" expects the user to implement. */
  judgeSignature: string;
  InputForm: ComponentType<AlgorithmInputFormProps>;
  StateView: ComponentType<AlgorithmStateViewProps>;
}

/**
 * Every algorithm the frontend knows how to run. Adding another algorithm
 * means adding one entry here plus its InputForm/StateView pair — nothing
 * else in the app needs to change. Permutations, Combinations, and Subsets
 * all share `BacktrackingStateView` since their backend state shape
 * (`path` + `solutions`) is identical.
 */
export const algorithms: AlgorithmDefinition[] = [
  {
    id: 'binary-tree-level-order-traversal',
    name: 'Binary Tree Level Order Traversal',
    description: 'Breadth-first traversal of a binary tree, visiting nodes level by level.',
    category: 'Trees',
    pattern: 'Breadth-First Search (BFS) with a Queue',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    complexityNotes: 'Every node is enqueued and dequeued exactly once, so the traversal touches each node a constant number of times. The queue holds at most one full level at a time, which is O(n) in the worst case (a wide tree).',
    hints: [
      'Process the tree level by level, not depth by depth — a queue naturally gives you that order.',
      "Capture the queue's size at the start of each level before dequeuing anything; that's how many nodes belong to the current level.",
      "Enqueue each node's non-null children as you dequeue it, and they'll automatically form next level's batch.",
    ],
    relatedProblems: [
      { name: 'Binary Tree Zigzag Level Order Traversal', note: 'Same level-by-level BFS, alternating direction each row.' },
      { name: 'Binary Tree Right Side View', note: 'Same traversal, but only keep the last node seen at each level.' },
      { name: 'Average of Levels in Binary Tree', note: 'Same level batching, aggregate instead of collect.' },
      { name: 'Minimum Depth of Binary Tree', note: 'BFS terminates early at the first leaf — same queue mechanics.' },
    ],
    judgeSignature: 'public static IList<IList<int>> Solve(TreeNode? root)',
    InputForm: TreeInputForm,
    StateView: TreeStateView,
  },
  {
    id: 'sliding-window-maximum',
    name: 'Sliding Window Maximum',
    description: 'Find the maximum value in every fixed-size window of an array using a monotonic deque.',
    category: 'Arrays & Stacks',
    pattern: 'Sliding Window + Monotonic Deque',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(k)',
    complexityNotes: 'Each index enters and leaves the deque at most once, so despite the nested-looking loops the total work is linear, not quadratic. The deque never holds more than `windowSize` (k) indices at a time.',
    hints: [
      'A brute-force scan of every window is O(n·k) — think about what information from the previous window you can reuse.',
      'Keep a deque of indices whose values are in decreasing order; the max is always at the front.',
      'Before pushing index i, pop from the back any indices whose values are ≤ nums[i] — they can never be the max again.',
      "Pop from the front any index that's fallen outside the window (index ≤ i − windowSize).",
    ],
    relatedProblems: [
      { name: 'Sliding Window Median', note: 'Same fixed-window mechanics with a different aggregate structure (two heaps).' },
      { name: 'Shortest Subarray with Sum at Least K', note: 'Also uses a monotonic deque, but over prefix sums.' },
      { name: 'Daily Temperatures', note: 'Sibling monotonic-structure problem — a stack instead of a deque.' },
      { name: 'Min Stack', note: 'Same idea of maintaining running extremes in O(1) amortized.' },
    ],
    judgeSignature: 'public static int[] Solve(int[] nums, int k)',
    InputForm: SlidingWindowInputForm,
    StateView: SlidingWindowStateView,
  },
  {
    id: 'longest-continuous-subarray-abs-diff-limit',
    name: 'Longest Continuous Subarray With Absolute Diff Less Than Or Equal To Limit',
    description: 'Find the longest subarray whose max and min differ by at most a given limit, using a sliding window guarded by two monotonic deques.',
    category: 'Arrays & Stacks',
    pattern: 'Sliding Window + Two Monotonic Deques',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    complexityNotes: 'Each index enters and leaves each deque at most once, and the left pointer only ever advances, so the total work across the whole scan is linear despite the nested-looking shrink loop.',
    hints: [
      "The window is valid exactly when its max minus its min is ≤ limit — you need running max and min as the window slides, not just a sum or count.",
      'Maintain two monotonic deques of indices: one decreasing (front is the max) and one increasing (front is the min), the same trick Sliding Window Maximum uses for just one extreme.',
      'Before pushing index right, pop from each deque\'s back any indices whose values can no longer be that extreme.',
      "While the window's max minus min exceeds limit, advance left, popping either deque's front if it points at the index leaving the window.",
    ],
    relatedProblems: [
      { name: 'Sliding Window Maximum', note: 'Same monotonic-deque trick, but tracking only the max over a fixed-size window.' },
      { name: 'Subarrays with K Different Integers', note: 'Same two-pointer shrink-while-invalid shape, different validity condition.' },
      { name: 'Longest Substring Without Repeating Characters', note: 'Same sliding-window skeleton over a different constraint (no duplicates).' },
    ],
    judgeSignature: 'public static int Solve(int[] nums, int limit)',
    InputForm: LongestSubarrayAbsDiffLimitInputForm,
    StateView: LongestSubarrayAbsDiffLimitStateView,
  },
  {
    id: 'largest-rectangle-in-histogram',
    name: 'Largest Rectangle in Histogram',
    description: 'Find the largest rectangular area in a histogram using a monotonic stack.',
    category: 'Arrays & Stacks',
    pattern: 'Monotonic Stack',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    complexityNotes: 'Each bar is pushed and popped from the stack at most once, so the two nested-looking loops still do only O(n) total work between them. The stack can hold all n indices in the worst case, when heights are strictly increasing.',
    hints: [
      'For each bar, you want to know how far it can extend left and right before hitting a shorter bar.',
      'Keep a stack of bar indices with increasing height; when the next bar is shorter, that\'s your signal to start popping.',
      "When you pop a bar, the current index is its right boundary and the new stack top is its left boundary.",
      'Append a sentinel bar of height 0 at the end so every remaining bar in the stack gets popped and resolved.',
    ],
    relatedProblems: [
      { name: 'Maximal Rectangle', note: 'Runs this exact algorithm once per row of a binary matrix.' },
      { name: 'Trapping Rain Water', note: "Same 'what's around me' stack reasoning, different quantity to compute." },
      { name: 'Next Greater Element I', note: 'The monotonic stack pattern in its simplest form.' },
      { name: 'Daily Temperatures', note: 'Another direct application of a monotonic stack.' },
    ],
    judgeSignature: 'public static int Solve(int[] heights)',
    InputForm: HistogramInputForm,
    StateView: HistogramStateView,
  },
  {
    id: 'decode-string',
    name: 'Decode String',
    description: 'Expand an encoded string like "3[a2[c]]" into "accaccacc", using a stack that remembers each open bracket\'s prefix and repeat count.',
    category: 'Arrays & Stacks',
    pattern: 'Stack (Nested Structure)',
    timeComplexity: 'O(n + L)',
    spaceComplexity: 'O(L)',
    complexityNotes: "Every input character is processed once, but each ']' rebuilds a string by repeating the inner one, so the total work is proportional to the length L of the decoded output — which can be far larger than the input. The stack holds at most one frame per nesting level, and the strings saved on it never total more than L.",
    hints: [
      "Nested brackets mean the innermost group has to be finished before the group around it — a last-in, first-out structure is a strong hint.",
      'Scan left to right while building "the string at the current nesting level". Letters append to it, and digits accumulate into a repeat count (counts can have several digits, like 12[a]).',
      "On '[', you're about to start a nested level: save the string built so far and the pending repeat count on a stack, then reset both.",
      "On ']', the nested level is finished: pop the saved (prefix, count), and the new current string is prefix + (the current string repeated count times).",
    ],
    relatedProblems: [
      { name: 'Basic Calculator', note: 'The same "save the outer level on a stack at ( and restore it at )" idea, applied to arithmetic.' },
      { name: 'Valid Parentheses', note: 'The simplest stack-and-brackets problem — no decoding, just checking the nesting is balanced.' },
      { name: 'Encode and Decode Strings', note: 'Another round trip through a counted format, decoded with a cursor instead of a stack.' },
      { name: 'String Compression', note: 'Compresses runs into "character + count" — the flat, single-level cousin of this problem.' },
    ],
    judgeSignature: 'public static string Solve(string s)',
    InputForm: DecodeStringInputForm,
    StateView: DecodeStringStateView,
  },
  {
    id: 'remove-duplicate-letters',
    name: 'Remove Duplicate Letters',
    description: 'Remove duplicate letters so each appears once, keeping relative order, choosing the lexicographically smallest result — using a greedy monotonic stack.',
    category: 'Arrays & Stacks',
    pattern: 'Monotonic Stack (Greedy)',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    complexityNotes: 'Each character is pushed and popped from the stack at most once across the whole scan, so despite the nested-looking while loop the total work is linear. The stack and the remaining-count map both hold at most one entry per distinct letter — at most 26 for lowercase English letters — so the extra space is effectively constant.',
    hints: [
      'Among every string that uses each letter exactly once and keeps their relative order, you want the lexicographically smallest one — think about building it greedily, left to right.',
      "Keep a stack of the result built so far, and track how many more times each letter still appears later in the string.",
      "If the top of the stack is bigger than the current letter, and the top will still show up again later, it's safe to pop it now — you'll get another chance to place it.",
      "If the current letter is already in the stack, skip it outright: its earlier, already-optimal placement can't be improved by a later repeat.",
    ],
    relatedProblems: [
      { name: 'Largest Rectangle in Histogram', note: 'Another monotonic stack in this app, popping while the top no longer helps — over bar heights instead of letters.' },
      { name: 'Smallest Subsequence of Distinct Characters', note: 'The exact same problem under a different LeetCode number.' },
      { name: 'Decode String', note: 'A different stack problem in this app — nested frames instead of a monotonic ordering.' },
      { name: 'Next Greater Element I', note: 'The monotonic stack pattern in its simplest, non-greedy form.' },
    ],
    judgeSignature: 'public static string Solve(string s)',
    InputForm: RemoveDuplicateLettersInputForm,
    StateView: RemoveDuplicateLettersStateView,
  },
  {
    id: 'string-compression',
    name: 'String Compression',
    description: 'Compress runs of repeated characters in place — "aabbccc" becomes "a2b2c3" — using a read pointer and a write pointer over the same array.',
    category: 'Two Pointers',
    pattern: 'Two Pointers (Read/Write)',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    complexityNotes: "The read pointer visits every character exactly once, and the write pointer only ever moves forward, so the whole pass is linear. Extra space is just a few integers — the compressed output is written over the input array itself, and turning a run's length into digits touches only O(log n) characters at a time.",
    hints: [
      "The array itself has to be modified and only constant extra space is allowed, so building a new string and copying it back is off the table.",
      'Use two pointers over the same array: a read pointer that scans ahead through the input, and a write pointer that lays down the compressed output behind it.',
      "At each position, advance read across the entire run of equal characters, then write the character and — only if the run is longer than 1 — the run's length, one digit at a time (a run of 12 is written as '1' then '2', not as a single cell).",
      "Write can never overtake read: a run of length c writes at most c cells, so you never overwrite a character before you've read it. Once read reaches the end, the answer is simply where write ended up.",
    ],
    relatedProblems: [
      { name: 'Remove Duplicates from Sorted Array', note: 'The same read/write pointer overwrite-in-place technique, keeping one copy per run instead of encoding its length.' },
      { name: 'Move Zeroes', note: 'Another in-place pass where a write pointer trails a read pointer.' },
      { name: 'Count and Say', note: 'Builds each term by run-length encoding the previous one — the same "character and its count" idea, with a new string each time.' },
      { name: 'Decode String', note: 'The inverse direction: expanding counted runs back out.' },
    ],
    judgeSignature: 'public static int Solve(char[] chars)',
    InputForm: StringCompressionInputForm,
    StateView: StringCompressionStateView,
  },
  {
    id: 'move-zeroes',
    name: 'Move Zeroes',
    description: 'Move every zero to the end of an array, in place, while keeping the non-zero elements in their original order.',
    category: 'Two Pointers',
    pattern: 'Two Pointers (Read/Write)',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    complexityNotes: 'The read pointer visits each element exactly once and the write pointer only moves forward. Each element causes at most one O(1) swap, so the whole pass is linear, and nothing beyond a few integers is allocated.',
    hints: [
      "The non-zero elements must keep their relative order, and you can't allocate a second array — so think about moving non-zeros forward rather than pushing zeros backward.",
      'Keep a write pointer marking the next slot a non-zero belongs in, and scan the array with a separate read pointer.',
      'Whenever the read pointer lands on a non-zero, put it in the write slot and advance the write pointer. Everything before the write pointer is then always the non-zeros found so far, in order.',
      "Swapping (instead of copying and zero-filling afterwards) finishes in one pass: the zero that was sitting in the write slot lands where the non-zero came from. Before any zero has been seen, read and write are the same index, so the swap is with itself and harmless.",
    ],
    relatedProblems: [
      { name: 'Remove Element', note: 'The same write-pointer idea with the removed values simply dropped instead of preserved at the end.' },
      { name: 'Remove Duplicates from Sorted Array', note: 'A write pointer that keeps only the first of each run — the closest sibling to this technique.' },
      { name: 'Sort Colors', note: 'Partitioning in place again, but into three groups, which needs a third pointer.' },
      { name: 'String Compression', note: 'In-place read/write pointers where the written output is shorter than what was read.' },
    ],
    judgeSignature: 'public static void Solve(int[] nums)',
    InputForm: MoveZeroesInputForm,
    StateView: MoveZeroesStateView,
  },
  {
    id: 'container-with-most-water',
    name: 'Container With Most Water',
    description: 'Find the two bars that, with the x-axis, hold the most water — by starting with the widest container and always moving the shorter side inward.',
    category: 'Two Pointers',
    pattern: 'Two Pointers (Converging)',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    complexityNotes: 'Every step moves one pointer inward and the pointers meet after n − 1 steps, so the pass is linear — versus O(n²) for checking every pair. Only a few integers are kept.',
    hints: [
      "A container's area is (distance between the two bars) × (the shorter of their heights). Checking every pair of bars works but costs O(n²).",
      'Start with the widest container possible — the first and last bars. From here the width can only shrink, so the only way to do better is a taller wall.',
      "The shorter bar caps the height. Moving the taller bar's pointer can't help: the width shrinks and the height is still capped by that same shorter bar. So move the pointer on the shorter bar inward instead.",
      "Record the area at every step and keep the maximum. When the pointers meet, every container that could possibly have been the best has either been measured or provably ruled out.",
    ],
    relatedProblems: [
      { name: 'Trapping Rain Water', note: 'The same converging pointers on a bar chart, but measuring the water held above each bar instead of one best container.' },
      { name: 'Two Sum II - Input Array Is Sorted', note: 'Converging pointers again, moving whichever end brings the sum closer to the target.' },
      { name: '3Sum', note: 'Fixes one element and runs converging pointers over the rest.' },
      { name: 'Largest Rectangle in Histogram', note: 'Also maximizes an area over bars, but with a monotonic stack because the rectangle must fit under every bar it spans.' },
    ],
    judgeSignature: 'public static int Solve(int[] height)',
    InputForm: ContainerInputForm,
    StateView: ContainerWithMostWaterStateView,
  },
  {
    id: 'trapping-rain-water',
    name: 'Trapping Rain Water',
    description: 'Compute how much rain water a bar chart traps, using two pointers and the tallest bar seen from each side.',
    category: 'Two Pointers',
    pattern: 'Two Pointers (Converging)',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    complexityNotes: 'Each bar is processed exactly once as the pointers close in, and only the two running maxima and a total are stored — versus O(n) extra space for the version that precomputes a left-max and right-max array for every bar.',
    hints: [
      "The water above a bar is min(tallest bar to its left, tallest bar to its right) − its own height, when that is positive.",
      "Precomputing both maxima for every bar takes two passes and two arrays. Can you get the same answer scanning from both ends at once?",
      "Keep left and right pointers plus the running maximum seen from each side. Always process the pointer whose bar is shorter: that side's water level is decided by its own side's maximum, because a taller-or-equal bar is already known to exist on the other side.",
      "If the bar is at least as tall as its side's maximum, it becomes the new maximum and holds nothing; otherwise it holds (maximum − height). Then advance that pointer. The bar where the pointers meet is the tallest overall and holds nothing.",
    ],
    relatedProblems: [
      { name: 'Container With Most Water', note: 'Converging pointers on the same kind of bar chart, but looking for one best container rather than water over every bar.' },
      { name: 'Largest Rectangle in Histogram', note: 'A monotonic stack is the other classic tool for bar-chart problems, and can solve this problem too.' },
      { name: 'Product of Array Except Self', note: 'The same "what is to my left / to my right" idea, done with prefix and suffix passes.' },
      { name: 'Trapping Rain Water II', note: 'The 2D version, where a priority queue replaces the two pointers.' },
    ],
    judgeSignature: 'public static int Solve(int[] height)',
    InputForm: TrappingRainWaterInputForm,
    StateView: TrappingRainWaterStateView,
  },
  {
    id: 'encode-and-decode-strings',
    name: 'Encode and Decode Strings',
    description: 'Encode a list of strings into one string and decode it back — even when the strings contain any character — by prefixing each with its length and a "#".',
    category: 'Two Pointers',
    pattern: 'Length-Prefix Encoding',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    complexityNotes: 'Encoding appends each string once, and decoding touches each character once: the scan pointer only walks the short length prefix, and the string itself is skipped in one jump of `length` characters. n is the total number of characters, and the encoded output itself takes O(n) space.',
    hints: [
      'A delimiter such as "," or "#" alone cannot work: any character you pick might also appear inside one of the strings.',
      'Instead of marking where a string ends, record how long it is. Write each string as its length, a separator, then the string itself — "4#lint".',
      'To decode, keep a start pointer i at the beginning of a token and move a second pointer j forward until it hits "#". Since i is always at the start of a length prefix, that first "#" can only be the separator, never a character inside a string.',
      'The digits between i and j give the length L, and the next L characters are the string, taken verbatim. Then jump i past them. You never inspect the string\'s contents, so "#" and digits inside them are harmless.',
    ],
    relatedProblems: [
      { name: 'Decode String', note: 'Another counted format to parse, but nested, so it needs a stack instead of a single cursor.' },
      { name: 'Serialize and Deserialize Binary Tree', note: 'Another encode-then-decode round trip, where the format has to be unambiguous.' },
      { name: 'String Compression', note: 'Writes each run as "character + count" in place — a compact encoding with a read/write pointer pair.' },
    ],
    judgeSignature:
      'public static string Encode(IList<string> strs)\n{\n    // your code here\n}\n\npublic static IList<string> Decode(string s)\n{\n    // your code here\n}',
    InputForm: EncodeAndDecodeStringsInputForm,
    StateView: EncodeAndDecodeStringsStateView,
  },
  {
    id: 'number-of-islands',
    name: 'Number of Islands',
    description: 'Count connected land regions in a grid using BFS flood fill.',
    category: 'Graphs',
    pattern: 'Grid Traversal (BFS/DFS Flood Fill)',
    timeComplexity: 'O(rows · cols)',
    spaceComplexity: 'O(rows · cols)',
    complexityNotes: 'The visited marking guarantees every cell is processed a constant number of times across the whole scan-plus-flood-fill. The BFS queue and visited grid can both grow to the size of the entire grid, for one giant island.',
    hints: [
      "Scan every cell; whenever you find unvisited land, that's the start of a brand-new island.",
      'From that cell, flood-fill outward (BFS or DFS) to every connected land cell, marking each visited as you go.',
      'Marking cells visited as soon as you enqueue them (not when you dequeue them) avoids adding the same cell twice.',
      'Only the 4 orthogonal neighbors count — no diagonals.',
    ],
    relatedProblems: [
      { name: 'Max Area of Island', note: 'Same flood fill, track size instead of just counting components.' },
      { name: 'Surrounded Regions', note: 'Flood fill from the border inward instead of scanning for unvisited land.' },
      { name: 'Number of Provinces', note: 'Same connected-components idea over an adjacency matrix instead of a grid.' },
      { name: 'Pacific Atlantic Water Flow', note: 'Two flood fills from opposite borders, then intersect.' },
    ],
    judgeSignature: 'public static int Solve(int[][] grid)',
    InputForm: IslandsInputForm,
    StateView: IslandsStateView,
  },
  {
    id: 'course-schedule-kahn',
    name: "Course Schedule (Kahn's Algorithm)",
    description: 'Determine whether all courses can be finished, via BFS topological sort over the prerequisite graph.',
    category: 'Graphs',
    pattern: "Kahn's Algorithm (BFS Topological Sort)",
    timeComplexity: 'O(courses + prerequisites)',
    spaceComplexity: 'O(courses + prerequisites)',
    complexityNotes: 'Building the adjacency list and in-degree array is linear in the number of edges; the BFS itself visits every course and every edge exactly once. The adjacency list, in-degree array, and queue are all sized to the graph.',
    hints: [
      "A course can be taken once every one of its prerequisites has been taken — track that as an \"in-degree\" (unmet prerequisite count) per course.",
      'Any course with in-degree 0 has nothing blocking it — seed a queue with all of them.',
      "Dequeuing a course \"takes\" it: decrement the in-degree of everything that depends on it, and enqueue any course that just dropped to 0.",
      "If the resulting order includes every course, the schedule works. If it doesn't, the courses left out are stuck in a cycle — none of them ever reaches in-degree 0.",
    ],
    relatedProblems: [
      { name: 'Course Schedule II', note: 'Same Kahn\'s-algorithm BFS, but return the order itself instead of just whether it exists.' },
      { name: 'Course Schedule (DFS Cycle Detection)', note: 'Same problem, solved by detecting a back edge during DFS instead of counting in-degrees.' },
      { name: 'Alien Dictionary', note: 'Same topological-sort shape, built from letter-ordering constraints instead of prerequisites.' },
      { name: 'Redundant Connection', note: 'Another graph problem where a cycle is exactly what makes the input unsolvable/invalid.' },
    ],
    judgeSignature: 'public static bool Solve(int numCourses, int[][] prerequisites)',
    InputForm: CourseScheduleInputForm,
    StateView: CourseScheduleKahnStateView,
  },
  {
    id: 'course-schedule-dfs',
    name: 'Course Schedule (DFS Cycle Detection)',
    description: 'Determine whether all courses can be finished, by DFS-ing the prerequisite graph and watching for a back edge.',
    category: 'Graphs',
    pattern: 'DFS Cycle Detection (Three-Color/Recursion-Stack)',
    timeComplexity: 'O(courses + prerequisites)',
    spaceComplexity: 'O(courses + prerequisites)',
    complexityNotes: 'Every course is colored exactly once from unvisited to visited (with a visiting stop in between), and every edge is inspected exactly once across the whole DFS, so both the adjacency list build and the traversal itself are linear in the graph size. The color array, recursion path, and call stack are all bounded by the number of courses.',
    hints: [
      'Color every course unvisited, visiting, or visited — visiting means it\'s an ancestor of the course currently being explored, still on the call stack.',
      'DFS from every unvisited course, marking it visiting on entry and visited only once every course it depends on has been fully explored.',
      "If a DFS call reaches a course that's already visiting, that's a back edge into the current recursion path — exactly a cycle.",
      "A course colored visited is safe to skip entirely — its own subtree was already proven cycle-free the first time it was explored.",
    ],
    relatedProblems: [
      { name: 'Course Schedule (Kahn\'s Algorithm)', note: 'Same problem, solved by counting in-degrees level by level instead of DFS-ing with colors.' },
      { name: 'Detect Cycle in a Directed Graph', note: 'This algorithm\'s general form, stripped of the "courses" framing.' },
      { name: 'Clone Graph', note: 'Same visited-set-guards-against-revisiting DFS shape, over an undirected graph.' },
      { name: 'Number of Provinces', note: 'Another connected-components-style graph traversal, via Union-Find instead of DFS coloring.' },
    ],
    judgeSignature: 'public static bool Solve(int numCourses, int[][] prerequisites)',
    InputForm: CourseScheduleInputForm,
    StateView: CourseScheduleDfsStateView,
  },
  {
    id: 'reconstruct-itinerary',
    name: 'Reconstruct Itinerary',
    description: 'Rebuild the lexicographically smallest valid flight itinerary that uses every ticket exactly once, starting from JFK.',
    category: 'Graphs',
    pattern: "Hierholzer's Algorithm (Eulerian Path via Postorder DFS)",
    timeComplexity: 'O(E log E)',
    spaceComplexity: 'O(E)',
    complexityNotes: 'Sorting every airport\'s destination list dominates; the DFS itself visits each ticket (edge) exactly once, pushing it onto the stack and later popping it, so the traversal is O(E). The adjacency list, stack, and postorder result are all bounded by the number of tickets.',
    hints: [
      'Build a sorted adjacency list per airport — sorting makes the smallest next destination always the one tried first.',
      "Do a DFS that always consumes the smallest remaining ticket from the current airport, removing it as you go so it can't be used twice.",
      "Only pop an airport off the stack (and append it to the result) once it has no tickets left — don't pop it the moment you arrive.",
      'The result builds in reverse; reverse it once at the very end to get the real itinerary. This popping order is what correctly avoids stranding tickets at a dead end, with no explicit backtracking over which ticket to pick.',
    ],
    relatedProblems: [
      { name: 'Course Schedule (DFS Cycle Detection)', note: 'Another DFS over a directed graph, but detecting a cycle instead of building an Eulerian path.' },
      { name: 'Valid Arrangement of Pairs', note: 'The same Eulerian-path idea, generalized to a start node that isn\'t fixed in advance.' },
      { name: 'Word Chain / Word Ladder', note: 'Similar "traverse every edge/transition exactly once or find a path" flavor over a different graph shape.' },
    ],
    judgeSignature: 'public static IList<string> Solve(IList<IList<string>> tickets)',
    InputForm: ReconstructItineraryInputForm,
    StateView: ReconstructItineraryStateView,
  },
  {
    id: 'cheapest-flights-within-k-stops',
    name: 'Cheapest Flights Within K Stops',
    description: 'Find the cheapest price from src to dst using at most k stops, via limited-round Bellman-Ford relaxation.',
    category: 'Graphs',
    pattern: 'Bellman-Ford (Limited-Edge Relaxation)',
    timeComplexity: 'O(k · E)',
    spaceComplexity: 'O(n)',
    complexityNotes: 'Each of the k + 1 rounds relaxes every flight exactly once, so the whole run is O(k · E). Only the current and next price arrays are kept, both sized to the number of cities.',
    hints: [
      'At most k stops means at most k + 1 edges in the path — relax every flight k + 1 times, once per allowed edge.',
      'Each round must read prices from the *previous* round only, never one already updated earlier in the same round, or a single round could chain together more edges than the stop limit allows.',
      "Build each round's prices into a fresh array seeded from the previous round's, so a flight relaxed later in the same round can't accidentally use a price that round already improved.",
      "Dijkstra's greedy shortest-path guarantee doesn't track edge count, so it can't enforce a stop limit the way this round-capped relaxation does.",
    ],
    relatedProblems: [
      { name: 'Network Delay Time', note: 'Same single-source shortest-path shape, without the stop-count limit — Dijkstra fits there instead.' },
      { name: 'Course Schedule (DFS Cycle Detection)', note: 'Another directed-graph problem in this app, but detecting a cycle instead of a cheapest path.' },
      { name: 'Reconstruct Itinerary', note: 'Another graph-traversal problem over weighted/labeled edges, solved by a very different technique (Eulerian path, not relaxation).' },
    ],
    judgeSignature: 'public static int Solve(int n, int[][] flights, int src, int dst, int k)',
    InputForm: CheapestFlightsInputForm,
    StateView: CheapestFlightsStateView,
  },
  {
    id: 'number-of-ways-to-arrive-at-destination',
    name: 'Number of Ways to Arrive at Destination',
    description: 'Count the distinct shortest-time paths from intersection 0 to n − 1, via Dijkstra extended to also track path counts.',
    category: 'Graphs',
    pattern: "Dijkstra's Algorithm (Shortest-Path Counting)",
    timeComplexity: 'O(E log V)',
    spaceComplexity: 'O(V + E)',
    complexityNotes: 'Each road is relaxed at most twice (once from each endpoint), and every relaxation that improves a distance pushes one entry onto the priority queue, so the whole run is the familiar O(E log V) Dijkstra bound. The adjacency list, distance array, and ways array are all sized to the number of intersections.',
    hints: [
      "Run Dijkstra's algorithm from intersection 0, but track a second array — the number of ways to reach each intersection in its current-best time — alongside the usual distance array.",
      'When relaxing a road finds a strictly shorter time to a neighbor, that neighbor\'s way-count resets to the current intersection\'s way-count — every previously found path to it is now provably not shortest.',
      "When a road ties the neighbor's current best time exactly, add the current intersection's way-count onto the neighbor's instead of resetting it — that's one more tied-for-shortest path.",
      "Skip a priority-queue entry whose distance is already worse than that node's finalized distance — it's stale, and reprocessing it would double-count ways.",
    ],
    relatedProblems: [
      { name: 'Network Delay Time', note: 'The same single-source Dijkstra shortest-path shape, without needing to count ties.' },
      { name: 'Cheapest Flights Within K Stops', note: 'Another shortest-path problem in this app, solved by Bellman-Ford instead since it needs to bound the number of edges, not just the total weight.' },
      { name: 'Course Schedule (DFS Cycle Detection)', note: 'A different graph traversal in this app, detecting a cycle rather than counting shortest paths.' },
    ],
    judgeSignature: 'public static int Solve(int n, int[][] roads)',
    InputForm: NumberOfWaysInputForm,
    StateView: NumberOfWaysStateView,
  },
  {
    id: 'permutations',
    name: 'Permutations',
    description: 'Generate every ordering of a set of distinct numbers using backtracking.',
    category: 'Backtracking',
    pattern: 'Backtracking (Choose / Explore / Unchoose)',
    timeComplexity: 'O(n · n!)',
    spaceComplexity: 'O(n)',
    complexityNotes: "There are n! permutations, and building/copying each one into the results costs O(n), giving O(n · n!) overall. Extra space beyond the output is just the recursion depth and the `used[]`/path arrays, O(n).",
    hints: [
      "At each position, try every number that hasn't been used yet.",
      'A `used[]` array is cheaper than scanning the current path to check availability.',
      "Base case: once the path's length equals the input length, you've built a complete permutation — record a copy of it.",
      'After the recursive call returns, undo your choice (remove from path, mark unused) before trying the next candidate.',
    ],
    relatedProblems: [
      { name: 'Permutations II', note: 'Same backtracking, plus a rule for skipping duplicate values.' },
      { name: 'Next Permutation', note: 'Solves a related question — the next ordering — without backtracking at all.' },
      { name: 'Combinations', note: "Same choose/unchoose shape, but order doesn't matter and no reuse." },
      { name: 'Letter Combinations of a Phone Number', note: 'Same recursion shape over a different alphabet per position.' },
    ],
    judgeSignature: 'public static IList<IList<int>> Solve(int[] nums)',
    InputForm: PermutationsInputForm,
    StateView: BacktrackingStateView,
  },
  {
    id: 'combinations',
    name: 'Combinations',
    description: 'Choose every k-sized group from 1..n using backtracking.',
    category: 'Backtracking',
    pattern: 'Backtracking with a Start Index',
    timeComplexity: 'O(k · C(n, k))',
    spaceComplexity: 'O(k)',
    complexityNotes: 'There are C(n, k) combinations of length k, so producing all of them costs O(k · C(n, k)). Recursion depth and the path array are O(k).',
    hints: [
      "Unlike permutations, order doesn't matter — so only ever consider candidates ≥ the last one you picked.",
      'Pass a `start` index into the recursion and loop from there to n, which naturally prevents duplicates and reuse.',
      "Base case: once the path reaches size k, record the combination and return.",
      'Undo the last choice after the recursive call returns — same choose/explore/unchoose shape as Permutations.',
    ],
    relatedProblems: [
      { name: 'Combination Sum', note: 'Same start-index backtracking, but the stopping condition is a target sum, not a fixed size.' },
      { name: 'Combination Sum II', note: 'Adds duplicate-skipping on top of the same shape.' },
      { name: 'Subsets', note: 'Nearly identical — records every node visited, not just size-k ones.' },
      { name: 'Permutations', note: "Same backtracking, but order matters and there's no start index." },
    ],
    judgeSignature: 'public static IList<IList<int>> Solve(int n, int k)',
    InputForm: CombinationsInputForm,
    StateView: BacktrackingStateView,
  },
  {
    id: 'subsets',
    name: 'Subsets',
    description: 'Generate the power set of a list of numbers using backtracking.',
    category: 'Backtracking',
    pattern: 'Backtracking / Power Set Enumeration',
    timeComplexity: 'O(n · 2ⁿ)',
    spaceComplexity: 'O(n)',
    complexityNotes: 'There are 2ⁿ subsets, and copying each one into the results can cost up to O(n), giving O(n · 2ⁿ) overall. Recursion depth and the path array are O(n).',
    hints: [
      "There's no fixed stopping size — every node in the recursion tree, including the very first empty path, is a valid subset.",
      'Record the current path immediately on entering the function, before the loop that extends it.',
      'Use a `start` index (like Combinations) so each element is only ever added after the ones before it — that avoids duplicate subsets.',
    ],
    relatedProblems: [
      { name: 'Subsets II', note: 'Same shape, plus duplicate-skipping for repeated input values.' },
      { name: 'Combinations', note: 'Same start-index backtracking, but only leaves of a fixed size count.' },
      { name: 'Combination Sum', note: 'Same tree shape, filtered by a target sum instead of collected wholesale.' },
      { name: 'Permutations', note: "Same backtracking family, but order matters and there's no start index." },
    ],
    judgeSignature: 'public static IList<IList<int>> Solve(int[] nums)',
    InputForm: SubsetsInputForm,
    StateView: BacktrackingStateView,
  },
  {
    id: 'n-queens',
    name: 'N-Queens',
    description: 'Place N non-attacking queens on an N×N board using backtracking with constraint checking.',
    category: 'Backtracking',
    pattern: 'Backtracking with Constraint Checking',
    timeComplexity: 'O(n!)',
    spaceComplexity: 'O(n)',
    complexityNotes: 'Row-by-row placement with column/diagonal pruning explores far fewer boards than the naive nⁿ, bounded by O(n!) in the standard analysis. The board is stored as one column per row, so extra space is O(n).',
    hints: [
      'Place one queen per row — that alone guarantees no two queens ever share a row.',
      'Before placing a queen at (row, col), check it against every queen already placed: same column, or equal row/column distance for a diagonal hit.',
      "Base case: once you've placed a queen in every row, you've found a complete solution — record the column arrangement.",
      'Backtrack by removing the last-placed queen and trying the next column in that row.',
    ],
    relatedProblems: [
      { name: 'N-Queens II', note: 'Identical search — just count solutions instead of recording them.' },
      { name: 'Sudoku Solver', note: 'Same backtracking-with-constraints shape over a 9×9 grid.' },
      { name: 'Valid Sudoku', note: 'The constraint-checking logic on its own, without the search.' },
      { name: 'Combinations', note: 'A simpler backtracking search to warm up on the same choose/unchoose mechanics.' },
    ],
    judgeSignature: 'public static int Solve(int n) // return the number of distinct solutions',
    InputForm: NQueensInputForm,
    StateView: NQueensStateView,
  },
  {
    id: 'letter-combinations-of-a-phone-number',
    name: 'Letter Combinations of a Phone Number',
    description: 'Generate every letter combination a digit string could represent on a phone keypad, using backtracking.',
    category: 'Backtracking',
    pattern: 'Backtracking / Cartesian Product',
    timeComplexity: 'O(4ⁿ · n)',
    spaceComplexity: 'O(n)',
    complexityNotes: 'Each digit maps to up to 4 letters, so there are up to 4ⁿ combinations of length n, each costing O(n) to build. Recursion depth and the path buffer are O(n).',
    hints: [
      "Each digit maps to a fixed set of letters — you're really building the Cartesian product of those sets, one digit at a time.",
      'Recurse on the digit index: at each level, try every letter for the current digit before moving to the next digit.',
      'Base case: once the index reaches the end of the digit string, the current path is one full combination.',
      'Remove the last letter you appended before trying the next one — same choose/explore/unchoose shape as the other backtracking algorithms.',
    ],
    relatedProblems: [
      { name: 'Permutations', note: 'Same backtracking recursion, over a fixed alphabet instead of one that varies per position.' },
      { name: 'Generate Parentheses', note: 'Same recursion shape, constrained by balance rules instead of an alphabet.' },
      { name: 'Combinations', note: 'Simpler warm-up on the same choose/explore/unchoose mechanics.' },
      { name: 'Restore IP Addresses', note: 'Same per-position choice recursion, constrained by valid octet rules.' },
    ],
    judgeSignature: 'public static IList<string> Solve(string digits)',
    InputForm: LetterCombinationsInputForm,
    StateView: StringBacktrackingStateView,
  },
  {
    id: 'task-scheduler',
    name: 'Task Scheduler',
    description: 'Find the minimum CPU time to run every task, given a per-task cooldown, using a greedy tick-by-tick simulation.',
    category: 'Heaps & Greedy',
    pattern: 'Greedy Simulation (Max-Heap by Remaining Count)',
    timeComplexity: 'O(T · k)',
    spaceComplexity: 'O(k)',
    complexityNotes: 'T is the total number of CPU ticks in the schedule and k is the number of distinct task types; each tick scans the task counts to make its greedy choice. Only per-task counts and cooldown timestamps need to be stored, so extra space is O(k).',
    hints: [
      "At each CPU tick, run the ready task (not on cooldown) with the highest remaining count — that's the greedy choice that spreads out the most frequent task as early as possible.",
      'A max-heap keyed by remaining count is the efficient way to always find that task, though a linear scan works fine for small inputs.',
      "After running a task, it can't run again until n ticks have passed — track a per-task \"available at\" tick.",
      "If nothing is ready, the CPU sits idle for that tick — idle slots still count toward the total time.",
    ],
    relatedProblems: [
      { name: 'Reorganize String', note: 'Same greedy "place the most frequent item, respecting a gap" idea, over string characters.' },
      { name: 'Rearrange String k Distance Apart', note: 'Generalizes the same cooldown-gap greedy to arbitrary strings.' },
      { name: 'Top K Frequent Elements', note: 'Same frequency-counting + max-heap building block, without the cooldown.' },
      { name: 'Meeting Rooms II', note: 'Different problem, same family: greedy scheduling driven by a heap.' },
    ],
    judgeSignature: 'public static int Solve(char[] tasks, int n)',
    InputForm: TaskSchedulerInputForm,
    StateView: TaskSchedulerStateView,
  },
  {
    id: 'generate-parentheses',
    name: 'Generate Parentheses',
    description: 'Generate every well-formed combination of n pairs of parentheses using backtracking.',
    category: 'Backtracking',
    pattern: 'Backtracking with a Balance Constraint',
    timeComplexity: 'O(4ⁿ / √n)',
    spaceComplexity: 'O(n)',
    complexityNotes: "The pruning (never building an invalid prefix) means the search visits exactly the valid combinations, whose count is the nth Catalan number — asymptotically O(4ⁿ / √n). Extra space beyond the output is just the recursion depth, O(n).",
    hints: [
      "At each position you have up to two choices: add '(' or add ')' — the trick is knowing when each is legal.",
      "You can always add '(' as long as you haven't used all n of them yet.",
      "You can only add ')' if it wouldn't outnumber the '(' placed so far — otherwise the string can never become well-formed.",
      "Base case: once the path reaches length 2n, both counts are automatically balanced — record it as a complete combination.",
    ],
    relatedProblems: [
      { name: 'Valid Parentheses', note: 'The balance-checking rule this problem builds on, without any generation.' },
      { name: 'Letter Combinations of a Phone Number', note: 'Same choose/explore/unchoose recursion shape, over a different alphabet.' },
      { name: 'Combinations', note: 'Same backtracking family, without the open/close balance constraint.' },
      { name: 'Remove Invalid Parentheses', note: 'Same balance idea, run in reverse: repair a string instead of building one.' },
    ],
    judgeSignature: 'public static IList<string> Solve(int n)',
    InputForm: GenerateParenthesesInputForm,
    StateView: StringBacktrackingStateView,
  },
  {
    id: 'remove-invalid-parentheses-bfs',
    name: 'Remove Invalid Parentheses (BFS)',
    description: 'Remove the minimum number of parentheses to make a string valid, exploring one fewer character at a time, level by level, using BFS.',
    category: 'Backtracking',
    pattern: 'Breadth-First Search over Strings',
    timeComplexity: 'O(2ⁿ)',
    spaceComplexity: 'O(2ⁿ)',
    complexityNotes: 'Each level can roughly double the number of candidate strings (removing any one of up to n parens), so in the worst case BFS explores an exponential number of strings before hitting a valid level. The visited set and current level both grow with that same count.',
    hints: [
      "A brute-force check of every possible removal combination is expensive — BFS removes one character at a time, level by level, so the very first level with any valid string is guaranteed to use the minimum number of removals.",
      "At each level, check every candidate for validity before removing anything else — if any are valid, that's your answer; stop right there without going deeper.",
      "Only ever remove '(' or ')' characters — letters are never touched — and skip any string you've already generated (a visited set) to avoid redundant work.",
      "A string is valid the same way you'd check \"Valid Parentheses\": track a running balance, never let it go negative, and end at exactly zero.",
    ],
    relatedProblems: [
      { name: 'Valid Parentheses', note: 'The validity check this search leans on at every level.' },
      { name: 'Binary Tree Level Order Traversal', note: 'Same level-by-level BFS mechanics, over strings instead of a tree.' },
      { name: 'Remove Invalid Parentheses (DFS/Backtracking)', note: 'Same problem, solved by computing the removal budget up front instead of searching level by level.' },
      { name: 'Word Ladder', note: 'Another shortest-transformation search that BFS solves level by level.' },
    ],
    judgeSignature: 'public static IList<string> Solve(string s)',
    InputForm: RemoveInvalidParenthesesInputForm,
    StateView: RemoveInvalidParenthesesBfsStateView,
  },
  {
    id: 'remove-invalid-parentheses-dfs',
    name: 'Remove Invalid Parentheses (DFS/Backtracking)',
    description: 'Remove the minimum number of parentheses to make a string valid, backtracking against a removal budget computed up front.',
    category: 'Backtracking',
    pattern: 'Backtracking with a Precomputed Budget',
    timeComplexity: 'O(2ⁿ)',
    spaceComplexity: 'O(n)',
    complexityNotes: 'Each parenthesis offers up to two branches (remove or keep), so the search tree is exponential in the worst case, though the removal-budget pruning cuts it down significantly in practice. Only the recursion stack and one shared path buffer need extra space, O(n).',
    hints: [
      "First figure out exactly how many '(' and ')' must be removed — one linear scan gives you that number directly, with no search needed.",
      'Once you know the exact budget, backtrack index by index: for a parenthesis, try both removing it (spending budget) and keeping it.',
      "Only keep a ')' if there are more '(' than ')' already kept so far — otherwise that branch can never become valid, so it's not worth exploring.",
      'A leaf only counts as a result if both budgets hit exactly zero — that guarantees every recorded result uses the minimum number of removals.',
    ],
    relatedProblems: [
      { name: 'Valid Parentheses', note: 'The same prefix-balance rule used to prune "keep" branches early.' },
      { name: 'Generate Parentheses', note: 'Same backtracking shape, generating combinations instead of repairing one.' },
      { name: 'Remove Invalid Parentheses (BFS)', note: 'Same problem, solved by exploring level by level instead of budgeting up front.' },
      { name: 'Combination Sum', note: 'Same "search against a shrinking budget" backtracking idea.' },
    ],
    judgeSignature: 'public static IList<string> Solve(string s)',
    InputForm: RemoveInvalidParenthesesInputForm,
    StateView: RemoveInvalidParenthesesDfsStateView,
  },
  {
    id: 'longest-common-subsequence',
    name: 'Longest Common Subsequence',
    description: 'Find the length (and an actual instance) of the longest subsequence common to two strings, using 2D dynamic programming.',
    category: 'Dynamic Programming',
    pattern: 'Dynamic Programming — 2D Table (Two Sequences)',
    timeComplexity: 'O(m · n)',
    spaceComplexity: 'O(m · n)',
    complexityNotes: "Every cell of the (m+1)×(n+1) table is computed once in O(1), so filling it costs O(m · n). The traceback that recovers the actual subsequence afterward is only O(m + n), so it doesn't change the overall bound.",
    hints: [
      'Define dp[i][j] as the length of the LCS between the first i characters of text1 and the first j characters of text2.',
      'If the characters at positions i-1 and j-1 match, they can both be part of the subsequence — extend the LCS found without either of them: dp[i][j] = dp[i-1][j-1] + 1.',
      "If they don't match, the LCS can't use both characters at once — take whichever choice is better: dp[i][j] = max(dp[i-1][j], dp[i][j-1]).",
      "To recover the actual subsequence (not just its length), trace back through the table from the bottom-right corner, following whichever transition produced each cell's value.",
    ],
    relatedProblems: [
      { name: 'Edit Distance', note: 'Same 2D table shape, with insert/delete/replace transitions instead of match/skip.' },
      { name: 'Shortest Common Supersequence', note: 'Builds directly on the LCS table to merge two strings.' },
      { name: 'Longest Palindromic Subsequence', note: 'Equivalent to the LCS of a string and its own reverse.' },
      { name: 'Delete Operation for Two Strings', note: 'The number of deletions needed is directly derived from the LCS length.' },
    ],
    judgeSignature: 'public static int Solve(string text1, string text2)',
    InputForm: LongestCommonSubsequenceInputForm,
    StateView: LongestCommonSubsequenceStateView,
  },
  {
    id: 'longest-common-subsequence-space-optimized',
    name: 'Longest Common Subsequence (Space-Optimized)',
    description: 'Find the length of the longest subsequence common to two strings with the same bottom-up DP, but rolled into a single 1D array.',
    category: 'Dynamic Programming',
    pattern: 'Dynamic Programming — Space Optimization (Rolling 1D Array)',
    timeComplexity: 'O(m · n)',
    spaceComplexity: 'O(n)',
    complexityNotes: 'Every (i, j) pair is still computed once in O(1), so time stays O(m · n). But row i only reads row i-1 and its own earlier columns, so one array of n+1 entries (plus a scalar) replaces the (m+1)×(n+1) table, dropping space from O(m · n) to O(n). The trade-off: with the table gone there is nothing to trace back through, so only the length — not the subsequence itself — is recovered.',
    hints: [
      'Look at what dp[i][j] actually reads: dp[i-1][j-1], dp[i-1][j] and dp[i][j-1]. Only the previous row and the current row matter — older rows are never touched again.',
      'Keep one array where dp[j] means "dp[i-1][j]" until you overwrite it with "dp[i][j]". Start it as all zeros: that is row 0 of the 2D table.',
      'Fill each row left to right, as before. dp[j] (not yet overwritten) is the cell above and dp[j-1] (just overwritten) is the cell to the left — both are right where you need them.',
      'The diagonal dp[i-1][j-1] is the tricky one: the previous column already overwrote it. Save the old dp[j] in a variable before each overwrite and use it as the next column\'s diagonal (start each row with 0). The answer is dp[n].',
    ],
    relatedProblems: [
      { name: 'Longest Common Subsequence (2D DP)', note: 'The O(m · n)-space version of the same problem in this app — same fill order and answer, with the full table kept so it can also trace back the subsequence.' },
      { name: 'Longest Palindromic Subsequence (Space-Optimized)', note: 'The same rolling-array-plus-saved-diagonal trick, applied to an interval DP.' },
      { name: 'Edit Distance', note: 'Another 2D DP whose rows only depend on the previous row, so it rolls into one array the same way.' },
      { name: 'Delete Operation for Two Strings', note: 'The answer is m + n minus twice this problem\'s result.' },
    ],
    judgeSignature: 'public static int Solve(string text1, string text2)',
    InputForm: LongestCommonSubsequenceInputForm,
    StateView: LongestCommonSubsequenceSpaceOptimizedStateView,
  },
  {
    id: 'longest-palindromic-subsequence',
    name: 'Longest Palindromic Subsequence',
    description: 'Find the length of the longest subsequence of a string that reads the same forwards and backwards, using interval dynamic programming.',
    category: 'Dynamic Programming',
    pattern: 'Dynamic Programming — Interval DP (2D Table by Length)',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n²)',
    complexityNotes: 'There are O(n²) substrings s[i..j], and each cell is computed once in O(1) from shorter, already-known intervals, giving O(n²) time and the same for the table itself.',
    hints: [
      "A single character is always a palindrome of length 1 — that's your base case.",
      'Think in terms of substrings s[i..j]: if the two ends match, they can bracket whatever palindrome is inside them: dp[i][j] = dp[i+1][j-1] + 2.',
      "If the ends don't match, the best palindrome in s[i..j] is the better of dropping one end or the other: dp[i][j] = max(dp[i+1][j], dp[i][j-1]).",
      'Fill the table by increasing substring length, since dp[i][j] always depends on strictly shorter, more-inside substrings being already known.',
    ],
    relatedProblems: [
      { name: 'Longest Palindromic Substring', note: 'The contiguous version of the same idea — no subsequence gaps allowed.' },
      { name: 'Palindrome Partitioning', note: 'Same palindrome-structure insight, applied to splitting a string.' },
      { name: 'Longest Common Subsequence', note: 'LPS of s is exactly the LCS of s and its reverse.' },
      { name: 'Valid Palindrome', note: 'The basic two-pointer check this whole family of problems builds on.' },
    ],
    judgeSignature: 'public static int Solve(string s)',
    InputForm: LongestPalindromicSubsequenceInputForm,
    StateView: LongestPalindromicSubsequenceStateView,
  },
  {
    id: 'longest-palindromic-subsequence-space-optimized',
    name: 'Longest Palindromic Subsequence (Space-Optimized)',
    description: 'Find the length of the longest palindromic subsequence with the same bottom-up interval DP, but rolled into a single 1D array.',
    category: 'Dynamic Programming',
    pattern: 'Dynamic Programming — Space Optimization (Rolling 1D Array)',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    complexityNotes: 'Every (i, j) pair is still computed once in O(1), so time stays O(n²). But row i only reads row i+1 and its own earlier columns, so a single array of n entries (plus one scalar) replaces the n×n table, dropping space from O(n²) to O(n).',
    hints: [
      'Look at what dp[i][j] actually reads: dp[i+1][j-1], dp[i+1][j] and dp[i][j-1]. Only row i+1 and the current row matter — older rows are never touched again.',
      'Keep one array where dp[j] means "dp[i+1][j]" until you overwrite it with "dp[i][j]". Start it as all 1s: the diagonal base case, which is already correct for dp[i] when row i begins.',
      'Fill each row left to right, as before. dp[j] (not yet overwritten) is the cell below and dp[j-1] (just overwritten) is the cell to the left — both are right where you need them.',
      'The diagonal dp[i+1][j-1] is the tricky one: the previous column already overwrote it. Save the old dp[j] in a variable before each overwrite and use it as the next column\'s diagonal (start each row with 0). The answer is dp[n-1].',
    ],
    relatedProblems: [
      { name: 'Longest Palindromic Subsequence (2D DP)', note: 'The O(n²)-space version of the same problem in this app — same fill order and answer, with the full table kept.' },
      { name: 'Longest Common Subsequence', note: 'LPS of s is the LCS of s and its reverse, and LCS rolls into a 1D array the same way.' },
      { name: 'Edit Distance', note: 'Another 2D DP whose rows only depend on the previous row, so the same diagonal-saving trick applies.' },
      { name: 'Minimum Insertion Steps to Make a String Palindrome', note: 'Answer is n minus this problem\'s result.' },
    ],
    judgeSignature: 'public static int Solve(string s)',
    InputForm: LongestPalindromicSubsequenceInputForm,
    StateView: LongestPalindromicSubsequenceSpaceOptimizedStateView,
  },
  {
    id: 'longest-increasing-subsequence',
    name: 'Longest Increasing Subsequence',
    description: 'Find the length of the longest strictly increasing subsequence of an array, using 2D dynamic programming.',
    category: 'Dynamic Programming',
    pattern: 'Dynamic Programming — 2D Table (Index + Previous Index)',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n²)',
    complexityNotes: "There are (n+1)×(n+1) (index, previous-index) states, and each is computed once in O(1), giving O(n²) total work. The table itself holds all of those states, so space is also O(n²) — more than the O(n) a 1D dp[] array would need, but this formulation generalizes directly to other 'choose subject to a constraint from what you picked before' problems, which the flat dp[] version doesn't as cleanly.",
    hints: [
      'Define dp[i][j] as the length of the best increasing subsequence achievable from index i onward, given the previously included element sits at index j-1 (j = 0 means nothing picked yet).',
      "At index i you have two choices: skip nums[i] (dp[i+1][j]), or — only if it's allowed to follow the previous pick — take it and continue with dp[i+1][i+1], since nums[i] becomes the new 'previous'.",
      'nums[i] is allowed to extend the subsequence exactly when there is no previous pick yet (j == 0) or nums[i] is greater than the previous pick, nums[j-1].',
      'Fill the table bottom-up over i from n down to 0, since row i depends on the already-known row i+1. The answer is dp[0][0]: the best subsequence over the whole array with nothing picked yet.',
    ],
    relatedProblems: [
      { name: 'Longest Common Subsequence', note: 'A different route to the same answer: LIS of nums equals the LCS of nums and its sorted, de-duplicated version.' },
      { name: 'Number of Longest Increasing Subsequence', note: 'Same index/previous-index state space, paired with a count tracking how many ways reach each length.' },
      { name: 'Russian Doll Envelopes', note: 'The same chain-building idea, extended to two dimensions.' },
      { name: 'Maximum Length of Pair Chain', note: 'Same DP shape over pairs ordered by a different rule.' },
    ],
    judgeSignature: 'public static int Solve(int[] nums)',
    InputForm: LongestIncreasingSubsequenceInputForm,
    StateView: LongestIncreasingSubsequenceStateView,
  },
  {
    id: 'longest-increasing-subsequence-binary-search',
    name: 'Longest Increasing Subsequence (Binary Search)',
    description: 'Find the length of the longest strictly increasing subsequence in O(n log n) by keeping a sorted "tails" array and binary-searching it.',
    category: 'Dynamic Programming',
    pattern: 'Binary Search on a Greedy Tails Array (Patience Sorting)',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    complexityNotes: 'Each of the n numbers does one binary search over a tails array of at most n entries, costing O(log n), so the total is O(n log n). The tails array is the only extra storage, so space is O(n) — versus the O(n²) time and space of the 2D DP version.',
    hints: [
      'Instead of tracking every subsequence, track only the best last element for each length: tails[k] is the smallest value that can end an increasing subsequence of length k + 1.',
      'tails is always sorted, so for each number you can binary-search it rather than scan.',
      'Find the first tail that is >= the number. If there is none, the number extends the longest subsequence — append it.',
      'Otherwise replace that tail with the number: a smaller tail for the same length can only make later extensions easier. The final length of tails is the answer (tails itself is not necessarily a real subsequence).',
    ],
    relatedProblems: [
      { name: 'Longest Increasing Subsequence (2D DP)', note: 'The O(n²) version of the same problem, in this app: same answer, but it keeps a table over (index, previous index) instead of one sorted array.' },
      { name: 'Russian Doll Envelopes', note: 'Sort by width (descending on ties), then run exactly this tails-array LIS on the heights.' },
      { name: 'Number of Longest Increasing Subsequence', note: 'Needs how many ways reach each length, which the tails array discards — it falls back to the DP formulation.' },
      { name: 'Increasing Triplet Subsequence', note: 'This algorithm capped at length 3: only two tails ever matter.' },
    ],
    judgeSignature: 'public static int Solve(int[] nums)',
    InputForm: LongestIncreasingSubsequenceInputForm,
    StateView: LongestIncreasingSubsequenceBinarySearchStateView,
  },
  {
    id: 'edit-distance',
    name: 'Edit Distance',
    description: 'Find the minimum number of insert/delete/replace operations to turn one word into another, using 2D dynamic programming.',
    category: 'Dynamic Programming',
    pattern: 'Dynamic Programming — 2D Table (Two Sequences)',
    timeComplexity: 'O(m · n)',
    spaceComplexity: 'O(m · n)',
    complexityNotes: 'Every cell of the (m+1)×(n+1) table is computed once in O(1) — either inherited from the diagonal on a match, or 1 + the cheapest of three neighbors on a mismatch — so filling it costs O(m · n). The whole table is kept, so space is O(m · n) too.',
    hints: [
      'Define dp[i][j] as the minimum number of operations to turn the first i characters of word1 into the first j characters of word2.',
      'Turning a prefix of word1 into an empty word2 only takes deletions, and turning an empty word1 into a prefix of word2 only takes insertions — that gives you dp[i][0] = i and dp[0][j] = j as base cases.',
      "If the characters at positions i-1 and j-1 already match, no operation is needed there: dp[i][j] = dp[i-1][j-1].",
      "Otherwise you must spend one operation — replace, delete, or insert — plus whichever of the three neighboring subproblems is cheapest: dp[i][j] = 1 + min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1]).",
    ],
    relatedProblems: [
      { name: 'Longest Common Subsequence', note: 'Same 2D two-string table shape, with match/skip transitions instead of match/replace/delete/insert.' },
      { name: 'One Edit Distance', note: 'The yes/no version of this same question, answerable without a full table.' },
      { name: 'Delete Operation for Two Strings', note: 'Edit Distance restricted to only the delete operation — derivable directly from the LCS length.' },
      { name: 'Longest Palindromic Subsequence', note: 'A different 2D table shape (interval DP) over a single string instead of two.' },
    ],
    judgeSignature: 'public static int Solve(string word1, string word2)',
    InputForm: EditDistanceInputForm,
    StateView: EditDistanceStateView,
  },
  {
    id: 'longest-palindromic-substring',
    name: 'Longest Palindromic Substring',
    description: 'Find the longest contiguous substring of a string that reads the same forwards and backwards, using interval dynamic programming.',
    category: 'Dynamic Programming',
    pattern: 'Dynamic Programming — Interval DP (2D Table by Length)',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n²)',
    complexityNotes: 'There are O(n²) substrings s[i..j], and each cell is computed once in O(1) from a strictly shorter, already-known interval, giving O(n²) time and the same for the table itself.',
    hints: [
      "A single character is always a palindrome — that's your base case.",
      "A two-character span s[i..i+1] is a palindrome exactly when the two characters match — there's no shorter interval to check yet, so handle this length separately.",
      'For longer spans, s[i..j] is a palindrome exactly when its two ends match and the interval inside them, s[i+1..j-1], is also a palindrome.',
      'Fill the table by increasing substring length, and keep track of the longest palindrome found so far as you go — the answer is already known the moment the fill finishes.',
    ],
    relatedProblems: [
      { name: 'Longest Palindromic Subsequence', note: 'The non-contiguous version of the same idea — gaps are allowed, so it reduces to a length instead of an exact span.' },
      { name: 'Palindrome Partitioning', note: 'Reuses the same is-palindrome table to split a string into palindromic pieces.' },
      { name: 'Valid Palindrome', note: 'The basic two-pointer check this whole family of problems builds on.' },
      { name: 'Longest Common Subsequence', note: 'A different 2D table shape over two strings instead of intervals of one.' },
    ],
    judgeSignature: 'public static string Solve(string s)',
    InputForm: LongestPalindromicSubstringInputForm,
    StateView: LongestPalindromicSubstringStateView,
  },
  {
    id: 'unique-binary-search-trees',
    name: 'Unique Binary Search Trees',
    description: 'Count how many structurally unique binary search trees can be built from n distinct keys, using 1D dynamic programming over Catalan numbers.',
    category: 'Dynamic Programming',
    pattern: 'Dynamic Programming — 1D Table (Catalan Numbers)',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    complexityNotes: 'Computing dp[i] means trying each of i possible roots, so the total work summed over all i from 1 to n is O(n²). Only a single 1D array of size n+1 is kept, unlike the 2D tables most other DP problems here use.',
    hints: [
      'Pick any value as the root of the BST — every node smaller than it must end up in the left subtree, and every node larger in the right, regardless of which value you picked.',
      "That means the number of trees for a root only depends on how many nodes are to its left and right, not on the specific values — so dp[k] (unique trees over k nodes) is well-defined independent of which k values they are.",
      'For a tree of i nodes with root j, the left and right subtrees are built independently, so their tree-shape counts multiply: dp[j-1] * dp[i-j].',
      'Sum that product over every possible root j from 1 to i to get dp[i]. dp[0] = 1 (the empty tree) is the base case.',
    ],
    relatedProblems: [
      { name: 'Unique Binary Search Trees II', note: 'Same recurrence, but actually construct and return every tree instead of just counting them.' },
      { name: 'Catalan Number', note: 'dp[n] here is exactly the nth Catalan number — the same count shows up for balanced parentheses and polygon triangulations.' },
      { name: 'Generate Parentheses', note: 'Counts (if you counted its outputs) the same Catalan sequence, reached via backtracking instead of DP.' },
    ],
    judgeSignature: 'public static int Solve(int n)',
    InputForm: UniqueBinarySearchTreesInputForm,
    StateView: UniqueBinarySearchTreesStateView,
  },
  {
    id: 'decode-ways',
    name: 'Decode Ways',
    description: 'Count how many ways a digit string can be decoded into letters (1=A .. 26=Z), using 1D dynamic programming.',
    category: 'Dynamic Programming',
    pattern: 'Dynamic Programming — 1D Table (Two-Term Recurrence)',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    complexityNotes: 'Each cell dp[i] looks back at most two positions (dp[i-1] and dp[i-2]), so the whole table fills in a single O(n) pass — unlike Unique Binary Search Trees, whose 1D table still needs an O(n) inner loop per cell.',
    hints: [
      "dp[i] is the number of ways to decode just the first i characters of the string.",
      "A trailing single digit s[i-1] extends every decoding of the first i-1 characters, but only if it isn't '0' — '0' has no letter of its own.",
      "A trailing pair s[i-2..i-1] extends every decoding of the first i-2 characters, but only if it reads as 10 through 26.",
      "dp[i] is the sum of whichever of those two are valid. If neither is valid, dp[i] = 0 — that dead-end propagates forward, since nothing later can decode through it. dp[0] = 1 (the empty prefix) is the base case.",
    ],
    relatedProblems: [
      { name: 'Climbing Stairs', note: 'The same dp[i] = dp[i-1] + dp[i-2] recurrence, without the validity conditions this problem adds.' },
      { name: 'Decode Ways II', note: "Adds a wildcard digit '*' that can stand in for any digit, multiplying instead of just summing contributions." },
      { name: 'Unique Binary Search Trees', note: "AlgoLens' other 1D DP table, but with a full inner loop per cell instead of at most two lookups." },
    ],
    judgeSignature: 'public static int Solve(string s)',
    InputForm: DecodeWaysInputForm,
    StateView: DecodeWaysStateView,
  },
  {
    id: 'best-time-to-buy-and-sell-stock-ii',
    name: 'Best Time to Buy and Sell Stock II',
    description: 'Maximize profit from unlimited buy/sell transactions (holding at most one share at a time) with a two-state DP: the best profit each day while holding no share, and while holding one.',
    category: 'Dynamic Programming',
    pattern: 'DP — State Machine (Cash / Hold)',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    complexityNotes: 'Each of the n days fills two cells, each from the previous day\'s two cells. Only day i-1 is ever read, so the table can be rolled into two variables for O(1) space; it is kept whole here so every day is visible.',
    hints: [
      'At the end of any day you are in one of two situations: holding a share, or not. Track the best profit for each.',
      'Not holding today means you either rested (not holding yesterday) or sold today (holding yesterday, plus today\'s price).',
      'Holding today means you either kept yesterday\'s share or bought today (not holding yesterday, minus today\'s price).',
      'Start with cash = 0 and hold = -prices[0]; the answer is the final cash, since ending with an unsold share never helps.',
    ],
    relatedProblems: [
      { name: 'Best Time to Buy and Sell Stock', note: 'Only one transaction allowed — the buy can only come from a profit of 0, never from earlier cash.' },
      { name: 'Best Time to Buy and Sell Stock with Transaction Fee', note: 'The same cash/hold DP, subtracting the fee on each sell.' },
      { name: 'Best Time to Buy and Sell Stock with Cooldown', note: 'Adds a third "just sold" state so a buy must wait a day after a sell.' },
      { name: 'Best Time to Buy and Sell Stock III', note: 'At most two transactions — one cash/hold pair per allowed transaction.' },
    ],
    judgeSignature: 'public static int Solve(int[] prices)',
    InputForm: BestTimeToBuyAndSellStockIIInputForm,
    StateView: BestTimeToBuyAndSellStockIIStateView,
  },
  {
    id: 'best-time-to-buy-and-sell-stock-iii',
    name: 'Best Time to Buy and Sell Stock III',
    description: 'Maximize profit with at most two buy/sell transactions, tracking four running DP values — buy1, sell1, buy2, sell2 — one per stage of the two trades.',
    category: 'Dynamic Programming',
    pattern: 'DP — State Machine (buy1 / sell1 / buy2 / sell2)',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    complexityNotes: 'One pass over the n prices, updating four numbers per day from the previous values. The per-day history the table shows exists only for the visualization; the algorithm itself keeps just the four running values.',
    hints: [
      'Two trades means four actions in a fixed order: buy, sell, buy, sell. Track the best balance after each one.',
      'buy1 is the best balance after the first buy: keep it, or buy today (-price).',
      'sell1 builds on buy1, buy2 builds on sell1 (the first trade\'s profit funds the second buy), and sell2 builds on buy2. Each either keeps its old value or acts today.',
      'Start with buy1 = buy2 = -prices[0] and sell1 = sell2 = 0. sell2 at the end is the answer, and it already covers using only one trade or none.',
    ],
    relatedProblems: [
      { name: 'Best Time to Buy and Sell Stock II', note: 'Unlimited trades collapse the stages into just two states, cash and hold.' },
      { name: 'Best Time to Buy and Sell Stock IV', note: 'Generalizes these four values to a buy[j]/sell[j] pair for each of k transactions.' },
      { name: 'Best Time to Buy and Sell Stock', note: 'Only one trade: just buy1 and sell1.' },
      { name: 'Best Time to Buy and Sell Stock with Cooldown', note: 'Another state machine, where the extra state is a rest day instead of a second trade.' },
    ],
    judgeSignature: 'public static int Solve(int[] prices)',
    InputForm: BestTimeToBuyAndSellStockIIInputForm,
    StateView: BestTimeToBuyAndSellStockIIIStateView,
  },
  {
    id: 'meeting-rooms-ii',
    name: 'Meeting Rooms II',
    description: 'Find the minimum number of conference rooms required to hold every meeting, using a greedy min-heap of end times.',
    category: 'Heaps & Greedy',
    pattern: 'Greedy + Min-Heap (Sweep by Start Time)',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    complexityNotes: 'Sorting the n meetings costs O(n log n). Each meeting does at most one heap pop and one heap push, each O(log n), for O(n log n) total. The heap holds at most n end times at once, so space is O(n).',
    hints: [
      'Sort the meetings by start time first — you need to consider them in the order they begin.',
      'Keep a min-heap of the end times of rooms currently in use, so the earliest-ending room is always on top.',
      "Before assigning a new room to a meeting, check whether the earliest-ending room has already freed up (its end time is <= this meeting's start) — if so, reuse it instead of adding a new room.",
      "The answer isn't the final heap size — it's the largest the heap ever grows to during the whole sweep.",
    ],
    relatedProblems: [
      { name: 'Meeting Rooms', note: 'The yes/no version of this same question — can one person attend every meeting — answerable without a heap.' },
      { name: 'Task Scheduler', note: 'Different problem, same family: greedy scheduling driven by a heap.' },
      { name: 'Merge Intervals', note: 'Same sort-by-start-time foundation, merging overlaps instead of counting concurrency.' },
      { name: 'Car Pooling', note: 'The same "concurrent capacity over time" idea, applied to a passenger count instead of a room count.' },
    ],
    judgeSignature: 'public static int Solve(int[][] intervals)',
    InputForm: MeetingRoomsInputForm,
    StateView: MeetingRoomsStateView,
  },
  {
    id: 'validate-binary-search-tree',
    name: 'Validate Binary Search Tree',
    description: "Check whether a binary tree satisfies the BST property, using bounds-passing DFS.",
    category: 'Trees',
    pattern: 'Recursive DFS with Bounds Propagation',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    complexityNotes: 'Every node is visited at most once, giving O(n) time. The extra space is just the recursion stack, bounded by the tree\'s height h (O(log n) for a balanced tree, O(n) for a completely skewed one).',
    hints: [
      "Checking only a node's immediate children isn't enough — a node deep in the left subtree could still violate the value of a grandparent far above it.",
      'Pass down an allowed (lower, upper) range as you recurse; a node must fall strictly inside it.',
      "A left child inherits its parent's lower bound but gets the parent's own value as its new upper bound — the mirror image for a right child.",
      'Use a wide type (like long) for the bounds, or a tree containing int.MinValue/int.MaxValue could break a naive comparison.',
    ],
    relatedProblems: [
      { name: 'Kth Smallest Element in a BST', note: 'Same BST structure, a different technique: inorder traversal instead of bounds-checking.' },
      { name: 'Recover Binary Search Tree', note: 'Same "is this a valid BST" question, but fixing two swapped values instead of just detecting them.' },
      { name: 'Binary Tree Level Order Traversal', note: 'Same tree, breadth-first instead of the depth-first bounds check here.' },
      { name: 'Lowest Common Ancestor of a Binary Search Tree', note: 'The BST-specific shortcut version of the general tree LCA also in this app.' },
    ],
    judgeSignature: 'public static bool Solve(TreeNode? root)',
    InputForm: TreeInputForm,
    StateView: ValidateBstStateView,
  },
  {
    id: 'kth-smallest-in-bst',
    name: 'Kth Smallest Element in a BST',
    description: 'Find the kth smallest value in a binary search tree, using an iterative inorder traversal.',
    category: 'Trees',
    pattern: 'Iterative Inorder Traversal (Stack)',
    timeComplexity: 'O(h + k)',
    spaceComplexity: 'O(h)',
    complexityNotes: "Descending to the leftmost node costs O(h); after that, each of the k pops does O(1) amortized work (plus at most another O(h) descent into a right subtree), so the walk stops after O(h + k) total work rather than visiting the whole tree. The explicit stack holds at most one root-to-leaf path's worth of nodes, O(h).",
    hints: [
      "An inorder traversal of a BST (left, node, right) visits every node in ascending sorted order — nothing needs to be sorted separately.",
      'Simulate the recursion yourself with an explicit stack: push every left descendant first, then pop, "visit", and move to the popped node\'s right subtree.',
      "Keep a running count of how many nodes have been visited; the answer is whichever node makes that count reach k.",
      "Stop as soon as it's found — there's no need to keep traversing the rest of the tree.",
    ],
    relatedProblems: [
      { name: 'Validate Binary Search Tree', note: 'Same BST, a different technique: bounds-checking instead of traversal.' },
      { name: 'Binary Search Tree Iterator', note: 'Packages this exact same stack-based inorder walk into a reusable next()/hasNext() object.' },
      { name: 'Lowest Common Ancestor of a Binary Search Tree', note: 'Another BST-property-driven shortcut, this time for ancestor search instead of ranking.' },
      { name: 'Two Sum IV - Input is a BST', note: 'Same inorder-gives-sorted-order idea, applied to a two-pointer search.' },
    ],
    judgeSignature: 'public static int Solve(TreeNode? root, int k)',
    InputForm: KthSmallestInputForm,
    StateView: KthSmallestStateView,
  },
  {
    id: 'lowest-common-ancestor',
    name: 'Lowest Common Ancestor of a Binary Tree',
    description: 'Find the lowest node that has two given nodes as descendants, using recursive post-order search.',
    category: 'Trees',
    pattern: 'Recursive Post-Order Search',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    complexityNotes: "Every node is visited at most once in the worst case, giving O(n) time. The recursion depth — and therefore the extra space used — is bounded by the tree's height h.",
    hints: [
      "This is the general binary tree version — there's no left-vs-right value comparison to rely on the way a BST would allow.",
      'Recurse to the bottom first: a call should return the target it found in its own subtree (p, q, or null), not decide anything about ancestry itself.',
      "A node is the answer exactly when its left and right calls report back two different non-null targets — that's the point where p and q's paths split.",
      "If only one side reports something, just pass that result further up unchanged — the real answer might still be higher in the tree.",
    ],
    relatedProblems: [
      { name: 'Lowest Common Ancestor of a Binary Search Tree', note: 'The easier version: BST ordering tells you which way to go without searching both subtrees.' },
      { name: 'Validate Binary Search Tree', note: 'Same tree, a different bounds-vs-search technique.' },
      { name: 'Binary Tree Maximum Path Sum', note: 'Same "gather information from both children before deciding at this node" recursion shape.' },
      { name: 'Diameter of Binary Tree', note: 'Another post-order recursion where the answer can be decided at any node, not just the root.' },
    ],
    judgeSignature: 'public static TreeNode? Solve(TreeNode? root, TreeNode? p, TreeNode? q)',
    InputForm: LowestCommonAncestorInputForm,
    StateView: LowestCommonAncestorStateView,
  },
  {
    id: 'construct-binary-tree',
    name: 'Construct Binary Tree from Preorder and Inorder Traversal',
    description: 'Rebuild a binary tree from its preorder and inorder traversal arrays, using recursive divide-and-conquer.',
    category: 'Trees',
    pattern: 'Recursive Divide-and-Conquer',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    complexityNotes: "Each node is created exactly once, and a precomputed value→index dictionary makes finding a root's split point in the inorder array O(1) instead of an O(n) scan — without it the whole algorithm would degrade to O(n²). Extra space is that dictionary plus the recursion stack, both O(n).",
    hints: [
      "preorder always lists a subtree's root before either of its children — the next unused preorder value is always the root of whatever is currently being built.",
      "Find that root's value in the inorder array: everything to its left is the entire left subtree, everything to its right is the entire right subtree.",
      'Precompute a value→index lookup for the inorder array first, so finding that split point is O(1) instead of scanning — otherwise the whole algorithm degrades to O(n²).',
      'Build the left subtree before the right one, using the shrinking inorder range each recursive call operates on.',
    ],
    relatedProblems: [
      { name: 'Construct Binary Tree from Inorder and Postorder Traversal', note: 'Same divide-and-conquer idea, reading the root from the end of postorder instead of the start of preorder.' },
      { name: 'Binary Tree Level Order Traversal', note: 'The reverse direction in spirit: this rebuilds a tree from traversals, that one produces a traversal from a tree.' },
      { name: 'Validate Binary Search Tree', note: "A different tree-shape problem worth comparing this one's construction logic against." },
      { name: 'Serialize and Deserialize Binary Tree', note: 'Another "rebuild a tree from a flat representation" problem, solved differently.' },
    ],
    judgeSignature: 'public static TreeNode? Solve(int[] preorder, int[] inorder)',
    InputForm: ConstructBinaryTreeInputForm,
    StateView: ConstructBinaryTreeStateView,
  },
  {
    id: 'recover-binary-search-tree',
    name: 'Recover Binary Search Tree',
    description: 'Fix a BST where exactly two nodes were swapped by mistake, using inorder traversal to find the two misplaced values.',
    category: 'Trees',
    pattern: 'Recursive Inorder Traversal (Swap Detection)',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    complexityNotes: "Every node is visited exactly once, giving O(n) time. The extra space is just the recursion stack, bounded by the tree's height h.",
    hints: [
      "A valid BST's inorder sequence is strictly increasing — two swapped values break that in one or two places.",
      'Track the previously visited node as you walk the tree in sorted order; whenever it turns out larger than the current node, that\'s a violation.',
      "The first violation's earlier node is always the first misplaced value; whichever node ends the *most recent* violation is always the second — for adjacent swaps that's the same single violation.",
      "Once both are identified, just swap their values — the tree's shape never needs to change.",
    ],
    relatedProblems: [
      { name: 'Validate Binary Search Tree', note: 'Same "is this a valid BST" question, but only detecting the problem instead of fixing it.' },
      { name: 'Kth Smallest Element in a BST', note: 'Same inorder-traversal technique, used for ranking instead of violation detection.' },
      { name: 'Lowest Common Ancestor of a Binary Search Tree', note: 'Another BST-property-driven shortcut in this app.' },
      { name: 'Binary Tree Level Order Traversal', note: 'Same tree, a completely different (breadth-first) traversal order.' },
    ],
    judgeSignature: 'public static void Solve(TreeNode? root)',
    InputForm: TreeInputForm,
    StateView: RecoverBstStateView,
  },
  {
    id: 'find-duplicate-subtrees',
    name: 'Find Duplicate Subtrees',
    description: 'Find every subtree shape that appears more than once in a binary tree, using post-order serialization and a hash map.',
    category: 'Trees',
    pattern: 'Post-Order Serialization + Hash Map',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n²)',
    complexityNotes: "Each of the n nodes builds a serialization string by concatenating its children's, so a node at depth d can produce a string of length O(n) in the worst (skewed-tree) case — summed over all nodes that's O(n²) time and space for the map. A rolling-hash or tree-isomorphism-numbering approach can bring this down to O(n), but the direct string approach is the standard, most-readable solution.",
    hints: [
      "Two subtrees are duplicates exactly when they have identical structure and values — you need a way to turn a whole subtree into a single comparable value.",
      'Serialize each subtree recursively as "val,leftSerialization,rightSerialization", using a sentinel like "#" for null children — this is just a preorder traversal with null markers, which uniquely determines a tree shape.',
      'Build serializations bottom-up (post-order), so a node can use its already-computed children serializations instead of re-deriving them.',
      'Track how many times each serialization has been seen in a hash map; record a node as a duplicate only the moment its count reaches exactly 2, so each duplicate shape is reported once, not once per repeat.',
    ],
    relatedProblems: [
      { name: 'Serialize and Deserialize Binary Tree', note: "Uses the exact same preorder-with-null-markers encoding, just to rebuild the tree instead of hashing it." },
      { name: 'Same Tree', note: 'The two-tree special case of the same "identical structure and values" comparison this problem generalizes to many subtrees at once.' },
      { name: 'Subtree of Another Tree', note: 'Same subtree-matching idea, checking one specific shape against every subtree instead of finding all repeated shapes.' },
    ],
    judgeSignature: 'public static IList<TreeNode> Solve(TreeNode? root)',
    InputForm: TreeInputForm,
    StateView: FindDuplicateSubtreesStateView,
  },
  {
    id: 'delete-node-in-a-bst',
    name: 'Delete Node in a BST',
    description: 'Delete a node from a binary search tree by key, using recursive search-and-splice with the inorder successor for the two-children case.',
    category: 'Trees',
    pattern: 'Recursive BST Search + Successor Splice',
    timeComplexity: 'O(h)',
    spaceComplexity: 'O(h)',
    complexityNotes: "The search for the target is a standard BST walk, O(h) where h is the tree's height. Finding the inorder successor only ever walks further down the already-found node's right subtree, still bounded by O(h). The recursion stack is also O(h).",
    hints: [
      'This is a BST, so finding the node to delete is just a normal search: go left or right by comparing the key against each node, same as a lookup.',
      "A leaf or a node with only one child is easy to remove — just splice it out by returning its (possibly null) child up to the parent.",
      "A node with two children can't just be unlinked without breaking the tree. Instead, find a value that can safely take its place — the inorder successor (smallest value in the right subtree) works, since everything in the left subtree is still smaller than it and everything else in the right subtree is still larger.",
      "Copy the successor's value into the node being deleted, then recursively delete the successor (by its own value) from the right subtree — it has at most one child, so that second deletion is always the easy case.",
    ],
    relatedProblems: [
      { name: 'Insert into a Binary Search Tree', note: 'The mirror-image operation — same recursive BST-navigation shape, building instead of removing.' },
      { name: 'Validate Binary Search Tree', note: 'Same BST-property reasoning, checking the invariant this problem has to preserve after deleting.' },
      { name: 'Kth Smallest Element in a BST', note: "Same 'smallest value in a subtree' idea this problem uses to find the inorder successor, applied to the whole tree instead of one subtree." },
    ],
    judgeSignature: 'public static TreeNode? Solve(TreeNode? root, int key)',
    InputForm: DeleteNodeInBstInputForm,
    StateView: DeleteNodeInBstStateView,
  },
  {
    id: 'flatten-binary-tree-recursive',
    name: 'Flatten Binary Tree to Linked List (Recursive)',
    description: "Flatten a binary tree into a right-only linked list in preorder order, using a recursive preorder traversal that links nodes as it visits them.",
    category: 'Trees',
    pattern: 'Recursive Preorder Traversal with In-Place Linking',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    complexityNotes: "Every node is visited exactly once, giving O(n) time. The only extra space is the recursion stack, bounded by the tree's height h.",
    hints: [
      "The final shape is exactly a preorder traversal — every node's left pointer becomes null and its right pointer becomes 'whatever comes next in preorder'.",
      "Before you touch a node's children pointers, save the original left and right children — you're about to overwrite them, but you still need to recurse into the real subtrees.",
      "Keep track of the previously-visited node. When you visit a new node, point the previous node's right at this one (and clear its left) — that's the link.",
      "Recurse into the saved left child first, then the saved right child, to keep the traversal in true preorder order.",
    ],
    relatedProblems: [
      { name: 'Flatten Binary Tree to Linked List (Iterative)', note: 'Same result, same traversal order, but using O(1) space via in-place threading instead of the recursion call stack.' },
      { name: 'Binary Tree Preorder Traversal', note: 'The traversal order this problem is built directly on top of.' },
      { name: 'Convert Sorted List to Binary Search Tree', note: 'The inverse direction — building a tree from a list instead of collapsing one into a list.' },
    ],
    judgeSignature: 'public static void Solve(TreeNode? root)',
    InputForm: TreeInputForm,
    StateView: FlattenBinaryTreeRecursiveStateView,
  },
  {
    id: 'flatten-binary-tree-iterative',
    name: 'Flatten Binary Tree to Linked List (Iterative)',
    description: "Flatten a binary tree into a right-only linked list in preorder order, in-place and with no extra memory, by threading each node's right subtree onto its left subtree's rightmost node.",
    category: 'Trees',
    pattern: 'O(1)-Space Threading (No Recursion, No Stack)',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    complexityNotes: "No recursion and no explicit stack — curr just walks forward through the tree, so this uses only a constant handful of pointers. Finding each node's left subtree's rightmost node looks like it could add up to O(n²) in the worst case, but once a subtree is threaded into the chain it's never searched again, so the total cost of every 'find rightmost' walk across the whole run is bounded by the number of edges in the tree — O(n) overall, not O(n²).",
    hints: [
      "Think about the final shape: a right-only chain in preorder order. If curr has no left child, it's already exactly where it needs to be in that chain — just move on.",
      "If curr does have a left child, that whole left subtree needs to slide over to become curr's new right subtree — but curr's *original* right subtree can't just be dropped.",
      "Find the rightmost node of curr's left subtree (walk right pointers until one is null) — that node has no right child yet, which is exactly the free slot curr's original right subtree needs.",
      'Attach the old right subtree there first, then move the left subtree into curr.Right and clear curr.Left — in that order, nothing is ever lost, and no extra memory beyond a couple of pointers is needed.',
    ],
    relatedProblems: [
      { name: 'Flatten Binary Tree to Linked List (Recursive)', note: 'Same result, same traversal order, but via recursion (and its call stack) instead of O(1) space.' },
      { name: 'Morris Inorder Traversal', note: 'The classic O(1)-space tree traversal this same "thread onto the rightmost node" trick is best known from.' },
      { name: 'Binary Tree Preorder Traversal', note: 'The traversal order this problem is built directly on top of.' },
    ],
    judgeSignature: 'public static void Solve(TreeNode? root)',
    InputForm: TreeInputForm,
    StateView: FlattenBinaryTreeIterativeStateView,
  },
  {
    id: 'sorted-list-to-bst',
    name: 'Convert Sorted List to Binary Search Tree',
    description: 'Convert a sorted singly linked list into a height-balanced BST, using the slow/fast pointer technique to find each segment\'s middle.',
    category: 'Trees',
    pattern: 'Slow/Fast Pointers + Recursive Divide-and-Conquer',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(log n)',
    complexityNotes: "Finding a segment's middle with slow/fast pointers costs time proportional to that segment's length, and this happens once per node created across O(log n) levels of recursion, giving O(n log n) total. Only the recursion stack needs extra space, O(log n) for a balanced tree — the list itself is split in place, not copied.",
    hints: [
      "A height-balanced BST needs its middle element as the root, but a singly linked list has no random access to jump straight to it.",
      'Walk two pointers from the start of the segment: slow moves one node at a time, fast moves two. When fast falls off the end, slow is sitting exactly on the middle.',
      "Keep a trailing pointer one step behind slow, so you can sever its `next` link right there — that splits the list into an independent left segment and right segment with no copying.",
      "Recurse on the left segment for the left subtree and the right segment (starting just past the middle) for the right subtree.",
    ],
    relatedProblems: [
      { name: 'Convert Sorted Array to Binary Search Tree', note: 'The same idea with O(1) random access instead of a linked list, so no slow/fast pointer walk is needed.' },
      { name: 'Construct Binary Tree from Preorder and Inorder Traversal', note: 'Another "rebuild a balanced-ish tree from a linear representation" problem, solved with index ranges instead.' },
      { name: 'Linked List Cycle', note: 'The same slow/fast pointer technique, used to detect a cycle instead of finding a middle.' },
      { name: 'Middle of the Linked List', note: 'The slow/fast pointer middle-finding trick on its own, without the tree-building on top.' },
    ],
    judgeSignature: 'public static TreeNode? Solve(ListNode? head)',
    InputForm: SortedListToBstInputForm,
    StateView: SortedListToBstStateView,
  },
  {
    id: 'number-of-provinces',
    name: 'Number of Provinces',
    description: 'Count the number of connected groups of cities from an adjacency matrix, using Union-Find.',
    category: 'Union-Find',
    pattern: 'Union-Find (Disjoint Set Union)',
    timeComplexity: 'O(n² · α(n))',
    spaceComplexity: 'O(n)',
    complexityNotes: "Every pair of cities is checked once, giving O(n²) pair checks. Each Find/Union is nearly O(1) amortized (α is the inverse Ackermann function, effectively constant) thanks to path compression, so the O(n²) matrix scan dominates. Only the parent array is extra space, O(n).",
    hints: [
      'Start with every city as its own province — a parent array where parent[i] = i.',
      "When two cities are directly connected, union their provinces: find each one's root, and if they differ, point one root at the other.",
      "Path compression (making every visited node point straight at the root during Find) keeps the structure flat, so it doesn't matter what order the connections come in.",
      "Track the province count as a running total that decrements by one on every successful union, rather than counting distinct roots at the end.",
    ],
    relatedProblems: [
      { name: 'Redundant Connection', note: 'Same Union-Find mechanics, used to detect the one edge that creates a cycle instead of counting groups.' },
      { name: 'Accounts Merge', note: 'Same disjoint-set idea over email strings instead of plain city indices.' },
      { name: 'Number of Islands', note: 'A different (BFS flood-fill) way to count connected components, here over a grid instead of a matrix.' },
    ],
    judgeSignature: 'public static int Solve(int[][] isConnected)',
    InputForm: NumberOfProvincesInputForm,
    StateView: NumberOfProvincesStateView,
  },
  {
    id: 'redundant-connection',
    name: 'Redundant Connection',
    description: 'Find the one edge that turns a tree into a graph with a cycle, using Union-Find to spot the first edge whose endpoints are already connected.',
    category: 'Union-Find',
    pattern: 'Union-Find (Disjoint Set Union)',
    timeComplexity: 'O(n · α(n))',
    spaceComplexity: 'O(n)',
    complexityNotes: 'Each of the n edges triggers one Find/Union pair, each nearly O(1) amortized thanks to path compression — so the whole pass is effectively linear in the number of edges.',
    hints: [
      "A tree with n nodes always has exactly n-1 edges — this input has n edges, so exactly one is extra and creates a cycle.",
      'Process edges in the given order, unioning each edge\'s two endpoints as you go.',
      "Before unioning, check whether the two endpoints are already in the same set — if they are, this edge connects two nodes that were already reachable from each other, which is exactly what creates a cycle.",
      "The problem guarantees only one such edge exists, and asks for the one that appears last in the input — so the very first edge you find already-connected endpoints on is the answer; stop there.",
    ],
    relatedProblems: [
      { name: 'Number of Provinces', note: 'Same Union-Find mechanics, used to count groups instead of detecting a cycle.' },
      { name: 'Redundant Connection II', note: 'The directed-graph version of this same problem, where a node can also have two parents.' },
      { name: 'Graph Valid Tree', note: 'Checks the same "no cycle, fully connected" property this problem\'s input almost satisfies.' },
    ],
    judgeSignature: 'public static int[] Solve(int[][] edges)',
    InputForm: RedundantConnectionInputForm,
    StateView: RedundantConnectionStateView,
  },
  {
    id: 'accounts-merge',
    name: 'Accounts Merge',
    description: 'Merge accounts that share an email address into one, using Union-Find over email strings instead of plain array indices.',
    category: 'Union-Find',
    pattern: 'Union-Find over Strings',
    timeComplexity: 'O(n log n · α(n))',
    spaceComplexity: 'O(n)',
    complexityNotes: "Every email is unioned at most once per account it appears in, each Find/Union nearly O(1) amortized. Sorting each merged group's emails for the final output is what actually dominates, O(n log n) overall. The parent map and name lookup are O(n) space.",
    hints: [
      "Two accounts belong to the same person exactly when they share at least one email — names alone can't be trusted, since two different people can share a name.",
      'Union-Find works over any hashable key, not just array indices — use each email string itself as the set element, with a Dictionary<string, string> playing the role of the usual int[] parent array.',
      "Within one account, union every email with that account's first email — that's enough to eventually merge every email in the account into one set.",
      "Once every account has been processed, group all emails by their root, and attach the name from any account that used that root — the emails within each group need to be sorted for the expected output format.",
    ],
    relatedProblems: [
      { name: 'Number of Provinces', note: 'The same Union-Find idea over plain integer indices instead of strings.' },
      { name: 'Redundant Connection', note: 'Another Union-Find problem, here detecting a cycle instead of merging groups.' },
      { name: 'Friend Circles', note: "Another name for Number of Provinces — same underlying 'count the groups' problem." },
    ],
    judgeSignature: 'public static IList<IList<string>> Solve(IList<IList<string>> accounts)',
    InputForm: AccountsMergeInputForm,
    StateView: AccountsMergeStateView,
  },
  {
    id: 'number-of-islands-ii',
    name: 'Number of Islands II',
    description: 'Add land to an all-water grid one cell at a time and report the island count after every addition, using Union-Find to merge islands as they touch.',
    category: 'Union-Find',
    pattern: 'Union-Find (Dynamic Connectivity)',
    timeComplexity: 'O(k · α(m·n))',
    spaceComplexity: 'O(m · n)',
    complexityNotes: 'Each of the k added positions does at most four Find/Union pairs (one per neighbor), each nearly O(1) amortized thanks to path compression, so the whole run is effectively linear in the number of positions. The flat parent array over the m × n grid is the only extra space.',
    hints: [
      'Re-counting islands with a full flood fill after every addition would cost O(m·n) per position — there has to be a way to update the count incrementally instead.',
      'Keep a flat parent array over the grid cells (index = row * n + col), with -1 meaning "still water" and parent[i] = i meaning "land, and the root of its own island".',
      'Adding land at a new cell starts a brand-new island, so the count goes up by one — unless that cell is already land, in which case nothing changes.',
      "Then union the new cell with each of its four neighbors that is already land: every union that joins two previously-separate islands decrements the count by one, and a neighbor already in the same island changes nothing.",
    ],
    relatedProblems: [
      { name: 'Number of Islands', note: 'The static version of this problem — count the islands of a fixed grid in one pass, usually with a flood fill instead of Union-Find.' },
      { name: 'Number of Provinces', note: 'The same Union-Find count-the-groups idea over an adjacency matrix instead of a growing grid.' },
      { name: 'Redundant Connection', note: 'Another Union-Find problem, using a failed union to detect a cycle instead of tracking a running component count.' },
    ],
    judgeSignature: 'public static IList<int> Solve(int m, int n, int[][] positions)',
    InputForm: NumberOfIslandsIIInputForm,
    StateView: NumberOfIslandsIIStateView,
  },
  {
    id: 'max-area-of-island-union-find',
    name: 'Max Area of Island (Union-Find)',
    description: 'Find the area of the largest island in a grid by unioning adjacent land cells with Union-Find, tracking each island\'s size at its root.',
    category: 'Union-Find',
    pattern: 'Union-Find (Union by Size)',
    timeComplexity: 'O(m · n · α(m·n))',
    spaceComplexity: 'O(m · n)',
    complexityNotes: 'Each cell is scanned once and does at most two Find/Union pairs (up and left neighbors), each nearly O(1) amortized with path compression and union by size. The parent and size arrays each hold one entry per cell.',
    hints: [
      'An island\'s area is just the size of a connected component — Union-Find can track component sizes directly.',
      'Keep a size array next to the parent array; only the entry at a root is meaningful.',
      'Scanning row by row, a land cell only needs to be unioned with its up and left neighbors — the down and right ones will reach back to it when they are scanned.',
      'When two different roots merge, attach the smaller under the larger and add the sizes; the answer is the largest size any root ever reaches.',
    ],
    relatedProblems: [
      { name: 'Number of Islands', note: 'Counts the components instead of measuring the largest — usually solved with the same grid via flood fill.' },
      { name: 'Number of Islands II', note: 'The same grid Union-Find, but land arrives one position at a time and the island count is reported after each.' },
      { name: 'Making A Large Island', note: 'Builds on component sizes: flip one water cell and sum the distinct neighboring islands\' sizes.' },
    ],
    judgeSignature: 'public static int Solve(int[][] grid)',
    InputForm: IslandsInputForm,
    StateView: MaxAreaOfIslandUnionFindStateView,
  },
  {
    id: 'lru-cache',
    name: 'LRU Cache',
    description: 'Design a fixed-capacity cache that evicts the least-recently-used entry once full, supporting O(1) get and put via a hash map of nodes plus a doubly linked list ordered by recency.',
    category: 'Design',
    pattern: 'Design — Hash Map + Doubly Linked List',
    timeComplexity: 'O(1) per operation',
    spaceComplexity: 'O(capacity)',
    complexityNotes: 'Both get and put only ever touch the hash map entry for their own key plus a constant number of pointer updates around it — no traversal of the cache, so capacity affects only how much space it occupies, never how long an operation takes.',
    hints: [
      'You need O(1) time for both get and put — a plain array, or a structure kept sorted by recency, will not be fast enough.',
      "A hash map alone gives O(1) lookup, but it has no way to tell which key was used least recently without scanning everything.",
      'Pair the hash map with a doubly linked list ordered by recency. The map gives O(1) access to a node; the list lets that exact node be moved to the front, or the node at the back be evicted, in O(1), since you already hold a direct reference to it — no searching required.',
      'Give the list two dummy sentinel nodes, head and tail, so every real node always has a non-null neighbor on both sides. That removes every "is this the first/last node" special case from insert and remove.',
    ],
    relatedProblems: [
      { name: 'LFU Cache', note: 'Adds a second dimension, access frequency, on top of recency — evicting the least-frequently-used entry instead, with ties broken by recency.' },
      { name: 'Design Linked List', note: "The same node/pointer manipulation this cache's internal list is built from, without the hash map or an eviction policy on top." },
      { name: "All O`one Data Structure", note: 'Another O(1)-per-operation design problem pairing a hash map with a linked structure — ordered by count instead of recency.' },
    ],
    judgeSignature:
      'public class LRUCache\n{\n    public LRUCache(int capacity)\n    {\n        // your code here\n    }\n\n    public int Get(int key)\n    {\n        // your code here\n        return -1;\n    }\n\n    public void Put(int key, int value)\n    {\n        // your code here\n    }\n}',
    InputForm: LruCacheInputForm,
    StateView: LruCacheStateView,
  },
  {
    id: 'lfu-cache',
    name: 'LFU Cache',
    description: 'Design a fixed-capacity cache that evicts the least-frequently-used entry once full (ties broken by recency), supporting O(1) get and put via a hash map of nodes plus one doubly linked list per access frequency.',
    category: 'Design',
    pattern: 'Design — Hash Map + Frequency-Bucketed Doubly Linked Lists',
    timeComplexity: 'O(1) amortized per operation',
    spaceComplexity: 'O(capacity)',
    complexityNotes: "Every get/put still only touches its key's own hash map entry plus a constant number of pointer updates and dictionary lookups around it — no traversal, same as LRU Cache. The extra bookkeeping is a second hash map keyed by frequency instead of by key.",
    hints: [
      'Like LRU Cache, you need O(1) get and put — but eviction is no longer just "least recently used": you now also have to track how many times each key has been accessed.',
      "A single recency-ordered list isn't enough anymore. Give every distinct frequency its own list, so each key lives in the list for its current access count.",
      "Within a frequency's list, keep it ordered by recency — exactly like LRU Cache's single list — so when two keys tie on frequency, the one at the back of that list is the correct tie-break eviction victim.",
      "Track the lowest frequency present as its own variable. Since every access only ever increases a key's frequency by exactly one, that minimum can only ever move from f to f+1 — never further — and only when its own list has just emptied out.",
    ],
    relatedProblems: [
      { name: 'LRU Cache', note: "The simpler cousin this one builds on — a single recency-ordered list is exactly what each of this cache's per-frequency lists already is." },
      { name: 'Design Linked List', note: 'The same node/pointer manipulation every per-frequency list here is built from.' },
      { name: 'Top K Frequent Elements', note: 'Another problem organized entirely around grouping by frequency — via buckets there too, instead of a heap or a full sort.' },
    ],
    judgeSignature:
      'public class LFUCache\n{\n    public LFUCache(int capacity)\n    {\n        // your code here\n    }\n\n    public int Get(int key)\n    {\n        // your code here\n        return -1;\n    }\n\n    public void Put(int key, int value)\n    {\n        // your code here\n    }\n}',
    InputForm: LfuCacheInputForm,
    StateView: LfuCacheStateView,
  },
];

export function getAlgorithm(id: string): AlgorithmDefinition | undefined {
  return algorithms.find((algorithm) => algorithm.id === id);
}
