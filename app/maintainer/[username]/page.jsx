import Link from "next/link";

/**
 * Maintainer Profile Page
 * Shows projects maintained and responsiveness signals.
 * Non-gamified metrics: response time, contribution guidelines quality.
 */

export async function generateMetadata({ params }) {
    const { username } = await params;
    return {
        title: `@${username} (Maintainer) – StackScout`,
        description: `Maintainer profile for ${username}`,
    };
}

// Mock maintainer data
const MOCK_MAINTAINER = {
    username: "tannerlinsley",
    name: "Tanner Linsley",
    bio: "Creating tools that make developers more productive.",
    location: "Utah, USA",
    githubUrl: "https://github.com/tannerlinsley",
    projects: [
        {
            slug: "react-query",
            name: "TanStack Query",
            description: "Powerful asynchronous state management",
            stars: "38.2k",
        },
        {
            slug: "react-table",
            name: "TanStack Table",
            description: "Headless UI for building tables & datagrids",
            stars: "22.8k",
        },
        {
            slug: "react-router",
            name: "TanStack Router",
            description: "Type-safe routing for React",
            stars: "6.2k",
        },
    ],
    // Non-gamified responsiveness signals
    signals: {
        avgResponseTime: "< 48 hours",
        hasContributingGuide: true,
        hasCodeOfConduct: true,
        issueTemplates: true,
        activelyMaintained: true,
    },
    contactPreference: "GitHub Issues preferred. Please check existing issues before opening new ones.",
};

export default async function MaintainerProfile({ params }) {
    const { username } = await params;
    const maintainer = MOCK_MAINTAINER; // In production: fetch from API

    return (
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
            {/* Profile header */}
            <header className="mb-8 pb-8 border-b border-zinc-800">
                <div className="flex items-start gap-6">
                    {/* Avatar placeholder */}
                    <div className="h-20 w-20 shrink-0 rounded-full bg-zinc-800 flex items-center justify-center">
                        <span className="text-2xl text-zinc-500">
                            {maintainer.name.charAt(0)}
                        </span>
                    </div>

                    <div className="flex-1">
                        <div className="flex items-center gap-2">
                            <h1 className="text-2xl font-semibold text-zinc-100">{maintainer.name}</h1>
                            <span className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400">
                                Maintainer
                            </span>
                        </div>
                        <p className="text-zinc-400">@{username}</p>
                        {maintainer.bio && (
                            <p className="mt-2 text-zinc-400">{maintainer.bio}</p>
                        )}

                        {/* Quick info */}
                        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-zinc-500">
                            {maintainer.location && <span>{maintainer.location}</span>}
                            <a
                                href={maintainer.githubUrl}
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

            {/* Projects maintained */}
            <section className="mb-8">
                <h2 className="text-lg font-medium text-zinc-100 mb-4">Projects Maintained</h2>
                <div className="space-y-3">
                    {maintainer.projects.map((project) => (
                        <Link
                            key={project.slug}
                            href={`/projects/${project.slug}`}
                            className="block rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 hover:border-zinc-700 hover:bg-zinc-900 transition-colors"
                        >
                            <div className="flex items-center justify-between">
                                <h3 className="font-medium text-zinc-100">{project.name}</h3>
                                <span className="text-sm text-zinc-500">★ {project.stars}</span>
                            </div>
                            <p className="mt-1 text-sm text-zinc-400">{project.description}</p>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Responsiveness signals - non-gamified, factual */}
            <section className="mb-8">
                <h2 className="text-lg font-medium text-zinc-100 mb-4">Contributor Experience</h2>
                <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <SignalItem
                            label="Avg. Response Time"
                            value={maintainer.signals.avgResponseTime}
                        />
                        <SignalItem
                            label="Contributing Guide"
                            value={maintainer.signals.hasContributingGuide}
                            isBoolean
                        />
                        <SignalItem
                            label="Code of Conduct"
                            value={maintainer.signals.hasCodeOfConduct}
                            isBoolean
                        />
                        <SignalItem
                            label="Issue Templates"
                            value={maintainer.signals.issueTemplates}
                            isBoolean
                        />
                    </div>
                </div>
            </section>

            {/* Contact preference */}
            <section>
                <h2 className="text-lg font-medium text-zinc-100 mb-4">Contact Preference</h2>
                <p className="text-zinc-400 text-sm">{maintainer.contactPreference}</p>
            </section>
        </div>
    );
}

function SignalItem({ label, value, isBoolean = false }) {
    return (
        <div>
            <p className="text-sm text-zinc-500">{label}</p>
            {isBoolean ? (
                <p className="text-sm text-zinc-300">
                    {value ? (
                        <span className="text-emerald-400">✓ Yes</span>
                    ) : (
                        <span className="text-zinc-500">✗ No</span>
                    )}
                </p>
            ) : (
                <p className="text-sm text-zinc-300">{value}</p>
            )}
        </div>
    );
}
