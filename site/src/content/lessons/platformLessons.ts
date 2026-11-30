import { LessonContent } from '../../components/LessonView';

/**
 * Lessons added for the platform-first restructure. They teach the .NET
 * ecosystem, runtime, tooling and operations rather than C# syntax.
 * `module` and `moduleTitle` are assigned from structure.ts.
 */
export const platformLessons: LessonContent[] = [
  {
    slug: 'dotnet-vs-other-backend-stacks',
    title: 'Where .NET Fits: .NET vs Java, Node.js, Go and Python',
    module: 0,
    moduleTitle: '',
    order: 1,
    duration: 14,
    difficulty: 'Beginner',
    prerequisites: ['what-is-dotnet-and-csharp'],
    dotnetVersion: '10.0',
    csharpVersion: '14.0',
    lastVerified: '2026-11-30',
    reviewStatus: 'reviewed',
    summary: 'The main backend platforms companies choose between, what each is known for, and how to explain why a team picks .NET.',
    goal: 'Compare .NET with Java, Node.js, Go and Python on performance, ecosystem, hiring and typical use cases, so you can explain where .NET is the right choice and where it is not.',
    explanation: `Every backend platform can build a web API. Companies choose between them based on their existing systems, their people and the kind of work they do.

### .NET (C#)
Free, open source and cross-platform (Windows, Linux, macOS). Strong typing, very good performance, first-class tooling (Visual Studio, Rider, VS Code with C# Dev Kit), and tight integration with Microsoft products such as Azure, SQL Server and Entra ID. One language covers web APIs, background services, desktop apps, mobile apps (.NET MAUI) and games (Unity).

### Java (Spring Boot)
The other giant of enterprise backends. Huge ecosystem, many vendors, very common in banks, telecoms and large Indian IT services projects. Conceptually very close to .NET: a managed runtime (the JVM), garbage collection, strong typing.

### Node.js (JavaScript or TypeScript)
One language for frontend and backend, a vast npm ecosystem, and good at I/O-heavy APIs. Popular with startups and full-stack JavaScript teams.

### Go
Small language, fast compilation, single static binaries and low memory use. Very common for cloud infrastructure tools and high-throughput microservices.

### Python (Django, FastAPI)
The default for data science, machine learning and AI work, and quick to write. Usually slower for CPU-heavy request handling, but often "fast enough".

### The questions that decide it
- What does the company already run, and what can its people maintain?
- Is the work mostly business APIs, data and AI, or infrastructure tooling?
- Which cloud and identity systems does the company use?
- How easy is it to hire for this stack in your city?`,
    analogy: {
      realWorldScenario: 'Choosing a vehicle for a delivery business: a large truck, a van, a motorbike and an electric scooter can all deliver parcels.',
      techMapping: 'Each backend platform is a vehicle. The right one depends on the routes (workload), the drivers you can hire (team skills) and the depot you already own (existing systems), not on which one wins a single race.',
    },
    codeSnippet: {
      code: `# The same "hello API" in five ecosystems, created from the terminal

dotnet new webapi -o HelloDotnet          # .NET (ASP.NET Core)
# Java: generate a Spring Boot project at start.spring.io
npm init -y && npm install express         # Node.js (Express)
go mod init hello && go get github.com/gin-gonic/gin   # Go (Gin)
pip install fastapi uvicorn                # Python (FastAPI)`,
      language: 'bash',
      filename: 'terminal',
    },
    walkthrough: [
      { step: 'Same job, different tools', detail: 'Each command scaffolds or installs a web framework. The platform choice changes the language, runtime, package manager and hosting options.' },
      { step: 'The .NET SDK is all-in-one', detail: 'One `dotnet` CLI creates, builds, tests, runs and publishes projects; other ecosystems often combine several tools.' },
    ],
    commonMistakes: [
      { mistake: 'Choosing a platform from a single benchmark chart.', whyItFails: 'For most business APIs the database, network and design matter far more than raw framework speed.', fix: 'Decide on team skills, existing systems, hosting and hiring, then confirm performance with your own load test.' },
      { mistake: 'Assuming .NET means Windows-only.', whyItFails: 'That was true of the old .NET Framework. Modern .NET runs on Linux and in containers, which is how most new .NET APIs are deployed.', fix: 'Say "modern .NET" and know the difference from .NET Framework 4.x.' },
    ],
    quiz: [
      { question: 'Which statement about modern .NET is correct?', options: ['It runs only on Windows Server', 'It is free, open source and runs on Windows, Linux and macOS', 'It requires a paid licence for production', 'It can only build desktop apps'], correctIndex: 1, explanation: 'Modern .NET (5 and later) is open source and cross-platform.' },
      { question: 'Which platform is closest to .NET in design (managed runtime, garbage collection, strong typing, enterprise focus)?', options: ['Java with the JVM', 'Bash scripts', 'HTML', 'Excel macros'], correctIndex: 0, explanation: 'Java and .NET share the same core ideas, which is why skills transfer well between them.' },
    ],
    didYouKnow: 'Unity, one of the most widely used game engines, uses C# for game scripting, so the same language you learn for web APIs also runs a large share of mobile games.',
    examAlert: 'Interview question: "Why would a company choose .NET for a new API?" Mention performance, strong typing and tooling, the Microsoft and Azure ecosystem, one language across web, desktop and mobile, and long-term support releases.',
    lens: {
      underTheHood: `Java and .NET both compile source code to an **intermediate language** (Java bytecode, .NET IL) that a **managed runtime** (the JVM, the CLR) compiles to machine code at runtime and runs with garbage collection. Go compiles straight to native machine code. Node.js runs JavaScript on the V8 engine with a single-threaded event loop. CPython interprets bytecode. These runtime designs explain most of the real performance and deployment differences.`,
      atWork: `In India, .NET is used heavily by IT services companies delivering projects for international clients, by banks and insurers, and by product companies built on Microsoft tools. You will often join an existing .NET codebase, sometimes still on .NET Framework, and help move it to modern .NET on Linux containers.`,
      useWhen: ['Business APIs and enterprise systems, especially in Microsoft and Azure environments', 'Teams that want strong typing, high performance and excellent tooling', 'One language across web APIs, background workers, desktop and mobile'],
      avoidWhen: ['The team only knows another stack and the project is short-lived', 'The work is mainly data science or machine learning, where Python dominates', 'A tiny CLI tool where a single small Go binary is simpler to ship'],
      platformTask: {
        title: 'Map the stacks in real job posts',
        steps: ['Search Naukri or LinkedIn for "backend developer" in your city.', 'For 15 posts, note the main stack (.NET, Java, Node.js, Go, Python) and the industry (IT services, bank, startup, product).', 'Count which stacks appear most in each industry.'],
        expected: 'A small table showing that .NET and Java dominate enterprise and services roles, while Node.js and Python appear more in startups. This is the context behind every stack decision.',
      },
      scenario: { question: 'A bank already runs SQL Server, Azure and Microsoft identity services, and has 30 C# developers. It needs a new internal API. Which platform is the natural first choice?', options: ['Go, because it is newest', '.NET, because it fits the existing systems and team', 'Python, because it is easiest', 'PHP'], correctIndex: 1, explanation: 'Existing systems and team skills usually decide the platform.' },
    },
  },
  {
    slug: 'dotnet-job-market-and-roles',
    title: 'The .NET Job Market: Roles, Industries and What Employers Expect',
    module: 0,
    moduleTitle: '',
    order: 2,
    duration: 12,
    difficulty: 'Beginner',
    prerequisites: ['what-is-dotnet-and-csharp'],
    dotnetVersion: '10.0',
    csharpVersion: '14.0',
    lastVerified: '2026-11-30',
    reviewStatus: 'reviewed',
    summary: 'The kinds of .NET roles that exist, where they are, how .NET teams work, and the platform knowledge employers check beyond C#.',
    goal: 'Understand .NET job roles, team structures and hiring expectations, and know which platform skills to show in a portfolio.',
    explanation: `### Where .NET developers work
- **IT services companies** building and maintaining systems for clients worldwide.
- **Banks, insurers and fintechs**, where reliability and security matter most.
- **Enterprise product companies** (ERP, healthcare, logistics) built on Microsoft tools.
- **Startups and SaaS** using ASP.NET Core and Azure.
- **Game studios** using C# with Unity.

### Common roles
- **.NET Developer / Backend Developer:** APIs, databases, background jobs.
- **Full-Stack .NET Developer:** ASP.NET Core plus Angular, React or Blazor.
- **Azure Developer / Cloud Engineer:** hosting, serverless, messaging, DevOps.
- **Desktop Developer:** WPF, WinForms or .NET MAUI for line-of-business apps.

### How a .NET team works
Work arrives as tickets in Azure DevOps Boards or Jira. Code lives in Git, changes go through pull requests and review, CI pipelines build and test every change, and releases go to staging before production. Many teams also maintain older .NET Framework systems while building new services on modern .NET.

### What employers check beyond C#
- Can you build and run a solution, read compiler and runtime errors, and debug?
- Do you understand HTTP, REST, dependency injection and middleware?
- Can you work with SQL and Entity Framework Core and avoid slow queries?
- Do you know how an app is configured, logged, containerised and deployed?
- Can you show a working project with a clear README, tests and a deployment?`,
    analogy: {
      realWorldScenario: 'Knowing how to cook versus working in a restaurant kitchen.',
      techMapping: 'C# is knowing how to cook. A .NET job is working the kitchen: knowing where the ingredients are stored (databases), how orders arrive (HTTP and tickets), how food safety is checked (tests and reviews) and how dishes leave the pass (deployment).',
    },
    codeSnippet: {
      code: `# A normal day on a .NET team
git pull                                  # get teammates' changes
dotnet restore                            # restore NuGet packages
dotnet build -warnaserror                 # build the solution, treat warnings as errors
dotnet test                               # run unit and integration tests
dotnet ef migrations add AddOrderStatus   # create a database migration
docker compose up -d                      # start the API and its database locally`,
      language: 'bash',
      filename: 'terminal',
    },
    walkthrough: [
      { step: 'Tooling every day', detail: 'Restoring, building, testing, migrating and running containers are platform skills you use daily, not just in tutorials.' },
    ],
    commonMistakes: [
      { mistake: 'Only listing C# syntax skills on a CV.', whyItFails: 'Employers hire people who can deliver working systems, not people who know keywords.', fix: 'Show one deployed API with a database, tests, logging, a Dockerfile and a CI pipeline.' },
      { mistake: 'Ignoring older .NET Framework code.', whyItFails: 'Many companies still run it, and migration work is common.', fix: 'Learn to recognise .NET Framework projects and the basics of moving them to modern .NET.' },
    ],
    quiz: [
      { question: 'Which tool is commonly used by .NET teams to track work items?', options: ['Azure DevOps Boards or Jira', 'Microsoft Paint', 'Notepad', 'A spreadsheet only'], correctIndex: 0, explanation: 'Work tracking tools are part of normal team workflow.' },
      { question: 'What best demonstrates job-ready .NET platform skills?', options: ['A list of memorised keywords', 'A deployed API with a database, tests, logging, a Dockerfile and CI', 'A certificate alone', 'A screenshot of Visual Studio'], correctIndex: 1, explanation: 'A complete, deployed project shows you can handle the whole platform.' },
    ],
    didYouKnow: 'Many large enterprises run .NET Framework and modern .NET side by side for years, so "migrate this service to .NET 10 on Linux" is a common real-world task for new developers.',
    lens: {
      underTheHood: `A .NET developer's work spans several layers: the **C# language** and **base class library**, the **ASP.NET Core** framework, the **runtime** (memory, threads, performance), the **data layer** (SQL, EF Core), and the **hosting environment** (Linux containers, IIS, Azure). Production problems almost always come from the lower layers: a slow query, a thread pool starved by blocking calls, a missing configuration value in one environment.`,
      atWork: `Interviews for .NET roles commonly cover dependency injection lifetimes, async/await, EF Core performance, middleware order, authentication, and "walk me through how you would deploy this". On the job, your first tickets are usually bug fixes and small features in an existing solution, where reading code and logs matters more than writing new code.`,
      useWhen: ['You want backend or full-stack roles in services, banking or enterprise product companies', 'You like strong typing, structured codebases and long-lived systems'],
      avoidWhen: ['You only want to work on frontend design, or on data science and ML, where other stacks dominate'],
      platformTask: {
        title: 'Turn job posts into a skills checklist',
        steps: ['Open five .NET job posts for freshers or juniors.', 'List every skill mentioned and group them: C#, ASP.NET Core, data, cloud and DevOps, testing, soft skills.', 'Mark each skill with where this course covers it (which part), or "not covered yet".'],
        expected: 'A personal checklist mapping real job requirements to course parts. You will see that platform and tooling skills are a large share of every post.',
      },
      scenario: { question: 'In an interview you are asked: "Your API is fast on your laptop but slow in production." What is the interviewer mainly testing?', options: ['C# syntax', 'Platform thinking: database queries, configuration, logging, hosting resources and how to investigate production issues', 'Typing speed', 'Knowledge of keyboard shortcuts'], correctIndex: 1, explanation: 'Production issues are about the platform and environment, not syntax.' },
    },
  },
  {
    slug: 'inside-the-dotnet-runtime',
    title: 'Inside the Runtime: JIT, Tiered Compilation, Garbage Collection and Native AOT',
    module: 0,
    moduleTitle: '',
    order: 1,
    duration: 16,
    difficulty: 'Intermediate',
    prerequisites: ['what-is-dotnet-and-csharp'],
    dotnetVersion: '10.0',
    csharpVersion: '14.0',
    lastVerified: '2026-11-30',
    reviewStatus: 'reviewed',
    summary: 'How the CLR turns IL into fast machine code, how the garbage collector manages memory, and what Native AOT and ReadyToRun change.',
    goal: 'Explain JIT and tiered compilation, describe how generational garbage collection works, and know when Native AOT or ReadyToRun publishing is worth it.',
    explanation: `### From C# to running code
1. The **Roslyn** compiler turns C# into **IL** (Intermediate Language) inside a \`.dll\`.
2. When a method first runs, the CLR's **JIT compiler** turns its IL into native machine code for your CPU.

### Tiered compilation and PGO
To start fast, the JIT first produces quick, lightly optimised code (**tier 0**). Methods that run often are recompiled later with full optimisation (**tier 1**). With **Dynamic PGO** (profile-guided optimisation, on by default in modern .NET), the runtime uses what it observed while running, such as which types are actually used, to optimise hot code further. This is why a .NET service often gets faster in its first minutes after starting.

### Garbage collection
The GC frees memory for objects nobody references any more. It is **generational**: new objects go to **generation 0**, survivors move to gen 1 and then gen 2. Most objects die young, so cleaning gen 0 often and gen 2 rarely is efficient. Objects of 85,000 bytes or more go to the **Large Object Heap**. ASP.NET Core apps use **Server GC** by default, with a heap per CPU core for throughput.

### Ahead-of-time options
- **ReadyToRun:** ships precompiled native code alongside IL to reduce startup time, while keeping the JIT for later optimisation.
- **Native AOT:** compiles the whole app to a single native executable with no JIT at all. It starts very fast and uses less memory, but features that need runtime code generation or unrestricted reflection are limited. Read the [Native AOT documentation](https://learn.microsoft.com/dotnet/core/deploying/native-aot/) before choosing it.`,
    analogy: {
      realWorldScenario: 'A restaurant that preps simple versions of dishes quickly at opening, then perfects the most-ordered dishes as the evening goes on, while a cleaner clears tables as soon as guests leave.',
      techMapping: 'Tier 0 is the quick prep, tier 1 with PGO is perfecting popular dishes based on real orders, and the garbage collector is the cleaner, who checks the busiest, newest tables (gen 0) most often.',
    },
    codeSnippet: {
      code: `# Watch the runtime live (install once)
dotnet tool install --global dotnet-counters

# In one terminal: run your API
dotnet run --project Capstone2_StudentApi

# In another: watch GC, thread pool and JIT counters
dotnet-counters monitor --name Capstone2_StudentApi System.Runtime

# Publish options to compare
dotnet publish -c Release                              # normal JIT
dotnet publish -c Release -p:PublishReadyToRun=true -r linux-x64
dotnet publish -c Release -p:PublishAot=true -r linux-x64   # Native AOT (needs a compatible app)`,
      language: 'bash',
      filename: 'terminal',
    },
    walkthrough: [
      { step: 'dotnet-counters', detail: 'A diagnostic tool that reads live runtime metrics: GC heap size, collections per generation, thread pool queue length and more.' },
      { step: 'Publish options', detail: 'The same project can be published in different ways that trade startup time, size and flexibility.' },
    ],
    commonMistakes: [
      { mistake: 'Calling GC.Collect() to "fix" memory use.', whyItFails: 'Forcing collections usually hurts performance and hides the real cause, such as objects held by a static cache or an event handler.', fix: 'Measure with dotnet-counters and a memory dump, then remove the reference that keeps objects alive.' },
      { mistake: 'Switching to Native AOT without checking library support.', whyItFails: 'Libraries that rely on runtime reflection or dynamic code generation may break or emit trimming warnings.', fix: 'Publish once with AOT, read every warning, and test the whole app before committing to it.' },
    ],
    quiz: [
      { question: 'What does tiered compilation do?', options: ['Compiles C# to Java bytecode', 'Starts with quick, lightly optimised code and recompiles hot methods with full optimisation', 'Removes the garbage collector', 'Splits the app into tiers of microservices'], correctIndex: 1, explanation: 'It balances fast startup with high steady-state performance.' },
      { question: 'Why is the GC generational?', options: ['Because objects of different colours need different heaps', 'Because most objects die young, so collecting new objects often is cheap and effective', 'To support older CPUs', 'Because it is required by SQL Server'], correctIndex: 1, explanation: 'Generational collection exploits the fact that most allocations are short-lived.' },
      { question: 'What is a key trade-off of Native AOT?', options: ['Slower startup', 'Features that need runtime code generation or unrestricted reflection are limited', 'It only works on Windows', 'It requires Visual Studio Enterprise'], correctIndex: 1, explanation: 'There is no JIT at runtime, so dynamic code generation is not available.' },
    ],
    didYouKnow: 'Modern .NET uses information gathered while your app runs (Dynamic PGO) to re-optimise hot methods, so the same code can get faster after the app has been running for a while.',
    examAlert: 'Interview question: "Explain JIT vs AOT in .NET and what the GC generations are." Cover IL, JIT with tiered compilation, Native AOT trade-offs, and gen 0, 1, 2 plus the Large Object Heap.',
    lens: {
      underTheHood: `The CLR runs each app inside a process with a managed heap, a JIT, a type system and a **thread pool**. The GC pauses or coordinates threads to find live objects by walking references from roots (stack variables, statics, GC handles). Anything still reachable from a root survives, which is why a forgotten static list or an event subscription can keep memory alive forever.`,
      atWork: `Performance and memory issues in production are investigated with \`dotnet-counters\`, \`dotnet-trace\`, \`dotnet-dump\`, and Application Insights or OpenTelemetry metrics. Native AOT is increasingly used for serverless functions and small containers where startup time and memory cost money.`,
      useWhen: ['JIT (default): long-running web APIs and services, where tiering and PGO give the best steady-state speed', 'ReadyToRun: apps where startup time matters but full AOT is not possible', 'Native AOT: serverless functions, CLI tools and small containers'],
      avoidWhen: ['Native AOT for apps that depend heavily on reflection-based libraries without testing', 'Tuning GC settings before measuring the real problem'],
      platformTask: {
        title: 'Watch the runtime under load',
        steps: ['Run any sample API from /samples with `dotnet run`.', 'Start `dotnet-counters monitor` for the process and look at GC heap size, gen 0/1/2 counts and thread pool queue length.', 'Hit an endpoint repeatedly (for example with a loop in PowerShell or bash using curl) and watch the counters change.'],
        expected: 'Gen 0 collections rising quickly while gen 2 barely moves, and thread pool numbers reacting to load. You are now reading the same signals production engineers watch.',
      },
      scenario: { question: 'A service\'s memory keeps growing for days until it restarts. Gen 2 heap size rises steadily. What is the most likely cause?', options: ['The JIT is too slow', 'Objects are still referenced (for example by a static cache or an un-removed event handler), so the GC cannot free them', 'The server needs Native AOT', 'Tiered compilation is disabled'], correctIndex: 1, explanation: 'The GC only frees unreachable objects; steady gen 2 growth usually means something still references them.' },
    },
  },
  {
    slug: 'solutions-projects-nuget-and-versions',
    title: 'Project Anatomy: Solutions, .csproj Files, NuGet, and LTS vs STS Versions',
    module: 0,
    moduleTitle: '',
    order: 3,
    duration: 15,
    difficulty: 'Beginner',
    prerequisites: ['first-console-app-and-cli'],
    dotnetVersion: '10.0',
    csharpVersion: '14.0',
    lastVerified: '2026-11-30',
    reviewStatus: 'reviewed',
    summary: 'How a .NET codebase is organised, what lives in a .csproj file, how NuGet packages and SDK versions are managed, and how the .NET support lifecycle works.',
    goal: 'Read and edit solution and project files, manage NuGet packages and SDK versions, and plan upgrades around the .NET LTS and STS support lifecycle.',
    explanation: `### Solutions and projects
- A **solution** (\`.sln\`, or the newer XML-based \`.slnx\`) groups related projects so you can build and open them together.
- A **project** (\`.csproj\`) is one buildable unit: a web API, a class library, a test project. It is an MSBuild XML file listing the **target framework** (for example \`net10.0\`), settings, package references and project references.
- **Directory.Build.props** applies shared settings to every project below it, such as \`Nullable\` and \`TreatWarningsAsErrors\`.

### NuGet packages
[NuGet](https://www.nuget.org) is .NET's package registry. \`dotnet add package Serilog.AspNetCore\` adds a \`<PackageReference>\` to the .csproj, and \`dotnet restore\` downloads packages into a global cache. Larger solutions use **central package management** (\`Directory.Packages.props\`) so every project uses the same package versions.

### SDK versions and global.json
Several .NET SDKs can be installed side by side. A \`global.json\` file pins the SDK a repository builds with, so every developer and CI machine uses the same one. Check what you have with \`dotnet --list-sdks\`.

### The support lifecycle
A new major .NET version ships **every November**. Even-numbered releases are **LTS** (Long Term Support, 3 years); odd-numbered releases are **STS** (Standard Term Support, 2 years). .NET 10 is the current LTS release, supported until November 2028. Production systems usually move from one LTS to the next. Always check the official [support policy](https://dotnet.microsoft.com/platform/support/policy/dotnet-core) for exact dates.`,
    analogy: {
      realWorldScenario: 'A housing society with several buildings, a shared rule book, and a single approved supplier list.',
      techMapping: 'The solution is the society, each project is a building, Directory.Build.props is the shared rule book, central package management is the approved supplier list, and global.json fixes which version of the building code everyone follows.',
    },
    codeSnippet: {
      code: `<!-- StudentApi.csproj -->
<Project Sdk="Microsoft.NET.Sdk.Web">
  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
  </PropertyGroup>

  <ItemGroup>
    <PackageReference Include="Microsoft.EntityFrameworkCore.Sqlite" Version="10.0.0" />
  </ItemGroup>

  <ItemGroup>
    <ProjectReference Include="..\\Students.Core\\Students.Core.csproj" />
  </ItemGroup>
</Project>`,
      language: 'xml',
      filename: 'StudentApi.csproj',
      samplePath: 'Directory.Build.props',
    },
    walkthrough: [
      { step: 'Sdk attribute', detail: 'Microsoft.NET.Sdk.Web brings in everything an ASP.NET Core app needs; class libraries use Microsoft.NET.Sdk.' },
      { step: 'TargetFramework', detail: 'net10.0 means the project is built for .NET 10 and its APIs.' },
      { step: 'PackageReference vs ProjectReference', detail: 'PackageReference pulls a NuGet package; ProjectReference links another project in the same solution.' },
    ],
    commonMistakes: [
      { mistake: 'Different projects in one solution referencing different versions of the same package.', whyItFails: 'It causes version conflicts, warnings and confusing runtime behaviour.', fix: 'Use central package management with Directory.Packages.props.' },
      { mistake: 'Staying on a release after it reaches end of support.', whyItFails: 'Out-of-support versions get no security patches, which auditors and clients will flag.', fix: 'Plan the move to the next LTS release well before the end-of-support date.' },
    ],
    quiz: [
      { question: 'How long is an LTS release of .NET supported?', options: ['6 months', '3 years', '10 years', 'Forever'], correctIndex: 1, explanation: 'LTS releases get three years of support; STS releases get two.' },
      { question: 'What does global.json control?', options: ['The database connection string', 'Which .NET SDK version is used to build the repository', 'The app\'s UI theme', 'NuGet login credentials'], correctIndex: 1, explanation: 'It pins the SDK so builds are consistent.' },
      { question: 'What is a ProjectReference?', options: ['A link to another project in the solution', 'A NuGet package', 'A Git branch', 'A database table'], correctIndex: 0, explanation: 'Project references connect projects inside one solution.' },
    ],
    didYouKnow: 'The .csproj format is plain MSBuild XML, so the same build runs identically in Visual Studio, Rider, VS Code and a Linux CI server.',
    lens: {
      underTheHood: `Every \`dotnet build\` runs **MSBuild**: it evaluates the .csproj and any Directory.Build.props files, resolves NuGet packages from \`project.assets.json\`, calls the Roslyn compiler, and writes output to \`bin/\` and intermediate files to \`obj/\`. The SDK that runs is chosen by global.json, while the target framework decides which runtime and APIs the app uses.`,
      atWork: `Joining a team, your first steps are usually: install the SDK named in global.json, open the solution, restore and build. Dependabot or Renovate open pull requests for package updates, and every November the team discusses when to move to the next LTS release.`,
      useWhen: ['Directory.Build.props for settings every project should share', 'Central package management in solutions with more than a few projects', 'global.json in every repository so builds are reproducible'],
      avoidWhen: ['Committing bin/ and obj/ folders to Git', 'Upgrading the target framework and every package at once without tests'],
      platformTask: {
        title: 'Dissect this academy\'s own solution',
        steps: ['Run `dotnet --list-sdks` and `dotnet --list-runtimes` to see what is installed.', 'Open `samples/global.json` and `samples/Directory.Build.props` in this repository and note what they enforce.', 'Run `dotnet sln samples/KarmatixDotNetAcademy.sln list` to list every project in the solution.', 'Run `dotnet list samples/KarmatixDotNetAcademy.sln package --outdated` to see which packages have updates.'],
        expected: 'You can explain which SDK builds the samples, which settings apply to every project, how many projects the solution contains, and which packages are behind.',
      },
      scenario: { question: 'A client asks whether their app on an STS release that ended support last month is a risk. What is the accurate answer?', options: ['No risk, .NET never changes', 'Yes: it no longer receives security patches, so they should upgrade, ideally to the current LTS release', 'Only if they use Windows', 'Only if they use Docker'], correctIndex: 1, explanation: 'Unsupported releases get no security fixes.' },
    },
  },
  {
    slug: 'choosing-a-database-for-dotnet',
    title: 'Choosing a Database: SQL Server, PostgreSQL, MySQL, Cosmos DB and Redis',
    module: 0,
    moduleTitle: '',
    order: 3,
    duration: 14,
    difficulty: 'Intermediate',
    prerequisites: ['entity-framework-core-mastery'],
    dotnetVersion: '10.0',
    csharpVersion: '14.0',
    lastVerified: '2026-11-30',
    reviewStatus: 'reviewed',
    summary: 'The databases you meet in .NET projects, what each is good at, how EF Core providers connect to them, and how to choose one.',
    goal: 'Compare relational, document and cache databases used with .NET, understand EF Core providers, and choose a database for a given system.',
    explanation: `### Relational (SQL) databases
- **SQL Server:** Microsoft's database and the traditional choice in .NET shops. Free Express and Developer editions exist; Azure SQL is the managed cloud version.
- **PostgreSQL:** open source, very capable, and increasingly the default for new .NET services on Linux and in the cloud. EF Core uses the Npgsql provider.
- **MySQL / MariaDB:** widely hosted and common in mixed-technology companies.
- **SQLite:** a single-file database, ideal for local development, tests, demos and small desktop or mobile apps.

### Non-relational stores
- **Azure Cosmos DB** and **MongoDB:** document databases for flexible, JSON-shaped data and global distribution.
- **Redis:** an in-memory key-value store used for **caching**, sessions, rate limiting and queues, not usually as the main database.

### How .NET connects
ADO.NET defines the low-level connection and command model. **EF Core** sits on top and talks to each database through a **provider** package (\`Microsoft.EntityFrameworkCore.SqlServer\`, \`Npgsql.EntityFrameworkCore.PostgreSQL\`, and so on). Switching providers is mostly configuration, but SQL dialects, data types and performance behaviour still differ.

### The questions that decide it
- What does the company already run and know how to operate and back up?
- Is the data relational with transactions (orders, payments), or document-shaped?
- What are the licensing and hosting costs at the expected scale?
- Do you need full-text search, geospatial data or JSON queries?`,
    analogy: {
      realWorldScenario: 'Storage in a shop: a ledger book for accounts, a filing cabinet of customer folders, and a notepad at the counter for today\'s quick reminders.',
      techMapping: 'Relational databases are the ledger (strict columns, totals must match), document databases are the folders (each one can look a bit different), and Redis is the counter notepad (fast, temporary, not the record of truth).',
    },
    codeSnippet: {
      code: `// Program.cs: the same DbContext, different providers
var provider = builder.Configuration["Database:Provider"];
var connection = builder.Configuration.GetConnectionString("Main");

builder.Services.AddDbContext<StudentDbContext>(options =>
{
    switch (provider)
    {
        case "SqlServer":
            options.UseSqlServer(connection);
            break;
        case "Postgres":
            options.UseNpgsql(connection);
            break;
        default:
            options.UseSqlite(connection);
            break;
    }
});`,
      language: 'csharp',
      filename: 'Program.cs',
    },
    walkthrough: [
      { step: 'Provider choice from configuration', detail: 'The connection string and provider come from configuration, so environments can differ without code changes.' },
      { step: 'Same DbContext', detail: 'Your entities and queries stay the same; the provider translates LINQ into each database\'s SQL dialect.' },
    ],
    commonMistakes: [
      { mistake: 'Testing only against SQLite and deploying to SQL Server or PostgreSQL.', whyItFails: 'Dialects, case sensitivity, transactions and data types differ, so bugs appear only in production.', fix: 'Run integration tests against the real database engine, for example in a Docker container.' },
      { mistake: 'Using Redis as the only copy of important data.', whyItFails: 'Caches can evict or lose data by design.', fix: 'Keep the source of truth in a durable database and use Redis for speed.' },
    ],
    quiz: [
      { question: 'What is Redis mainly used for in .NET systems?', options: ['Long-term storage of financial records', 'Caching, sessions and fast temporary data', 'Compiling C#', 'Hosting web pages'], correctIndex: 1, explanation: 'Redis is an in-memory store best used as a cache.' },
      { question: 'How does EF Core talk to PostgreSQL?', options: ['It cannot', 'Through a provider package such as Npgsql.EntityFrameworkCore.PostgreSQL', 'Only through raw sockets', 'Through Excel'], correctIndex: 1, explanation: 'Each database has its own EF Core provider.' },
    ],
    didYouKnow: 'EF Core can run the same LINQ query against SQL Server, PostgreSQL, MySQL, SQLite and Cosmos DB by swapping the provider package and connection string.',
    lens: {
      underTheHood: `Every database call goes through a **connection pool**: opening a physical connection is expensive, so ADO.NET keeps connections open and reuses them. If code holds connections too long or leaks them, the pool runs out and requests start timing out even though the database itself is fine. EF Core translates LINQ into SQL for the chosen provider, and the database's query planner decides how to execute it using indexes.`,
      atWork: `Most production slowness in .NET APIs traces back to the database: missing indexes, N+1 query patterns, or pulling entire tables into memory. Teams read execution plans, log slow queries, and add caching with Redis for hot read paths. Choosing PostgreSQL vs SQL Server is often a licensing and operations decision as much as a technical one.`,
      useWhen: ['SQL Server or PostgreSQL for transactional business data', 'SQLite for local development, demos and small single-user apps', 'Redis to cache expensive, frequently read data'],
      avoidWhen: ['A document database for highly relational data with many joins and transactions', 'Different database engines in development and production without integration tests'],
      platformTask: {
        title: 'Run two databases side by side',
        steps: ['Start PostgreSQL with `docker run -d --name pg -e POSTGRES_PASSWORD=dev -p 5432:5432 postgres`.', 'Point the Capstone 2 Student API at PostgreSQL by adding the Npgsql provider and changing the connection string.', 'Enable EF Core logging and compare the SQL it generates for PostgreSQL with the SQL it generated for SQLite.'],
        expected: 'The same API running on two databases, and visible differences in the generated SQL. This is the reason integration tests should use the real engine.',
      },
      scenario: { question: 'Under load, the API returns "Timeout expired. The timeout period elapsed prior to obtaining a connection from the pool." The database CPU is low. What is the likely cause?', options: ['The database is too slow', 'Connections are not being released quickly (for example long-running or leaked DbContext usage), exhausting the connection pool', 'The JIT is disabled', 'The server needs more disk'], correctIndex: 1, explanation: 'Pool exhaustion is about connection handling in the app, not database speed.' },
    },
  },
  {
    slug: 'hosting-dotnet-in-the-cloud',
    title: 'Hosting .NET: Kestrel, Reverse Proxies, Azure, AWS, Linux Servers and Free Tiers',
    module: 0,
    moduleTitle: '',
    order: 3,
    duration: 16,
    difficulty: 'Intermediate',
    prerequisites: ['docker-and-containerization'],
    dotnetVersion: '10.0',
    csharpVersion: '14.0',
    lastVerified: '2026-11-30',
    reviewStatus: 'reviewed',
    summary: 'Where .NET apps run in production, what sits in front of them, how configuration and secrets reach them, and how to choose a hosting option on a budget.',
    goal: 'Describe the hosting stack for an ASP.NET Core app, compare the main hosting options, and handle configuration and secrets per environment.',
    explanation: `### What actually serves requests
ASP.NET Core apps run on **Kestrel**, a fast, cross-platform web server built into ASP.NET Core. In production Kestrel usually sits behind a **reverse proxy** or load balancer (Nginx, IIS, Azure Front Door, an AWS load balancer, or YARP) that handles TLS, routing and protection.

### Common hosting options
- **Azure App Service:** managed hosting for web apps and APIs, Windows or Linux, with a free tier for learning.
- **Azure Container Apps / AWS ECS / Google Cloud Run:** run your Docker image and scale it automatically.
- **Serverless:** Azure Functions or AWS Lambda for event-driven work.
- **Kubernetes** (AKS, EKS, GKE) for larger microservice platforms.
- **A Linux VPS:** your app as a systemd service behind Nginx; cheap and educational, but you manage patching and security yourself.
- **IIS on Windows Server:** still common for existing enterprise apps.

### Configuration and environments
ASP.NET Core reads configuration in layers: \`appsettings.json\`, then \`appsettings.{Environment}.json\`, then environment variables and command-line arguments, with later sources overriding earlier ones. \`ASPNETCORE_ENVIRONMENT\` selects Development, Staging or Production. Secrets belong in **User Secrets** during development and in a vault (Azure Key Vault, AWS Secrets Manager) or the host's secret settings in production, never in Git.

### Free tiers for practice
Cloud providers offer free tiers and student credits that change over time. This academy's **Free Cloud Tiers** page lists current options; always check the provider's page and set a budget alert before deploying anything.`,
    analogy: {
      realWorldScenario: 'A restaurant kitchen (your app), a front desk that greets guests and checks bookings (the reverse proxy), and different buildings you could rent: a food court stall, a full restaurant, or your own building.',
      techMapping: 'Kestrel is the kitchen, Nginx or a load balancer is the front desk, and App Service, Container Apps, Kubernetes or a VPS are the buildings: from "everything managed for you" to "you fix the plumbing yourself".',
    },
    codeSnippet: {
      code: `// appsettings.json (committed)
{
  "ConnectionStrings": { "Main": "Data Source=students_dev.db" },
  "Features": { "EnableSwagger": true }
}

// appsettings.Production.json (committed, no secrets)
{
  "Features": { "EnableSwagger": false }
}

# Production secrets come from environment variables or a vault, e.g.:
#   ConnectionStrings__Main="Host=prod-db;Database=students;Username=api;Password=..."
#   ASPNETCORE_ENVIRONMENT=Production`,
      language: 'json',
      filename: 'appsettings.json',
    },
    walkthrough: [
      { step: 'Layered configuration', detail: 'The environment-specific file overrides the base file, and environment variables override both.' },
      { step: 'Double underscore', detail: 'In environment variables, __ represents the : separator in configuration keys, so ConnectionStrings__Main maps to ConnectionStrings:Main.' },
    ],
    commonMistakes: [
      { mistake: 'Committing production connection strings in appsettings.json.', whyItFails: 'Anyone with repository access, or anyone if it is public, gets your database credentials.', fix: 'Use User Secrets locally and environment variables or a vault in production.' },
      { mistake: 'Deploying without a budget alert on a pay-as-you-go cloud account.', whyItFails: 'A misconfigured scale-out or a forgotten resource can produce an unexpected bill.', fix: 'Set a budget alert first, prefer free tiers for practice, and delete resources after experiments.' },
    ],
    quiz: [
      { question: 'What is Kestrel?', options: ['A database', 'The cross-platform web server built into ASP.NET Core', 'A cloud provider', 'A testing framework'], correctIndex: 1, explanation: 'Kestrel is the default ASP.NET Core server.' },
      { question: 'Which configuration source overrides appsettings.json by default?', options: ['Nothing can override it', 'Environment variables', 'The .csproj file', 'The README'], correctIndex: 1, explanation: 'Later sources such as environment variables override earlier ones.' },
    ],
    didYouKnow: 'ASP.NET Core\'s layered configuration means the same container image can run in development, staging and production with only environment variables changing.',
    lens: {
      underTheHood: `When a request arrives, the load balancer or reverse proxy terminates TLS and forwards it to Kestrel, often over plain HTTP inside a private network. That is why apps behind a proxy need **Forwarded Headers** middleware to see the original scheme and client IP. In containers, the app listens on the port set by \`ASPNETCORE_HTTP_PORTS\` (8080 by default in recent official images), and the platform maps it to the outside world.`,
      atWork: `A typical .NET deployment today is a Docker image built in CI, pushed to a registry, and deployed to App Service, Container Apps, ECS or Kubernetes, with configuration and secrets injected per environment. Operations teams care about health checks, scaling rules, logs and cost dashboards as much as the code.`,
      useWhen: ['App Service or Container Apps for most business APIs without a platform team', 'Kubernetes when an organisation already runs it with people to operate it', 'A Linux VPS to learn how hosting really works'],
      avoidWhen: ['Kubernetes for a single small API with no one to maintain the cluster', 'Exposing Kestrel directly to the internet without TLS and a proxy or load balancer in front'],
      platformTask: {
        title: 'Run the same image as two environments',
        steps: ['Build the Capstone 7 image with `docker build -t academy-api samples/Capstones/Capstone7_ProductionApi`.', 'Run it twice: once with `-e ASPNETCORE_ENVIRONMENT=Development` and once with `-e ASPNETCORE_ENVIRONMENT=Production`, mapping different host ports.', 'Compare the behaviour (for example Swagger or developer exception pages) and the startup logs of both containers.'],
        expected: 'One image behaving differently per environment purely through configuration, which is exactly how staging and production are run from the same build.',
      },
      scenario: { question: 'An API behind a load balancer generates links with http:// instead of https://, and logs show the load balancer\'s IP for every client. What is missing?', options: ['A new SSL certificate', 'Forwarded Headers middleware configured to trust the proxy', 'More RAM', 'A different database'], correctIndex: 1, explanation: 'The proxy forwards the original scheme and client IP in headers that the app must be configured to read.' },
    },
  },
  {
    slug: 'observability-logging-metrics-tracing',
    title: 'Observability: Logging, Metrics, Tracing and Health Checks in Production',
    module: 0,
    moduleTitle: '',
    order: 4,
    duration: 15,
    difficulty: 'Intermediate',
    prerequisites: ['hosting-dotnet-in-the-cloud'],
    dotnetVersion: '10.0',
    csharpVersion: '14.0',
    lastVerified: '2026-11-30',
    reviewStatus: 'reviewed',
    summary: 'How to know what a running .NET service is doing: structured logs, metrics, distributed traces, health checks and the tools teams use to read them.',
    goal: 'Set up structured logging, metrics, tracing and health checks for an ASP.NET Core service, and know how teams use them to find and fix production problems.',
    explanation: `Once an app is deployed, you cannot attach a debugger to production. **Observability** is how you understand it from the outside.

### The three signals
- **Logs:** individual events ("order 1042 created", "payment failed"). Use **structured logging** with \`ILogger\` message templates, so values become searchable fields instead of plain text. Serilog is a popular library that writes structured logs to many destinations.
- **Metrics:** numbers over time: request rate, error rate, latency, GC heap size, thread pool queue length. .NET has built-in metrics through \`System.Diagnostics.Metrics\`.
- **Traces:** the path of one request through your API, the database and other services, with timings for each step. .NET has built-in tracing through \`System.Diagnostics.Activity\`.

### OpenTelemetry
[OpenTelemetry](https://opentelemetry.io) is the vendor-neutral standard for collecting logs, metrics and traces. With the OpenTelemetry .NET packages you export to Azure Monitor / Application Insights, Grafana, Jaeger, Datadog or others without rewriting your code. **.NET Aspire** includes a local dashboard that shows all three signals while you develop.

### Health checks
\`AddHealthChecks()\` and \`MapHealthChecks("/health")\` expose an endpoint that load balancers, Docker and Kubernetes call to decide whether an instance should receive traffic or be restarted. Checks can include the database and other dependencies.`,
    analogy: {
      realWorldScenario: 'A hospital patient: the nurse\'s notes, the vital-signs monitor, and the record of every test and where the patient went.',
      techMapping: 'Logs are the nurse\'s notes (what happened), metrics are the vital-signs monitor (numbers over time), traces are the patient\'s journey between departments (one request across services), and health checks are the quick "is the patient responsive?" check.',
    },
    codeSnippet: {
      code: `// Program.cs
builder.Services.AddHealthChecks()
    .AddDbContextCheck<StudentDbContext>();   // from Microsoft.Extensions.Diagnostics.HealthChecks.EntityFrameworkCore

builder.Services.AddOpenTelemetry()
    .WithMetrics(m => m.AddAspNetCoreInstrumentation()
                       .AddRuntimeInstrumentation()
                       .AddOtlpExporter())
    .WithTracing(t => t.AddAspNetCoreInstrumentation()
                       .AddHttpClientInstrumentation()
                       .AddOtlpExporter());

var app = builder.Build();
app.MapHealthChecks("/health");

app.MapPost("/orders", (CreateOrder dto, ILogger<Program> logger) =>
{
    // Structured log: OrderId and Total become searchable fields
    logger.LogInformation("Order {OrderId} created with total {Total}", dto.Id, dto.Total);
    return Results.Created($"/orders/{dto.Id}", dto);
});`,
      language: 'csharp',
      filename: 'Program.cs',
      samplePath: 'Capstones/Capstone7_ProductionApi',
    },
    walkthrough: [
      { step: 'Health checks', detail: 'The /health endpoint reports Healthy or Unhealthy, including whether the database can be reached.' },
      { step: 'OpenTelemetry', detail: 'Instrumentation packages collect request, HTTP client and runtime data and export it over OTLP to the tool of your choice.' },
      { step: 'Message templates', detail: 'Placeholders like {OrderId} are captured as named properties, not just formatted into a string.' },
    ],
    commonMistakes: [
      { mistake: 'Building log messages with string interpolation: $"Order {id} created".', whyItFails: 'The values are baked into text, so you cannot filter or aggregate by them, and the string is built even when the log level is disabled.', fix: 'Use message templates: logger.LogInformation("Order {OrderId} created", id).' },
      { mistake: 'Logging passwords, tokens or full card numbers.', whyItFails: 'Logs are widely accessible and kept for a long time, which creates security and compliance problems.', fix: 'Never log secrets or sensitive personal data; mask or omit them.' },
    ],
    quiz: [
      { question: 'Which signal shows the path of a single request across your API, database and other services?', options: ['A metric', 'A distributed trace', 'A health check', 'A compiler warning'], correctIndex: 1, explanation: 'Traces follow one request end to end with timings.' },
      { question: 'What is OpenTelemetry?', options: ['A Microsoft-only logging library', 'A vendor-neutral standard for collecting logs, metrics and traces', 'A database', 'A CI tool'], correctIndex: 1, explanation: 'It lets you export telemetry to many backends without rewriting code.' },
    ],
    didYouKnow: 'ASP.NET Core and HttpClient already emit tracing data through System.Diagnostics.Activity; OpenTelemetry mostly collects and exports what the platform produces.',
    lens: {
      underTheHood: `\`ILogger\` writes to whatever **logging providers** are registered (console, Serilog, OpenTelemetry). Tracing uses \`Activity\` objects that carry a trace ID; ASP.NET Core reads the W3C \`traceparent\` header from incoming requests and HttpClient adds it to outgoing ones, which is how one trace can span many services. Metrics are counters and histograms recorded in memory and periodically exported.`,
      atWork: `On-call engineers start from a dashboard (error rate, latency), jump to traces for slow or failing requests, and then read the logs for those specific requests by trace ID. Alerts fire on metrics such as error rate or health check failures. Interviewers increasingly ask how you would find out why an API is slow in production.`,
      useWhen: ['Any service that runs in production, from its first deployment', 'Distributed tracing as soon as one request touches more than one service'],
      avoidWhen: ['Logging every request body at Information level in production', 'Relying only on console output from a single server'],
      platformTask: {
        title: 'See all three signals locally',
        steps: ['Start the standalone Aspire dashboard: `docker run --rm -it -p 18888:18888 -p 4317:18889 mcr.microsoft.com/dotnet/aspire-dashboard:latest`.', 'Add the OpenTelemetry packages and the code above to a sample API, with the OTLP endpoint set to http://localhost:4317.', 'Call a few endpoints, including one that fails, then open http://localhost:18888 (use the login link printed in the container logs) and find the structured logs, traces and metrics.'],
        expected: 'A local dashboard where you can click a failed request, see its trace and timings, and read its structured logs: the same workflow production teams use with Application Insights or Grafana.',
      },
      scenario: { question: 'Users report that checkout is slow "sometimes". Average latency on the dashboard looks fine. What should you look at next?', options: ['Restart the server', 'Latency percentiles (p95, p99) and traces of the slowest checkout requests to see which step takes the time', 'Rewrite the API in another language', 'Turn off logging'], correctIndex: 1, explanation: 'Averages hide slow outliers; percentiles and traces reveal them.' },
    },
  },
];
