# StackScout

Discover open-source projects by tech stack, difficulty, and contribution type.

[![License: MIT](https://img.shields.io/badge/License-MIT-zinc.svg)](LICENSE)

## Overview

StackScout is a discovery platform that helps developers find open-source projects worth contributing to. Unlike traditional discovery methods that prioritize popularity metrics, StackScout focuses on matching contributors with projects based on:

- **Tech Stack** – Filter by the technologies you work with
- **Difficulty Level** – Find projects matching your experience
- **Contribution Type** – Discover work that fits your interests (docs, bugs, features, testing)

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/vaibhavisno-one/stackScout.git
cd stackScout

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Production Build

```bash
npm run build
npm start
```

## Tech Stack

| Category   | Technology           |
|------------|---------------------|
| Framework  | Next.js (App Router) |
| Styling    | Tailwind CSS         |
| Auth       | GitHub OAuth (planned) |
| Language   | JavaScript/JSX       |

## Project Structure

```
app/
├── page.js                    # Home page
├── layout.js                  # Root layout
├── globals.css                # Global styles
├── components/
│   ├── Header.jsx             # Navigation header
│   └── Footer.jsx             # Site footer
├── explore/
│   └── page.jsx               # Project discovery
├── projects/
│   └── [slug]/
│       └── page.jsx           # Project detail
├── submit/
│   └── page.jsx               # Project submission
├── u/
│   └── [username]/
│       └── page.jsx           # Contributor profile
├── maintainer/
│   └── [username]/
│       └── page.jsx           # Maintainer profile
├── auth/
│   └── page.jsx               # Authentication
└── about/
    └── page.jsx               # About page
```

## Features

### For Contributors

- Browse projects by tech stack, difficulty, and contribution type
- View structured project pages with setup instructions
- Find projects actively seeking specific types of contributions

### For Maintainers

- Submit projects with clear contribution requirements
- Describe what help you need, not market your project
- Connect with contributors who match your needs

## Design Principles

- **Clarity over flash** – Clean, functional interface
- **Signal over noise** – Structured information, no vanity metrics
- **Developer-first** – Built for people who build software

## Contributing

Contributions welcome. Focus areas:

- UX and information architecture
- Discovery and filtering improvements
- Accessibility and performance

## License

MIT