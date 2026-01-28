import Link from "next/link";

/**
 * Footer Component
 * Simple footer with essential links only. No social clutter or vanity metrics.
 */
export default function Footer() {
    return (
        <footer className="border-t border-zinc-800 bg-zinc-950">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
                <p className="text-sm text-zinc-500">
                    © {new Date().getFullYear()} StackScout. Built for developers.
                </p>
                <div className="flex items-center gap-4">
                    <Link
                        href="/about"
                        className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
                    >
                        About
                    </Link>
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
                    >
                        GitHub
                    </a>
                </div>
            </div>
        </footer>
    );
}
