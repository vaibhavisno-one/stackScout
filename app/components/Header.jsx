import Link from "next/link";

/**
 * Header Component
 * Minimal navigation bar following developer-first design philosophy.
 * Sticky positioning, dark-first styling with clear hierarchy.
 */
export default function Header() {
    return (
        <header className="sticky top-0 z-40 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm">
            <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
                {/* Logo - Simple text, no gimmicks */}
                <Link
                    href="/"
                    className="text-lg font-semibold tracking-tight text-zinc-100 hover:text-white transition-colors"
                >
                    StackScout
                </Link>

                {/* Primary navigation - minimal, scannable */}
                <div className="flex items-center gap-1 sm:gap-2">
                    <Link
                        href="/explore"
                        className="px-3 py-1.5 text-sm text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50 rounded-md transition-colors"
                    >
                        Explore
                    </Link>
                    <Link
                        href="/submit"
                        className="px-3 py-1.5 text-sm text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50 rounded-md transition-colors"
                    >
                        Submit
                    </Link>
                    <Link
                        href="/about"
                        className="px-3 py-1.5 text-sm text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50 rounded-md transition-colors"
                    >
                        About
                    </Link>

                    {/* Auth button - clear call to action */}
                    <Link
                        href="/auth"
                        className="ml-2 px-3 py-1.5 text-sm font-medium text-zinc-950 bg-zinc-100 hover:bg-white rounded-md transition-colors"
                    >
                        Sign in
                    </Link>
                </div>
            </nav>
        </header>
    );
}
