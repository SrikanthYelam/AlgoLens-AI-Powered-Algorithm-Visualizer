# AlgoLens – AI-Powered LeetCode Visualizer

## What This Project Does

AlgoLens is a full-stack web application that visualizes classic LeetCode-style algorithms step-by-step and uses OpenAI to generate a plain-English explanation for what's happening at each step.

**Backend** (ASP.NET Core Web API, .NET 10): each algorithm is a pure function (`IAlgorithmVisualizer<TInput>`) that captures its own execution as an ordered sequence of steps — an `AlgorithmStep` carries a short mechanical action description, an algorithm-specific state snapshot (e.g. a queue, a stack, a grid, a backtracking path), and the elements touched that step. A single generic endpoint-mapping helper wires each algorithm to its own route. A shared `IStepExplanationService` sends the whole step sequence to an AI provider once per request — using structured JSON output so the response reliably parses into one explanation per step — and degrades gracefully (returns `null` explanations rather than failing the request) if no API key is configured. The AI call itself goes through `Microsoft.Extensions.AI`'s provider-agnostic `IChatClient` abstraction rather than a hardcoded OpenAI SDK call, so switching providers is a one-line DI change (see System Design Decisions below), not a rewrite.

**Frontend** (React + TypeScript + Vite, Tailwind CSS): a generic `StepPlayer` component (play/pause/prev/next/step-slider) drives through the steps returned by the API, rendering each algorithm's own visualization via a small per-algorithm `StateView` component. Every algorithm plugs into one central registry — adding a new one means adding one registry entry plus an `InputForm`/`StateView` pair, with no changes to the player, routing, or API client.

### Screenshots

The UI is a dark-only theme following [`algolens-ui/DESIGN.md`](algolens-ui/DESIGN.md) (Inter for text, JetBrains Mono for code and step values). Every visualizer state — current, comparing, in range, visited, result, discarded — is told apart by a border style, weight or glyph as well as color.

**Home** — every algorithm, grouped by pattern:
![Home page listing the algorithms grouped by pattern](docs/screenshots/home.png)

**Decode Ways** — a 1D DP table: the cell being filled is solid, its source cell is dashed. Step controls, the AI explanation, the "ask a question" box and the live C# source sit around it:
![Decode Ways visualizer showing the dp table mid-run](docs/screenshots/decode-ways.png)

**Edit Distance** — a 2D DP table with the current cell highlighted:
![Edit Distance visualizer showing the 2D DP table](docs/screenshots/edit-distance.png)

**Course Schedule (Kahn's Algorithm)** — a graph problem, drawn as the actual prerequisite graph with each course's in-degree, the queue and the topological order:
![Course Schedule visualizer showing in-degrees, queue and order](docs/screenshots/course-schedule.png)

**LRU Cache** — a "design a class" problem, drawn as the real doubly linked list (HEAD ⇄ nodes ⇄ TAIL) plus its hash map, with moved-to-front and evicted entries called out per step:
![LRU Cache visualizer showing entries from most to least recently used](docs/screenshots/lru-cache.png)

**Try Your Own Solution** — paste a C# solution, run it against the same input, and see an exact-match or matches-ignoring-order result, with the pattern, complexity and hints below:
![Try Your Own Solution panel showing an exact match](docs/screenshots/try-your-own-solution.png)

### Algorithms currently implemented

* Binary Tree Level Order Traversal (BFS)
* Sliding Window Maximum (monotonic deque)
* Longest Continuous Subarray With Absolute Diff Less Than Or Equal To Limit (sliding window with two monotonic deques)
* Largest Rectangle in Histogram (monotonic stack)
* Number of Islands (BFS flood fill over a grid)
* Course Schedule (Kahn's Algorithm) — BFS topological sort over the prerequisite graph
* Course Schedule (DFS Cycle Detection) — same problem, solved by detecting a back edge during DFS
* Reconstruct Itinerary (Hierholzer's algorithm — Eulerian path via postorder DFS)
* Cheapest Flights Within K Stops (Bellman-Ford relaxation limited to k + 1 rounds)
* Number of Ways to Arrive at Destination (Dijkstra's algorithm with shortest-path counting)
* Permutations (backtracking)
* Combinations (backtracking)
* Subsets (backtracking)
* N-Queens (backtracking with constraint checking)
* Letter Combinations of a Phone Number (backtracking)
* Task Scheduler (greedy tick-by-tick simulation)
* Generate Parentheses (backtracking)
* Remove Invalid Parentheses (BFS) — minimal-removal search, level by level
* Remove Invalid Parentheses (DFS/Backtracking) — same problem, solved with a precomputed removal budget
* Longest Common Subsequence (2D dynamic programming, with traceback to recover the actual subsequence)
* Longest Common Subsequence (Space-Optimized) (same DP rolled into a single 1D array; length only)
* Longest Palindromic Subsequence (interval dynamic programming)
* Longest Palindromic Subsequence (Space-Optimized) (same interval DP rolled into a single 1D array)
* Longest Increasing Subsequence (2D dynamic programming over index + previous-index)
* Longest Increasing Subsequence (Binary Search) (O(n log n) sorted tails array, patience sorting)
* Edit Distance (2D dynamic programming over two sequences)
* Longest Palindromic Substring (interval dynamic programming)
* Unique Binary Search Trees (1D dynamic programming over Catalan numbers)
* Decode Ways (1D dynamic programming)
* Meeting Rooms II (greedy min-heap sweep)
* Best Time to Buy and Sell Stock II (two-state cash/hold DP)
* Best Time to Buy and Sell Stock III (at most two trades — buy1/sell1/buy2/sell2 DP)
* Validate Binary Search Tree (recursive DFS with bounds propagation)
* Kth Smallest Element in a BST (iterative inorder traversal)
* Lowest Common Ancestor of a Binary Tree (recursive post-order search)
* Construct Binary Tree from Preorder and Inorder Traversal (recursive divide-and-conquer)
* Recover Binary Search Tree (inorder traversal with swap detection)
* Find Duplicate Subtrees (post-order serialization + hash map)
* Delete Node in a BST (recursive search + inorder-successor splice)
* Flatten Binary Tree to Linked List (Recursive) — recursive preorder traversal with in-place linking
* Flatten Binary Tree to Linked List (Iterative) — same problem, solved in O(1) extra space via in-place "threading" instead of recursion
* Convert Sorted List to Binary Search Tree (slow/fast pointers + recursive divide-and-conquer)
* Number of Provinces (Union-Find / disjoint set union)
* Redundant Connection (Union-Find, detecting the edge that closes a cycle)
* Accounts Merge (Union-Find over email strings instead of plain indices)
* Number of Islands II (Union-Find on a grid, tracking the island count as land is added one cell at a time)
* Max Area of Island (Union-Find with union by size, tracking each island's area at its root)
* String Compression (in-place read/write two pointers, run-length encoding an array)
* Move Zeroes (in-place read/write two pointers, swapping non-zeros forward)
* Container With Most Water (converging two pointers)
* Trapping Rain Water (converging two pointers with running maxima)
* Decode String (a stack of saved frames for nested repeat counts)
* Remove Duplicate Letters (greedy monotonic stack)
* Encode and Decode Strings (length-prefix encoding, decoded with a start pointer and a scan pointer)
* LRU Cache (design — hash map + doubly linked list, O(1) get/put)
* LFU Cache (design — hash map + one doubly linked list per frequency, O(1) amortized get/put)

### AI Explanations

Each step gets a plain-English explanation from OpenAI, such as:

> "-1 and -3 were removed from the deque because 5 is larger and will remain relevant for future windows."

### Try Your Own Solution

The code panel next to each algorithm's animation has a "Try your own solution" button that swaps the read-only source view for an editor: paste a C# implementation of the documented `Solve(...)` method (matching that problem's real LeetCode signature), run it against the same input you just ran above, and compare your output to the canonical answer — with an "exact match" and a "matches ignoring order" indicator, since problems like Permutations don't care what order their solutions come back in. The code runs server-side via in-process Roslyn scripting (`Microsoft.CodeAnalysis.CSharp.Scripting`) with a soft timeout, no external services involved.

**This is not sandboxed** — see Pending Enhancements below before relying on it for anything beyond local, trusted use.

### System Design Decisions

Three backend decisions exist specifically to demonstrate production-facing system design thinking, not because a local demo strictly needs them:

**Provider-agnostic AI integration.** `AiStepExplanationService` depends on `IChatClient` — Microsoft.Extensions.AI's abstraction over chat-completion providers — instead of calling the OpenAI SDK directly. The *only* OpenAI-specific line in the entire backend lives in `Program.cs`, where an `OpenAI.Chat.ChatClient` is wrapped as an `IChatClient` via `.AsIChatClient()` (from the `Microsoft.Extensions.AI.OpenAI` adapter package) and registered in DI. Everything downstream — `AiStepExplanationService`, the caching decorator below, every endpoint — depends only on the interface. Swapping providers (Azure OpenAI, a local Ollama model, another Microsoft.Extensions.AI-compatible provider) means changing that one registration, not rewriting prompt-building, structured-output parsing, or any caller.

**AI explanation caching.** `CachingStepExplanationService` decorates `IStepExplanationService`, sitting in front of the `IChatClient`-backed implementation above. Each step is cached under a SHA-256 hash of `(algorithmId, action, state, highlights)` — not the step number — so two runs that reach the same state (the same default input run twice, or a single step regenerated via "Regenerate explanation" that matches one already explained during a full run) share a cache entry instead of paying for an AI call for text it already generated. A batch request only forwards its cache *misses* upstream and stitches the response back into the original order, so a run that's 90% cached and 10% new content only pays for the 10%. The cache is a bounded `IMemoryCache` (a `SizeLimit` set in `Program.cs`), not an unbounded dictionary — a deliberate choice so it can't grow without limit. Only successful explanations are cached; a failure (including "no API key configured") is retried on the next request rather than permanently pinned as a miss.

**Per-client rate limiting.** The two endpoints that carry real cost are capped independently, using ASP.NET Core's built-in `Microsoft.AspNetCore.RateLimiting` middleware, partitioned by client IP so one caller can't exhaust another's quota:

* `POST .../submit` ("Try Your Own Solution", the judge) — 10 requests/minute. This is the API's most expensive and least-trusted endpoint (it compiles and executes arbitrary submitted C# in-process — see Pending Enhancements below), so it gets the tightest cap.
* `POST /api/algorithms/{id}/explain` (on-demand explanation regeneration) — 30 requests/minute: a direct, billed external call, but not arbitrary code execution.
* `POST /api/algorithms/{id}/ask` (free-form "ask a question about this step") — 20 requests/minute: the same billed-external-call risk profile as `/explain`, kept as its own policy since it's a separate, user-initiated endpoint.

Both use a fixed-window limiter with `QueueLimit: 0`, so an over-limit request is rejected immediately with `429 Too Many Requests`, a `Retry-After` header, and a JSON error body, instead of being queued and left hanging. The plain `/run` endpoints are deliberately left unlimited, since they only execute the app's own trusted, bounded algorithm code.

## Technical Stack

### Backend

* ASP.NET Core Web API (.NET 10; minimal APIs, no controllers)
* xUnit + FluentAssertions
* `Microsoft.Extensions.AI` (provider-agnostic `IChatClient` abstraction) with the `Microsoft.Extensions.AI.OpenAI` adapter and the official `OpenAI` NuGet package as the current backing provider
* `Microsoft.CodeAnalysis.CSharp.Scripting` (Roslyn) for running user-submitted solutions in "Try Your Own Solution"

### Frontend

* React + TypeScript
* Vite
* Tailwind CSS v4
* React Router
* Vitest + React Testing Library

## Repository Structure

```
/src
  AlgoLens.Api      — HTTP layer: endpoints, request/response contracts, the AI explanation service
  AlgoLens.Core     — algorithm implementations + step-capture models (no I/O, no AI dependency)
  AlgoLens.Tests    — xUnit tests against AlgoLens.Core

/algolens-ui        — React + TypeScript + Vite frontend
```

## Running Locally

Prerequisites: the .NET 10 SDK and Node.js. Optionally set `OPENAI_API_KEY` to get AI step explanations — everything else works without it.

From the repo root, install once, then start the API and the UI together:

```bash
npm install
npm run dev
```

The API runs on http://localhost:5119 and the UI on http://localhost:5173. Stopping either process stops both. (You'll also need `npm install` inside `algolens-ui/` the first time.)

### Running with Docker

Prerequisite: Docker (with Compose). From the repo root:

```bash
docker compose up --build
```

This builds and runs both services: the API on http://localhost:5119 and the UI (built and served via nginx) on http://localhost:5173. Set `OPENAI_API_KEY` in your shell (or a `.env` file next to `docker-compose.yml`) before running to enable AI step explanations — everything else works without it. `src/AlgoLens.Api/Dockerfile` and `algolens-ui/Dockerfile` can also be built/run standalone if you only need one service.

## Development Notes

> To ease local development when Vite picks a non-default dev port (e.g., 5174), the API accepts a comma-separated list of allowed dev frontend origins via the DEV_FRONTEND_ORIGINS environment variable. By default this is set to http://localhost:5173. Example:
>
> DEV_FRONTEND_ORIGINS=http://localhost:5173,http://localhost:5174
>
> This avoids CORS failures when the frontend auto-selects another free port.

> Don't commit directly to `main`. If `main` is checked out, create a feature branch first (e.g. `feature/<short-description>` or `fix/<short-description>`) and commit there instead.

## Long-Term Vision

Evolve AlgoLens into an AI-powered interview preparation platform that can:

* Visualize algorithms
* Explain solutions
* Analyze user-submitted code
* Generate hints and walkthroughs
* Act as an interactive algorithm tutor

## Pending Enhancements

* Real sandboxing for user-submitted code in "Try Your Own Solution" (currently in-process Roslyn scripting with a soft timeout — a tight infinite loop still consumes a thread until process restart, and there's no process/container isolation or resource limits — not safe beyond local, trusted use; needs a separate killable process or a container with CPU/memory limits before any public deployment)
* CI/CD pipeline (GitHub Actions) — not yet set up
* Deployment/hosting for both the API and the frontend
* Additional algorithms beyond the current 56
* Visual/UX polish and richer step animations
* The user-submitted-code analysis and interactive-tutor features from the long-term vision above

## Why This Project

Unlike typical CRUD portfolio projects, AlgoLens showcases engineering judgment, algorithm expertise, AI-assisted development workflows, and modern cloud-native software practices in a single repository.
