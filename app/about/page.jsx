import Link from "next/link";

/**
 * About Page
 * Clear explanation of what StackScout is and is not.
 * Plain language, no marketing tone or fluff.
 */

export const metadata = {
    title: "About – StackScout",
    description: "What StackScout is and what it isn't. A tool for developers, by developers.",
};

export default function AboutPage() {
    return (
        <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
            <article className="prose prose-invert prose-zinc max-w-none">
                <h1 className="text-3xl font-semibold text-zinc-100">About StackScout</h1>

                {/* What it is */}
                <section className="mt-8">
                    <h2 className="text-xl font-medium text-zinc-200">What StackScout Is</h2>
                    <p className="mt-3 text-zinc-400 leading-relaxed">
                        StackScout is a discovery tool for open-source projects. It helps developers
                        find projects that match their skills, interests, and available time.
                    </p>
                    <ul className="mt-4 space-y-2 text-zinc-400">
                        <li className="flex gap-2">
                            <span className="text-zinc-500">→</span>
                            <span>A way to filter projects by tech stack, difficulty, and contribution type</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="text-zinc-500">→</span>
                            <span>Structured project pages that answer "Should I contribute here?"</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="text-zinc-500">→</span>
                            <span>A focused alternative to scrolling through GitHub's Explore page</span>
                        </li>
                    </ul>
                </section>

                {/* What it isn't */}
                <section className="mt-10">
                    <h2 className="text-xl font-medium text-zinc-200">What StackScout Is Not</h2>
                    <p className="mt-3 text-zinc-400 leading-relaxed">
                        We're intentionally not building certain things:
                    </p>
                    <ul className="mt-4 space-y-2 text-zinc-400">
                        <li className="flex gap-2">
                            <span className="text-zinc-500">✗</span>
                            <span>Not a GitHub replacement — we link to GitHub, not replace it</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="text-zinc-500">✗</span>
                            <span>Not a social network — no followers, likes, or activity feeds</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="text-zinc-500">✗</span>
                            <span>Not a marketing platform — no vanity metrics or promotional features</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="text-zinc-500">✗</span>
                            <span>Not gamified — no badges, streaks, or leaderboards</span>
                        </li>
                    </ul>
                </section>

                {/* Philosophy */}
                <section className="mt-10">
                    <h2 className="text-xl font-medium text-zinc-200">Design Philosophy</h2>
                    <p className="mt-3 text-zinc-400 leading-relaxed">
                        StackScout is built for developers who value clarity over flash. The interface
                        is intentionally calm: no gradients for show, no animations unless functional,
                        no dark patterns.
                    </p>
                    <p className="mt-3 text-zinc-400 leading-relaxed">
                        We prioritize scanability and hierarchy. Every element serves a purpose.
                        Information is structured to help you make decisions quickly: Is this project
                        a good fit? What do they need help with? How do I get started?
                    </p>
                </section>

                {/* For maintainers */}
                <section className="mt-10">
                    <h2 className="text-xl font-medium text-zinc-200">For Maintainers</h2>
                    <p className="mt-3 text-zinc-400 leading-relaxed">
                        If you maintain an open-source project, StackScout helps you reach developers
                        who are actively looking to contribute. Instead of marketing your project,
                        you describe what you need help with. Contributors self-select based on fit.
                    </p>
                    <div className="mt-4">
                        <Link
                            href="/submit"
                            className="text-zinc-200 hover:text-white transition-colors"
                        >
                            Submit your project →
                        </Link>
                    </div>
                </section>

                {/* For contributors */}
                <section className="mt-10">
                    <h2 className="text-xl font-medium text-zinc-200">For Contributors</h2>
                    <p className="mt-3 text-zinc-400 leading-relaxed">
                        If you want to contribute to open source but don't know where to start,
                        StackScout removes the friction. Filter by your preferred stack, choose
                        a difficulty level, and find projects that actually need the type of
                        contribution you want to make.
                    </p>
                    <div className="mt-4">
                        <Link
                            href="/explore"
                            className="text-zinc-200 hover:text-white transition-colors"
                        >
                            Explore projects →
                        </Link>
                    </div>
                </section>

                {/* Open source */}
                <section className="mt-10 pt-8 border-t border-zinc-800">
                    <p className="text-zinc-500 text-sm">
                        StackScout is open source.{" "}
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-zinc-400 hover:text-zinc-200 transition-colors"
                        >
                            View the source on GitHub ↗
                        </a>
                    </p>
                </section>
            </article>
        </div>
    );
}
