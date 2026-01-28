import Link from "next/link";

/**
 * Contributor Profile Page
 * Shows preferred stacks and contribution intent.
 * No social metrics (followers, likes) - focus on utility.
 */

export async function generateMetadata({ params }) {
    const { username } = await params;
    return {
        title: `@${username} – StackScout`,
        description: `Contributor profile for ${username}`,
    };
}

// Mock contributor data
const MOCK_CONTRIBUTOR = {
    username: "devjane",
    name: "Jane Developer",
    bio: "Full-stack developer passionate about developer tools and open source.",
    location: "San Francisco, CA",
    githubUrl: "https://github.com/devjane",
    preferredStacks: ["TypeScript", "React", "Node.js", "Go"],
    contributionIntent: {
        lookingFor: ["Documentation", "Bug Fixes", "Code Review"],
        availability: "weekends",
        experience: "3+ years",
    },
    recentContributions: [
        { project: "TanStack Query", type: "Documentation", date: "2 weeks ago" },
        { project: "Next.js", type: "Bug Fix", date: "1 month ago" },
        { project: "Tauri", type: "Feature", date: "2 months ago" },
    ],
};

export default async function ContributorProfile({ params }) {
    const { username } = await params;
    const contributor = MOCK_CONTRIBUTOR; // In production: fetch from API

    return (
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
            {/* Profile header */}
            <header className="mb-8 pb-8 border-b border-zinc-800">
                <div className="flex items-start gap-6">
                    {/* Avatar placeholder */}
                    <div className="h-20 w-20 shrink-0 rounded-full bg-zinc-800 flex items-center justify-center">
                        <span className="text-2xl text-zinc-500">
                            {contributor.name.charAt(0)}
                        </span>
                    </div>

                    <div className="flex-1">
                        <h1 className="text-2xl font-semibold text-zinc-100">{contributor.name}</h1>
                        <p className="text-zinc-400">@{username}</p>
                        {contributor.bio && (
                            <p className="mt-2 text-zinc-400">{contributor.bio}</p>
                        )}

                        {/* Quick info */}
                        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-zinc-500">
                            {contributor.location && <span>{contributor.location}</span>}
                            <a
                                href={contributor.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-zinc-300 transition-colors"
                            >
                                GitHub ↗
                            </a>
                        </div>
                    </div>
                </div>
            </header>

            <div className="grid gap-8 lg:grid-cols-2">
                {/* Preferred stacks */}
                <section>
                    <h2 className="text-lg font-medium text-zinc-100 mb-4">Preferred Stacks</h2>
                    <div className="flex flex-wrap gap-2">
                        {contributor.preferredStacks.map((stack) => (
                            <Link
                                key={stack}
                                href={`/explore?stack=${stack.toLowerCase()}`}
                                className="rounded-md bg-zinc-800 px-3 py-1.5 text-sm text-zinc-300 hover:bg-zinc-700 transition-colors"
                            >
                                {stack}
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Contribution intent */}
                <section>
                    <h2 className="text-lg font-medium text-zinc-100 mb-4">Contribution Intent</h2>
                    <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 space-y-3">
                        <div>
                            <p className="text-sm text-zinc-500">Looking for</p>
                            <div className="mt-1 flex flex-wrap gap-1.5">
                                {contributor.contributionIntent.lookingFor.map((type) => (
                                    <span
                                        key={type}
                                        className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-300"
                                    >
                                        {type}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div>
                            <p className="text-sm text-zinc-500">Availability</p>
                            <p className="text-sm text-zinc-300 capitalize">
                                {contributor.contributionIntent.availability}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-zinc-500">Experience</p>
                            <p className="text-sm text-zinc-300">
                                {contributor.contributionIntent.experience}
                            </p>
                        </div>
                    </div>
                </section>
            </div>

            {/* Recent contributions - factual, not gamified */}
            <section className="mt-8">
                <h2 className="text-lg font-medium text-zinc-100 mb-4">Recent Contributions</h2>
                <div className="space-y-2">
                    {contributor.recentContributions.map((contribution, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3"
                        >
                            <div>
                                <span className="text-zinc-200">{contribution.project}</span>
                                <span className="mx-2 text-zinc-600">•</span>
                                <span className="text-sm text-zinc-400">{contribution.type}</span>
                            </div>
                            <span className="text-sm text-zinc-500">{contribution.date}</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
