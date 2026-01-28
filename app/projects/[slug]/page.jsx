import Link from "next/link";

/**
 * Project Detail Page
 * Structured alternative to a README. Answers: "Should I contribute here?"
 * Sections: Overview, Tech Stack, Setup, Contribution Needs, GitHub Link.
 */

export async function generateMetadata({ params }) {
    const { slug } = await params;
    // In production, fetch project data here
    return {
        title: `${slug} – StackScout`,
        description: `Project details and contribution guide for ${slug}`,
    };
}

// Placeholder project data - would come from API
const MOCK_PROJECT = {
    name: "TanStack Query",
    description: "Powerful asynchronous state management for TS/JS, React, Solid, Vue, Svelte and Angular",
    longDescription: "TanStack Query (FKA React Query) is often described as the missing data-fetching library for web applications, but in more technical terms, it makes fetching, caching, synchronizing and updating server state in your web applications a breeze.",
    githubUrl: "https://github.com/TanStack/query",
    stacks: ["TypeScript", "React", "Solid", "Vue", "Svelte"],
    difficulty: "Intermediate",
    maintainer: "tannerlinsley",
    stars: "38.2k",
    lastUpdated: "2 days ago",
    license: "MIT",
    setupInstructions: [
        "Clone the repository: git clone https://github.com/TanStack/query.git",
        "Install dependencies: pnpm install",
        "Run the development server: pnpm dev",
        "Run tests: pnpm test",
    ],
    contributionNeeds: [
        { type: "Documentation", priority: "high", description: "Improve examples for Vue and Svelte integrations" },
        { type: "Bug Fixes", priority: "medium", description: "Fix React 19 compatibility issues" },
        { type: "Testing", priority: "medium", description: "Add E2E tests for SSR scenarios" },
    ],
    goodFirstIssues: 12,
};

export default async function ProjectPage({ params }) {
    const { slug } = await params;
    const project = MOCK_PROJECT; // In production: fetch from API using slug

    return (
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
            {/* Breadcrumb navigation */}
            <nav className="mb-6 text-sm text-zinc-500">
                <Link href="/explore" className="hover:text-zinc-300 transition-colors">
                    Explore
                </Link>
                <span className="mx-2">/</span>
                <span className="text-zinc-300">{project.name}</span>
            </nav>

            {/* Project header */}
            <header className="mb-8 border-b border-zinc-800 pb-8">
                <h1 className="text-3xl font-semibold text-zinc-100">{project.name}</h1>
                <p className="mt-2 text-lg text-zinc-400">{project.description}</p>

                {/* Quick stats - non-vanity, factual info */}
                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-zinc-500">
                    <span>★ {project.stars}</span>
                    <span>•</span>
                    <span>{project.license}</span>
                    <span>•</span>
                    <span>Updated {project.lastUpdated}</span>
                    <span>•</span>
                    <Link
                        href={`/maintainer/${project.maintainer}`}
                        className="text-zinc-400 hover:text-zinc-200 transition-colors"
                    >
                        @{project.maintainer}
                    </Link>
                </div>

                {/* Primary action */}
                <div className="mt-6 flex flex-wrap gap-3">
                    <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-white transition-colors"
                    >
                        View on GitHub
                        <span aria-hidden="true">↗</span>
                    </a>
                    <a
                        href={`${project.githubUrl}/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-300 hover:border-zinc-500 hover:text-zinc-100 transition-colors"
                    >
                        {project.goodFirstIssues} Good First Issues
                    </a>
                </div>
            </header>

            {/* Main content grid */}
            <div className="grid gap-8 lg:grid-cols-3">
                {/* Main content - 2 columns */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Overview section */}
                    <section>
                        <h2 className="text-lg font-medium text-zinc-100 mb-3">Overview</h2>
                        <p className="text-zinc-400 leading-relaxed">{project.longDescription}</p>
                    </section>

                    {/* Contribution needs section - key value prop of StackScout */}
                    <section>
                        <h2 className="text-lg font-medium text-zinc-100 mb-3">What They Need Help With</h2>
                        <div className="space-y-3">
                            {project.contributionNeeds.map((need, index) => (
                                <div
                                    key={index}
                                    className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4"
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm font-medium text-zinc-200">{need.type}</span>
                                        <PriorityBadge priority={need.priority} />
                                    </div>
                                    <p className="mt-1 text-sm text-zinc-400">{need.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Setup instructions */}
                    <section>
                        <h2 className="text-lg font-medium text-zinc-100 mb-3">Getting Started</h2>
                        <ol className="space-y-2">
                            {project.setupInstructions.map((step, index) => (
                                <li key={index} className="flex gap-3">
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-xs text-zinc-400">
                                        {index + 1}
                                    </span>
                                    <code className="text-sm text-zinc-300 font-mono">{step}</code>
                                </li>
                            ))}
                        </ol>
                    </section>
                </div>

                {/* Sidebar - 1 column */}
                <aside className="space-y-6">
                    {/* Tech stack */}
                    <section className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
                        <h3 className="text-sm font-medium text-zinc-300 mb-3">Tech Stack</h3>
                        <div className="flex flex-wrap gap-2">
                            {project.stacks.map((stack) => (
                                <Link
                                    key={stack}
                                    href={`/explore?stack=${stack.toLowerCase()}`}
                                    className="rounded-md bg-zinc-800 px-2.5 py-1 text-sm text-zinc-300 hover:bg-zinc-700 transition-colors"
                                >
                                    {stack}
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* Difficulty */}
                    <section className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
                        <h3 className="text-sm font-medium text-zinc-300 mb-2">Difficulty</h3>
                        <p className="text-zinc-400">{project.difficulty}</p>
                    </section>

                    {/* Quick links */}
                    <section className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
                        <h3 className="text-sm font-medium text-zinc-300 mb-3">Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <a
                                    href={`${project.githubUrl}/issues`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
                                >
                                    Issues ↗
                                </a>
                            </li>
                            <li>
                                <a
                                    href={`${project.githubUrl}/pulls`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
                                >
                                    Pull Requests ↗
                                </a>
                            </li>
                            <li>
                                <a
                                    href={`${project.githubUrl}/blob/main/CONTRIBUTING.md`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
                                >
                                    Contributing Guide ↗
                                </a>
                            </li>
                        </ul>
                    </section>
                </aside>
            </div>
        </div>
    );
}

function PriorityBadge({ priority }) {
    const styles = {
        high: "bg-amber-900/50 text-amber-400 border-amber-800",
        medium: "bg-zinc-800 text-zinc-400 border-zinc-700",
        low: "bg-zinc-800/50 text-zinc-500 border-zinc-700/50",
    };

    return (
        <span className={`rounded px-1.5 py-0.5 text-xs border ${styles[priority]}`}>
            {priority}
        </span>
    );
}
