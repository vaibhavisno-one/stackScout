import Link from "next/link";

/**
 * Home Page
 * Single value proposition + search-based discovery.
 * Minimal layout following Linear/Vercel dashboard aesthetic.
 */

// Quick filter stacks - most popular for discovery
const POPULAR_STACKS = [
  { name: "React", slug: "react" },
  { name: "Python", slug: "python" },
  { name: "TypeScript", slug: "typescript" },
  { name: "Go", slug: "go" },
  { name: "Rust", slug: "rust" },
  { name: "Node.js", slug: "nodejs" },
];

export default function Home() {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center px-4">
      {/* Hero section - focused, no gimmicks */}
      <section className="w-full max-w-2xl text-center">
        {/* Value proposition - single line, scannable */}
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
          Find open-source projects worth contributing to
        </h1>
        <p className="mt-4 text-lg text-zinc-400">
          Discover by tech stack, difficulty, and contribution type.
          <br className="hidden sm:block" />
          No clutter, no friction.
        </p>

        {/* Primary interaction: Search input */}
        <div className="mt-8">
          <form action="/explore" method="get" className="relative">
            <input
              type="text"
              name="q"
              placeholder="Search projects, stacks, or keywords..."
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-zinc-100 placeholder-zinc-500 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md bg-zinc-100 px-4 py-1.5 text-sm font-medium text-zinc-900 hover:bg-white transition-colors"
            >
              Search
            </button>
          </form>
        </div>

        {/* Quick stack filters - fast discovery */}
        <div className="mt-6">
          <p className="text-sm text-zinc-500 mb-3">Popular stacks</p>
          <div className="flex flex-wrap justify-center gap-2">
            {POPULAR_STACKS.map((stack) => (
              <Link
                key={stack.slug}
                href={`/explore?stack=${stack.slug}`}
                className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-sm text-zinc-300 hover:border-zinc-500 hover:text-zinc-100 transition-colors"
              >
                {stack.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Secondary action */}
        <div className="mt-12">
          <Link
            href="/explore"
            className="text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            Browse all projects →
          </Link>
        </div>
      </section>
    </div>
  );
}
