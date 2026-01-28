import Link from "next/link";

export const metadata = {
    title: "Explore Projects – StackScout",
    description: "Browse open-source projects by tech stack, difficulty, and contribution type.",
};

const MOCK_PROJECTS = [
    {
        slug: "react-query",
        name: "TanStack Query",
        description: "Powerful asynchronous state management for TS/JS, React, Solid, Vue, Svelte and Angular",
        stacks: ["TypeScript", "React"],
        difficulty: "intermediate",
        contributionType: "documentation",
        stars: "38.2k",
    },
    {
        slug: "next-js",
        name: "Next.js",
        description: "The React Framework for the Web",
        stacks: ["TypeScript", "React", "Node.js"],
        difficulty: "advanced",
        contributionType: "bug-fixes",
        stars: "119k",
    },
    {
        slug: "tauri",
        name: "Tauri",
        description: "Build smaller, faster, and more secure desktop applications with a web frontend",
        stacks: ["Rust", "TypeScript"],
        difficulty: "intermediate",
        contributionType: "features",
        stars: "74.5k",
    },
    {
        slug: "fastapi",
        name: "FastAPI",
        description: "High performance, easy to learn, fast to code, ready for production",
        stacks: ["Python"],
        difficulty: "beginner",
        contributionType: "documentation",
        stars: "68.3k",
    },
];

const STACKS = ["All", "TypeScript", "React", "Python", "Rust", "Go", "Node.js"];
const DIFFICULTIES = ["All", "Beginner", "Intermediate", "Advanced"];
const CONTRIBUTION_TYPES = ["All", "Bug Fixes", "Features", "Documentation", "Testing"];

export default function ExplorePage() {
    return (
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
            <header className="mb-8">
                <h1 className="text-2xl font-semibold text-zinc-100">Explore Projects</h1>
                <p className="mt-1 text-zinc-400">Find projects that match your skills and interests</p>
            </header>

            <div className="flex flex-col gap-8 lg:flex-row">
                <aside className="w-full lg:w-64 shrink-0">
                    <div className="sticky top-20 space-y-6">
                        <FilterSection title="Tech Stack">
                            {STACKS.map((stack) => (
                                <FilterOption key={stack} label={stack} name="stack" value={stack.toLowerCase()} />
                            ))}
                        </FilterSection>

                        <FilterSection title="Difficulty">
                            {DIFFICULTIES.map((diff) => (
                                <FilterOption key={diff} label={diff} name="difficulty" value={diff.toLowerCase()} />
                            ))}
                        </FilterSection>

                        <FilterSection title="Looking For">
                            {CONTRIBUTION_TYPES.map((type) => (
                                <FilterOption key={type} label={type} name="type" value={type.toLowerCase().replace(" ", "-")} />
                            ))}
                        </FilterSection>
                    </div>
                </aside>

                <section className="flex-1">
                    <div className="mb-4 flex items-center justify-between">
                        <p className="text-sm text-zinc-500">{MOCK_PROJECTS.length} projects found</p>
                        <select className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-sm text-zinc-300 focus:border-zinc-500 focus:outline-none">
                            <option>Most relevant</option>
                            <option>Recently updated</option>
                            <option>Most stars</option>
                        </select>
                    </div>

                    <div className="space-y-4">
                        {MOCK_PROJECTS.map((project) => (
                            <ProjectCard key={project.slug} project={project} />
                        ))}
                    </div>

                    <div className="mt-8 flex justify-center">
                        <nav className="flex items-center gap-1">
                            <button className="rounded-md px-3 py-1.5 text-sm text-zinc-500 hover:bg-zinc-800 transition-colors">
                                Previous
                            </button>
                            <span className="px-3 py-1.5 text-sm text-zinc-300 bg-zinc-800 rounded-md">1</span>
                            <button className="rounded-md px-3 py-1.5 text-sm text-zinc-500 hover:bg-zinc-800 transition-colors">
                                2
                            </button>
                            <button className="rounded-md px-3 py-1.5 text-sm text-zinc-500 hover:bg-zinc-800 transition-colors">
                                3
                            </button>
                            <button className="rounded-md px-3 py-1.5 text-sm text-zinc-500 hover:bg-zinc-800 transition-colors">
                                Next
                            </button>
                        </nav>
                    </div>
                </section>
            </div>
        </div>
    );
}

function FilterSection({ title, children }) {
    return (
        <div>
            <h3 className="mb-2 text-sm font-medium text-zinc-300">{title}</h3>
            <div className="space-y-1">{children}</div>
        </div>
    );
}

function FilterOption({ label, name, value }) {
    const isAll = value === "all";
    return (
        <label className="flex items-center gap-2 cursor-pointer group">
            <input
                type="radio"
                name={name}
                value={value}
                defaultChecked={isAll}
                className="h-4 w-4 border-zinc-600 bg-zinc-900 text-zinc-100 focus:ring-zinc-500 focus:ring-offset-zinc-950"
            />
            <span className="text-sm text-zinc-400 group-hover:text-zinc-200 transition-colors">{label}</span>
        </label>
    );
}

function ProjectCard({ project }) {
    return (
        <Link
            href={`/projects/${project.slug}`}
            className="block rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 hover:border-zinc-700 hover:bg-zinc-900 transition-colors"
        >
            <h2 className="text-lg font-medium text-zinc-100">{project.name}</h2>
            <p className="mt-1 text-sm text-zinc-400 line-clamp-2">{project.description}</p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
                {project.stacks.map((stack) => (
                    <span
                        key={stack}
                        className="rounded-md bg-zinc-800 px-2 py-0.5 text-xs text-zinc-300"
                    >
                        {stack}
                    </span>
                ))}
                <span className="rounded-md bg-zinc-800/50 px-2 py-0.5 text-xs text-zinc-500">
                    {project.difficulty}
                </span>
                <span className="rounded-md bg-zinc-800/50 px-2 py-0.5 text-xs text-zinc-500">
                    {project.contributionType}
                </span>
                <span className="ml-auto text-xs text-zinc-500">★ {project.stars}</span>
            </div>
        </Link>
    );
}
