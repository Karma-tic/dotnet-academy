# Karmatix .NET Academy

> **"Learn .NET the clear way."**  
> A commercial-grade educational platform engineered by [Karmatix](https://karmatix.in) for aspiring developers and enterprise e
> ngineers.

[![CI Quality Gate](https://github.com/Karma-tic/dotnet-academy/actions/workflows/ci.yml/badge.svg)](https://github.com/Karma-tic/dotnet-academy/actions/workflows/ci.yml)
[![Verified on .NET 10 LTS](https://img.shields.io/badge/.NET-10.0%20LTS-512BD4?logo=dotnet)](https://dotnet.microsoft.com/)
[![C# 14](https://img.shields.io/badge/C%23-14.0-239120?logo=csharp)](https://learn.microsoft.com/dotnet/csharp/)
[![License: MIT](https://img.shields.io/badge/License-MIT%20(Code)-blue.svg)](LICENSE)
[![Zero Trackers](https://img.shields.io/badge/Privacy-Zero%20Trackers%20(DPDP%20Act)-success)](https://learn.karmatix.in/#/privacy)

---

## 🎯 Educational Mission & Quality Standards
Karmatix .NET Academy was engineered with a strict **zero-defect standard**:
- **Compilable Samples First**: Every code snippet in every lesson corresponds directly to a compilable project under `/samples` built with `dotnet build -warnaserror`.
- **Zero Hallucination / Verified Only**: Verified against official Microsoft .NET 10 LTS specifications.
- **Client-Side Sovereignty**: 100% static architecture. Zero third-party trackers. All progress, quiz scores, bookmarks, notes, and certificates live exclusively in the learner's browser storage (DPDP Act compliant).

---

## 🏗️ Architecture & Tech Stack

| Component | Technology | Rationale |
| --- | --- | --- |
| **Curriculum Target** | .NET 10 (Active LTS) & C# 14 | 3-year enterprise support window (Nov 2025 – Nov 2028). |
| **Sample Projects** | .NET 10 Solution (`/samples`) | 16 projects compiling with `TreatWarningsAsErrors=true`. |
| **Web Platform** | React 19 + TypeScript + Tailwind CSS | Rich client-side interactivity (quizzes, timed mock exams, browser PDF certificates) with 100% static hosting on GitHub Pages. |
| **Search Engine** | In-Memory Client-side Index | Instant Ctrl+K search across lessons, glossary, interview Q&A, and cheat sheets. |
| **CI/CD** | GitHub Actions (`ci.yml`, `deploy.yml`) | Multi-job quality pipeline gating deployment on build, test, and type-check passes. |

---

## 🚀 Local Development Quickstart

### 1. Prerequisites
- **.NET 10 SDK** (v10.0.400 or newer): [Download official SDK](https://dotnet.microsoft.com/download)
- **Node.js 24+** & npm: [Download Node.js](https://nodejs.org/)

### 2. Building & Testing Sample C# Code
```bash
# Clone the repository
git clone https://github.com/Karma-tic/dotnet-academy.git
cd dotnet-academy

# Restore and build all sample projects with strict warnings as errors
cd samples
dotnet restore
dotnet build -warnaserror

# Run all unit tests
dotnet test
```

### 3. Running the Web Platform
```bash
cd ../site
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📚 Course Structure

The course teaches **.NET as a platform**, not just C# syntax. Display order is defined in `site/src/content/lessons/structure.ts`; lessons keep their slugs so saved progress keeps working.

| Part | Title | Focus |
| --- | --- | --- |
| 1 | Meet .NET | What .NET is, .NET vs Java, Node.js, Go and Python, roles and industries |
| 2 | How .NET Works Under the Hood | CLR, JIT and tiered compilation, GC, Native AOT, async and the thread pool |
| 3 | The Toolchain and Project Anatomy | SDK vs runtime, dotnet CLI, solutions, .csproj, NuGet, global.json, LTS vs STS |
| 4 | Just Enough C# to Read .NET Code | Types and nullability, pattern matching, collections, classes, interfaces, LINQ |
| 5 | Data and Databases | SQL and ADO.NET, connection pooling, EF Core and migrations, choosing a database |
| 6 | Web Backends with ASP.NET Core | Kestrel and middleware, DI lifetimes, minimal APIs and ProblemDetails, auth and JWT |
| 7 | Architecture and Quality | Clean Architecture, unit and integration testing |
| 8 | Shipping and Running in Production | Docker, CI/CD, hosting and configuration, observability and health checks |
| 9 | Beyond the Web | WinForms, WPF, .NET MAUI and Blazor trade-offs |
| 10 | Capstone Projects | Console tool, Student API, containerised production API |
| Optional | Exam and Interview Track | Interview roadmap, plus the Career Hub (33 Q&As, 52 coding problems, 6 mock tests) and Daily Practice |

Every core lesson includes: goal, simple explanation, analogy, **how it works under the hood**, **where you meet it at work**, **when to use it and when not to**, code as an illustration, common traps, a **hands-on task on the real platform** (dotnet CLI, dotnet-counters, Docker, EF Core tools, CI), an optional coding drill, a quiz with a scenario question, and an optional exam and interview note.

---

## 🔄 How to Add a New Lesson
1. Create a compilable sample under `/samples` proving the lesson code works.
2. Ensure `dotnet build -warnaserror` passes in `/samples`.
3. Add the lesson definition to the corresponding module file in `/site/src/content/lessons/moduleXX.ts`.
4. Follow the Content Review Checklist in `/docs/CONTENT-REVIEW.md` before marking `reviewStatus: "reviewed"`.

---

## ⚙️ How to Update Versions
All target versions are managed in a single canonical configuration file:
- File: `/content/versions.json` (mirrored to `/site/src/content/versions.json`)
- Update `sdkVersion`, `targetLts`, `csharpLanguageVersion`, and package version mappings.
- Re-run `dotnet build -warnaserror` and `npm run build` to verify.

---


---

## 📄 License & Legal Notice
- **Educational Text & Documentation**: Copyright &copy; 2026 Karmatix. All rights reserved.
- **Code Samples (`/samples`)**: Permissive [MIT License](LICENSE).
- **Trademark Notice**: *.NET, C#, ASP.NET, Azure, Visual Studio and related names are trademarks of Microsoft Corporation. Karmatix .NET Academy is an independent educational resource and is not affiliated with or endorsed by Microsoft.*

