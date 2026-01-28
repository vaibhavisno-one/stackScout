/**
 * Submit Project Page
 * Simple form focused on contribution clarity, not promotion.
 * Collects: name, GitHub URL, tech stack, difficulty, contribution needs.
 */

export const metadata = {
    title: "Submit Project – StackScout",
    description: "Submit your open-source project to help contributors discover it.",
};

const STACK_OPTIONS = [
    "JavaScript", "TypeScript", "Python", "Go", "Rust", "Java",
    "C++", "Ruby", "PHP", "Swift", "Kotlin", "Other"
];

const DIFFICULTY_OPTIONS = [
    { value: "beginner", label: "Beginner", description: "Good first issues, clear docs" },
    { value: "intermediate", label: "Intermediate", description: "Some domain knowledge needed" },
    { value: "advanced", label: "Advanced", description: "Deep expertise required" },
];

const CONTRIBUTION_TYPES = [
    { value: "bug-fixes", label: "Bug Fixes" },
    { value: "features", label: "New Features" },
    { value: "documentation", label: "Documentation" },
    { value: "testing", label: "Testing" },
    { value: "design", label: "Design/UX" },
    { value: "devops", label: "DevOps/Infrastructure" },
];

export default function SubmitPage() {
    return (
        <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
            <header className="mb-8">
                <h1 className="text-2xl font-semibold text-zinc-100">Submit a Project</h1>
                <p className="mt-2 text-zinc-400">
                    Help contributors find your project. Focus on what they need to know to start contributing.
                </p>
            </header>

            <form className="space-y-8">
                {/* Basic info section */}
                <section className="space-y-4">
                    <h2 className="text-lg font-medium text-zinc-200">Project Info</h2>

                    {/* Project name */}
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-1.5">
                            Project Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            placeholder="e.g., My Awesome Library"
                            className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100 placeholder-zinc-500 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                        />
                    </div>

                    {/* GitHub URL */}
                    <div>
                        <label htmlFor="github_url" className="block text-sm font-medium text-zinc-300 mb-1.5">
                            GitHub Repository URL
                        </label>
                        <input
                            type="url"
                            id="github_url"
                            name="github_url"
                            required
                            placeholder="https://github.com/username/repo"
                            className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100 placeholder-zinc-500 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500"
                        />
                    </div>

                    {/* Short description */}
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-zinc-300 mb-1.5">
                            Short Description
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            rows={3}
                            required
                            placeholder="What does your project do? (1-2 sentences)"
                            className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100 placeholder-zinc-500 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 resize-none"
                        />
                    </div>
                </section>

                {/* Tech stack section */}
                <section className="space-y-4">
                    <h2 className="text-lg font-medium text-zinc-200">Tech Stack</h2>
                    <p className="text-sm text-zinc-400">Select all that apply</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {STACK_OPTIONS.map((stack) => (
                            <label
                                key={stack}
                                className="flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900/50 px-3 py-2 cursor-pointer hover:border-zinc-700 transition-colors"
                            >
                                <input
                                    type="checkbox"
                                    name="stacks"
                                    value={stack.toLowerCase()}
                                    className="h-4 w-4 rounded border-zinc-600 bg-zinc-900 text-zinc-100 focus:ring-zinc-500 focus:ring-offset-zinc-950"
                                />
                                <span className="text-sm text-zinc-300">{stack}</span>
                            </label>
                        ))}
                    </div>
                </section>

                {/* Difficulty section */}
                <section className="space-y-4">
                    <h2 className="text-lg font-medium text-zinc-200">Contributor Difficulty</h2>
                    <p className="text-sm text-zinc-400">How experienced should contributors be?</p>
                    <div className="space-y-2">
                        {DIFFICULTY_OPTIONS.map((option) => (
                            <label
                                key={option.value}
                                className="flex items-start gap-3 rounded-md border border-zinc-800 bg-zinc-900/50 p-3 cursor-pointer hover:border-zinc-700 transition-colors"
                            >
                                <input
                                    type="radio"
                                    name="difficulty"
                                    value={option.value}
                                    className="mt-0.5 h-4 w-4 border-zinc-600 bg-zinc-900 text-zinc-100 focus:ring-zinc-500 focus:ring-offset-zinc-950"
                                />
                                <div>
                                    <span className="text-sm font-medium text-zinc-200">{option.label}</span>
                                    <p className="text-xs text-zinc-500">{option.description}</p>
                                </div>
                            </label>
                        ))}
                    </div>
                </section>

                {/* Contribution needs section - key differentiator */}
                <section className="space-y-4">
                    <h2 className="text-lg font-medium text-zinc-200">What Do You Need Help With?</h2>
                    <p className="text-sm text-zinc-400">This helps contributors find work that matches their skills</p>
                    <div className="grid grid-cols-2 gap-2">
                        {CONTRIBUTION_TYPES.map((type) => (
                            <label
                                key={type.value}
                                className="flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900/50 px-3 py-2 cursor-pointer hover:border-zinc-700 transition-colors"
                            >
                                <input
                                    type="checkbox"
                                    name="contribution_types"
                                    value={type.value}
                                    className="h-4 w-4 rounded border-zinc-600 bg-zinc-900 text-zinc-100 focus:ring-zinc-500 focus:ring-offset-zinc-950"
                                />
                                <span className="text-sm text-zinc-300">{type.label}</span>
                            </label>
                        ))}
                    </div>

                    {/* Specific needs textarea */}
                    <div>
                        <label htmlFor="specific_needs" className="block text-sm font-medium text-zinc-300 mb-1.5">
                            Specific Contribution Needs (Optional)
                        </label>
                        <textarea
                            id="specific_needs"
                            name="specific_needs"
                            rows={4}
                            placeholder="e.g., 'We need help writing tests for the authentication module' or 'Looking for someone to improve our API documentation'"
                            className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100 placeholder-zinc-500 focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 resize-none"
                        />
                    </div>
                </section>

                {/* Submit button */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800">
                    <button
                        type="button"
                        className="px-4 py-2 text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="rounded-md bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-white transition-colors"
                    >
                        Submit Project
                    </button>
                </div>
            </form>
        </div>
    );
}
