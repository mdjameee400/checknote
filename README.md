<div align="center">

# 📝 CheckNote (Notes Anything)

**A modern, secure, and distraction-free note-taking web application built for seamless thought capture and organization.**

[![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Database%20%26%20Auth-3ECF8E?style=for-the-badge&logo=supabase)](https://supabase.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](./LICENSE)

<br />

| | |
|:---:|:---:|
| ![Hero — Landing Page](./docs/screenshots/hero-home.jpg) | ![Powerful Features Section](./docs/screenshots/features.jpg) |
| *Hero — Landing Page* | *Powerful Features Section* |
| ![Create New Note — Rich Text Editor](./docs/screenshots/note-editor.png) | ![CTA & Footer Section](./docs/screenshots/cta-section.jpg) |
| *Create New Note — Rich Text Editor* | *CTA & Footer Section* |

</div>

---

## 📖 Table of Contents

- [About CheckNote](#-about-checknote)
- [Why CheckNote? (The Problem & Solution)](#-why-checknote-the-problem--solution)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [System Architecture & Database Schema](#-system-architecture--database-schema)
- [Security & Privacy Standards](#-security--privacy-standards)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Database Setup](#database-setup)
  - [Running the App](#running-the-app)
- [Project Structure](#-project-structure)
- [How to Contribute](#-how-to-contribute)
- [Security Policy](#-security-policy)
- [License](#-license)

---

## 🌟 About CheckNote

**CheckNote** (also known as *Notes Anything*) is an intuitive, privacy-centric digital notebook designed to help you capture ideas, organize daily tasks, and write freely without cognitive clutter. 

Many productivity tools today suffer from feature bloat, confusing hierarchies, and intrusive telemetry. CheckNote focuses on what truly matters: providing an elegant, distraction-free environment with instant rich-text formatting, interactive checklists, quick search, and encrypted cloud synchronization across all your devices.

---

## 💡 Why CheckNote? (The Problem & Solution)

### The Problems with Traditional Note-Taking Tools
- **Cognitive Overload:** Complex workspaces and overwhelming menus interrupt your train of thought.
- **Privacy Ambiguity:** Many proprietary note apps scan your notes for advertising or lock your data behind proprietary formats.
- **Sluggish Performance:** Heavy desktop wrappers and slow synchronization mechanisms create friction when you simply want to jot down a quick idea.

### How CheckNote Helps
- **Frictionless Capture:** Open the app and begin typing immediately. Zero friction between thought and text.
- **Rich Yet Simple Formatting:** Enjoy effortless rich-text capabilities—bold, italics, underline, bullet lists, numbered lists, and interactive checkboxes for to-do items.
- **Ironclad Privacy:** Your notes belong exclusively to you. Enforced at the database engine level via PostgreSQL Row Level Security (RLS).
- **Fast Search & Retrieval:** Instantly filter through your archive with real-time title and content indexing.

---

## ✨ Key Features

| Feature | Description |
| :--- | :--- |
| **📝 Rich-Text Editor** | Format your ideas seamlessly with headings, bold text, italics, underlines, bullet points, and dynamic checklists. |
| **🔒 Row-Level Data Isolation** | Every user's notes are guarded by strict database policies (RLS). Cross-account data leakage is impossible by design. |
| **⚡ Real-Time Search** | Type to search across all your saved notes with instant visual feedback. |
| **☁️ Cloud Sync** | Continuous cloud storage powered by Supabase; pick up right where you left off on any browser or device. |
| **🎨 Modern Glassmorphic UI** | Clean dark/light gradient aesthetics with micro-interactions, responsive mobile menus, and accessible UI components. |
| **🔔 Instant Notifications** | Sleek, non-intrusive toast notifications providing real-time feedback for saves, updates, and deletes. |

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** [React 18](https://reactjs.org/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vitejs.dev/) with SWC compiler
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) + `@tailwindcss/typography`
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/) based on [Radix UI](https://www.radix-ui.com/) primitives
- **Icons:** [Lucide React](https://lucide.dev/)
- **State & Routing:** [React Router v6](https://reactrouter.com/) & [TanStack Query v5](https://tanstack.com/query)
- **Toasts & Feedback:** [Sonner](https://sonner.emilkowal.ski/)

### Backend & Infrastructure
- **Database:** [PostgreSQL](https://www.postgresql.org/) managed via [Supabase](https://supabase.com/)
- **Authentication:** Supabase Auth (JWT session management with encrypted storage)
- **Security:** PostgreSQL Row Level Security (RLS) & PL/pgSQL database triggers

---

## 🏛️ System Architecture & Database Schema

The database model follows a clean relational structure enforcing multi-tenant isolation:

```mermaid
erDiagram
    USERS ||--o| PROFILES : "has one"
    USERS ||--o{ NOTES : "owns"

    PROFILES {
        UUID id PK "references auth.users"
        TEXT email
        TEXT full_name
        TEXT avatar_url
        TIMESTAMPTZ created_at
    }

    NOTES {
        UUID id PK "gen_random_uuid()"
        UUID user_id FK "references auth.users"
        TEXT title
        TEXT content
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }
```

### Automated Database Triggers
1. **`on_auth_user_created`**: Automatically provisions a corresponding `public.profiles` row upon new user registration via `auth.users`.
2. **`update_notes_updated_at`**: Automatically touches and updates the `updated_at` timestamp whenever a note record is modified.

---

## 🛡️ Security & Privacy Standards

Security is central to the design of CheckNote:

- **Row Level Security (RLS):** Both `notes` and `profiles` tables have RLS enabled. Users can only perform `SELECT`, `INSERT`, `UPDATE`, and `DELETE` actions against rows where `auth.uid() = user_id`.
- **Credential Segregation:** No private database connection strings or `service_role` keys are ever shipped to the browser.
- **Environment Isolation:** Secrets are isolated inside `.env` files that are strictly excluded from version control via `.gitignore`.
- **Public API Safety:** Public anon keys are safe for client-side transport only because database RLS rules forbid unauthorized access.

---

## 🚀 Getting Started

Follow these step-by-step instructions to get a local copy up and running.

### Prerequisites

Ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (version 18.x or higher)
- [npm](https://www.npmjs.com/) (version 9.x or higher) or [Bun](https://bun.sh/) / [pnpm](https://pnpm.io/)
- A free [Supabase](https://supabase.com/) account

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mdjameee400/checknote.git
   cd checknote
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

### Environment Variables

1. Copy the example environment configuration:
   ```bash
   cp .env.example .env
   ```

2. Open `.env` and fill in your Supabase project credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=your-supabase-anon-key
   VITE_SUPABASE_PROJECT_ID=your-project-id
   ```

> ⚠️ **Important Security Rule:** Never commit your actual `.env` file or private API keys to GitHub or any public repository. Keep your `.env` strictly local.

### Database Setup

Run the SQL migration scripts located in `supabase/migrations/` in your Supabase SQL Editor:

1. Execute `supabase/migrations/20251003090446_d4a5f262-5c8a-40e0-a853-568f77ac6ed4.sql` to create:
   - `profiles` table with RLS
   - `notes` table with RLS
   - Automated triggers for user profile creation and timestamp tracking.

### Running the App

Start the development server:

```bash
npm run dev
```

Open [http://localhost:8080](http://localhost:8080) (or the port specified in your console) in your browser to view the application.

To build for production:

```bash
npm run build
```

---

## 📁 Project Structure

```text
checknote/
├── public/                 # Static assets, favicon, and icons
├── src/
│   ├── components/         # Reusable UI & layout components
│   │   ├── ui/             # shadcn/ui primitive components (Radix)
│   │   ├── Navbar.tsx      # Application navigation bar
│   │   └── RichTextEditor.tsx # Custom WYSIWYG note editor
│   ├── hooks/              # Custom React hooks (toast, mobile detection)
│   ├── integrations/       # External service clients (Supabase)
│   ├── lib/                # Utility helpers (clsx, tailwind-merge)
│   ├── pages/              # Route pages (Home, Dashboard, Auth, About, Contact)
│   ├── App.tsx             # Root application and routing configuration
│   └── main.tsx            # React application entry point
├── supabase/
│   └── migrations/         # PostgreSQL schema and security policies
├── .env.example            # Template for environment configuration
├── .gitignore              # Files excluded from Git version control
├── package.json            # Project dependencies and npm scripts
├── tailwind.config.ts      # Tailwind CSS configuration and themes
├── tsconfig.json           # TypeScript configuration
└── vite.config.ts          # Vite bundler configuration
```

---

## 🤝 How to Contribute

Contributions make the open-source community an incredible place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

### Easy Steps to Contribute

1. **Fork the Repository**
   Click the **Fork** button at the top right of the repository page.

2. **Clone your Fork locally**
   ```bash
   git clone https://github.com/<your-username>/checknote.git
   cd checknote
   ```

3. **Create a Feature Branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

4. **Commit your Changes**
   Make sure your code adheres to TypeScript types and formatting standards:
   ```bash
   npm run lint
   git commit -m "feat: add amazing new feature"
   ```

5. **Push to the Branch**
   ```bash
   git push origin feature/amazing-feature
   ```

6. **Open a Pull Request**
   - Go to your fork on GitHub.
   - Click **Compare & pull request**.
   - Provide a clear description of the improvements or bug fixes made.

### Contribution Guidelines
- Keep pull requests focused on a single responsibility.
- Write clean, self-documenting code with TypeScript typings.
- Do not check in `.env` files, production tokens, or sensitive API keys.

---

## 🔒 Security Policy

We take security seriously. If you discover a potential vulnerability within CheckNote:

1. **Do not** report security issues via public GitHub issues.
2. Please reach out directly to the maintainer via the Contact page or email.
3. Allow reasonable time for the maintainers to investigate and deploy a fix before disclosing any details publicly.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

<div align="center">
  <sub>Built with care for a cleaner, faster writing experience.</sub>
</div>
