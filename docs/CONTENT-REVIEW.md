# Content Review Checklist

Before marking any lesson `reviewStatus: "reviewed"` in its frontmatter, complete each step in this checklist:

- [ ] **Technical Accuracy**: All statements align with the official .NET 10 / C# 14 specifications.
- [ ] **Tested Code**: Every code snippet corresponds directly to a project under `/samples` that builds with `dotnet build -warnaserror` and passes all unit tests.
- [ ] **No Deprecated APIs**: No obsolete packages or superseded APIs (e.g., legacy `BinaryFormatter`, outdated `WebClient`, or unrecommended patterns).
- [ ] **Simple English & Tone**: Clear explanations, short paragraphs, relatable real-world analogies, and friendly tone suitable for beginners.
- [ ] **Pedagogical Structure** (platform first, code second):
  1. Goal
  2. Simple Explanation
  3. Real-world Analogy
  4. How It Works Under the Hood (runtime, framework, OS or service behaviour)
  5. Where You Meet This at Work
  6. When to Use It, When Not To (trade-offs)
  7. Code Example as illustration (with copy button) and walkthrough
  8. Common Mistakes & Fixes
  9. Try It on the Platform: a hands-on task on real tools with a "what you should see" check
  10. Optional Coding Drill
  11. Quiz, including at least one real-world scenario question
  12. Optional Exam & Interview Angle (only when there is a real note)
- [ ] **Enterprise & Interview Context**: Includes "Interview Alert" and "Enterprise Practice" callouts where relevant.
- [ ] **Accessibility & Design**: Code blocks have syntax highlighting; alt text on all figures; WCAG 2.1 AA compliant colors; mobile responsive.
- [ ] **Originality & Attribution**: 100% original prose. No plagiarized paragraphs. External links open with `rel="noopener noreferrer"`.
- [ ] **Frontmatter Complete**:
  - `title`
  - `module`
  - `order`
  - `duration` (in minutes)
  - `difficulty` (Beginner / Intermediate / Advanced)
  - `prerequisites`
  - `dotnetVersion` ("10.0")
  - `lastVerified` (YYYY-MM-DD)
  - `reviewStatus` ("reviewed" or "draft")
- [ ] **Reviewer Sign-off**: Signed off by a designated Karmatix technical reviewer.

