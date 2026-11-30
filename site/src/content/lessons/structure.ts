/**
 * Course structure, organised around the questions a person needs answered
 * to understand .NET as a platform. Lessons keep their slugs so saved
 * progress in learners' browsers keeps working.
 */
export interface PartDefinition {
  id: number;
  shortLabel: string;
  title: string;
  description: string;
  track: 'core' | 'exam';
  slugs: string[];
}

export const courseStructure: PartDefinition[] = [
  {
    id: 1,
    shortLabel: 'Part 1',
    title: 'Meet .NET',
    description: 'What .NET is, where it fits next to Java, Node.js, Go and Python, and the roles and industries that use it.',
    track: 'core',
    slugs: ['what-is-dotnet-and-csharp', 'dotnet-vs-other-backend-stacks', 'dotnet-job-market-and-roles'],
  },
  {
    id: 2,
    shortLabel: 'Part 2',
    title: 'How .NET Works Under the Hood',
    description: 'The CLR, JIT and tiered compilation, garbage collection, Native AOT, and how async code uses the thread pool.',
    track: 'core',
    slugs: ['inside-the-dotnet-runtime', 'async-await-and-concurrency'],
  },
  {
    id: 3,
    shortLabel: 'Part 3',
    title: 'The Toolchain and Project Anatomy',
    description: 'SDKs and runtimes, the dotnet CLI, solutions and .csproj files, NuGet, global.json, and the LTS and STS support lifecycle.',
    track: 'core',
    slugs: ['sdk-tools-installation', 'first-console-app-and-cli', 'solutions-projects-nuget-and-versions'],
  },
  {
    id: 4,
    shortLabel: 'Part 4',
    title: 'Just Enough C# to Read .NET Code',
    description: 'The C# you meet in every .NET codebase: types and nullability, pattern matching, collections, classes and records, interfaces, and LINQ.',
    track: 'core',
    slugs: [
      'variables-types-and-nullability',
      'control-flow-and-pattern-matching',
      'collections-and-expressions',
      'classes-objects-and-encapsulation',
      'interfaces-polymorphism-and-solid',
      'linq-masterclass',
    ],
  },
  {
    id: 5,
    shortLabel: 'Part 5',
    title: 'Data and Databases',
    description: 'SQL and ADO.NET, connection pooling, EF Core and migrations, and choosing between SQL Server, PostgreSQL, MySQL, document stores and Redis.',
    track: 'core',
    slugs: ['sql-and-adonet-fundamentals', 'entity-framework-core-mastery', 'choosing-a-database-for-dotnet'],
  },
  {
    id: 6,
    shortLabel: 'Part 6',
    title: 'Web Backends with ASP.NET Core',
    description: 'Kestrel and the middleware pipeline, dependency injection lifetimes, minimal APIs and API contracts, and authentication with tokens and identity providers.',
    track: 'core',
    slugs: [
      'aspnet-request-pipeline-and-middleware',
      'dependency-injection-lifetimes',
      'minimal-apis-validation-and-errors',
      'authentication-authorization-and-jwt',
    ],
  },
  {
    id: 7,
    shortLabel: 'Part 7',
    title: 'Architecture and Quality',
    description: 'How real .NET solutions are structured, and how teams test them with unit tests, in-memory integration tests and real databases.',
    track: 'core',
    slugs: ['clean-architecture-and-ddd', 'testing-xunit-and-integration'],
  },
  {
    id: 8,
    shortLabel: 'Part 8',
    title: 'Shipping and Running in Production',
    description: 'Containers, CI/CD pipelines, hosting options and configuration per environment, and observability with logs, metrics, traces and health checks.',
    track: 'core',
    slugs: [
      'docker-and-containerization',
      'github-actions-and-cicd',
      'hosting-dotnet-in-the-cloud',
      'observability-logging-metrics-tracing',
    ],
  },
  {
    id: 9,
    shortLabel: 'Part 9',
    title: 'Beyond the Web: Desktop, Mobile and More',
    description: 'WinForms, WPF, .NET MAUI and Blazor: what each UI stack is for and when companies use them.',
    track: 'core',
    slugs: ['desktop-and-mobile-dotnet-ecosystem'],
  },
  {
    id: 10,
    shortLabel: 'Part 10',
    title: 'Capstone Projects',
    description: 'Complete, tested projects that bring the platform together, from a self-contained console tool to a containerised, observable production API.',
    track: 'core',
    slugs: ['capstone-1-bank-inventory', 'capstone-2-student-api', 'capstone-7-production-api'],
  },
  {
    id: 11,
    shortLabel: 'Optional',
    title: 'Exam and Interview Track',
    description: 'Optional. For placement exams and technical interviews: the interview roadmap, with the Career Hub, mock tests and Daily Practice coding problems.',
    track: 'exam',
    slugs: ['career-interview-roadmap'],
  },
];
