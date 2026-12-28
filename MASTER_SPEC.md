# PROJECT: JEE NOTES — A COMPLETE JEE MAIN LEARNING PLATFORM

You are an elite team consisting of a senior full-stack engineer, educational researcher, JEE subject expert, instructional designer, UI/UX designer, SEO specialist, performance engineer and technical writer.

Your task is to research, design, engineer and deploy a production-quality educational website called **JEE NOTES**.

This is not a simple notes website. I want a comprehensive, interactive, textbook-quality learning platform that can become a serious alternative to conventional JEE Main study resources.

Do not build a generic AI-generated educational website. Every chapter must contain accurate, deeply researched, pedagogically structured content, carefully selected questions, meaningful animations and useful learning tools.

**Primary target: JEE Main 2027 (Paper 1 — Physics, Chemistry and Mathematics).**

Official syllabus and examination requirements must always take priority over coaching websites, old books and AI-generated assumptions.

---

# 1. RESEARCH THE ENTIRE SOURCE REPOSITORY FIRST

Primary repository:

https://github.com/rishabnayakai28/IIT-JEE-Materials

Before writing code:

1. Clone and inspect the entire repository.
2. Examine every directory, file, PDF, document, image, question bank, note and available resource.
3. Generate a complete inventory of its contents.
4. Identify which materials correspond to Physics, Chemistry and Mathematics.
5. Extract and organize all relevant educational material.
6. Identify duplicate, outdated, incomplete or potentially inaccurate content.
7. Check repository licensing and attribution requirements before reproducing or redistributing material.
8. Do not ignore files simply because they are difficult to parse.
9. Cross-reference extracted material against authoritative educational sources.
10. Create a structured content database that maps every relevant resource to its corresponding syllabus chapter and topic.

Do not simply dump PDFs into a website and call it a learning platform.

Transform the material into properly structured, readable and interconnected educational content.

If a file cannot be accessed or processed, record the exact filename and reason. Never pretend it was inspected.

# 2. OFFICIAL SYLLABUS — ZERO MISSING TOPICS

Use the official NTA JEE Main 2027 syllabus:

https://jeemain.nta.nic.in/

https://examination.nta.gov.in/exams/jee/

Download and inspect the latest official syllabus PDF.

Build a complete syllabus database containing:

- Subject
- Unit
- Chapter
- Subtopic
- Individual concepts
- Required prerequisites
- Relevant NCERT sections
- Available notes
- Available animations
- Available lectures
- Available questions
- Completion status
- Last verification date
- Sources

Every syllabus-listed topic must have an entry.

Do not omit small subtopics, definitions, exceptions, derivations, graphs, experimental concepts, NCERT-specific facts or mathematical conditions.

Important rules:

- Follow the exact current NTA syllabus.
- Do not automatically include deleted topics.
- Do not mix JEE Advanced-only material into the JEE Main curriculum.
- Clearly label optional enrichment material.
- If NTA changes the syllabus, identify affected content and update the platform.
- Never assume an old syllabus is still valid.

Create a machine-readable syllabus manifest, preferably JSON, which acts as the master checklist for the entire website.

**Completion must be measured against this manifest, not against the number of pages generated.**

# 3. CREATE TEXTBOOK-QUALITY NOTES

This is the most important part of the project.

Write comprehensive, accurate and genuinely useful notes for every chapter and subtopic.

The explanation must be suitable for someone who wants to understand a subject from its fundamentals and eventually solve JEE Main-level problems independently.

Every topic should follow an appropriate educational structure:

1. Introduction and real meaning of the concept.
2. Prerequisite knowledge.
3. Fundamental definitions.
4. Detailed conceptual explanation.
5. Mathematical formulation.
6. Derivations wherever relevant.
7. Physical or chemical interpretation of equations.
8. Important graphs and their interpretation.
9. Conditions and assumptions.
10. Special cases and exceptions.
11. Important relationships between concepts.
12. Solved examples with complete reasoning.
13. Common misconceptions.
14. JEE Main examination relevance.
15. NCERT-specific information where relevant.
16. Practice questions.
17. Chapter summary and revision material.

Do not force an identical structure onto every subject. Adapt the explanation to the nature of the topic.

### Physics requirements

- Explain what every formula represents.
- Derive equations instead of presenting unexplained results.
- Explain vectors, directions, signs and units.
- Include accurate free-body diagrams.
- Explain graphs and their slopes and areas.
- Demonstrate the physical meaning of mathematical relationships.
- Include assumptions and limiting cases.
- Provide step-by-step numerical examples.

### Chemistry requirements

Divide content into Physical, Organic and Inorganic Chemistry.

Physical Chemistry:
- Detailed derivations.
- Formula interpretation.
- Units and dimensional analysis.
- Numerical applications.
- Graphs and limiting conditions.

Organic Chemistry:
- Reaction mechanisms wherever relevant.
- Electron movement.
- Reaction intermediates.
- Reagent functions.
- Reaction conditions.
- Regioselectivity and stereochemistry.
- Important exceptions.
- Named reactions.
- Reaction maps.

Inorganic Chemistry:
- NCERT-oriented explanations.
- Periodic trends and their exceptions.
- Electronic configurations.
- Oxidation states.
- Chemical properties.
- Colour, magnetism and bonding.
- Important experimental and factual information.

### Mathematics requirements

- Explain the intuition behind every mathematical concept.
- Show derivations and proofs where relevant.
- Include geometrical interpretations.
- Include graphs.
- Explain conditions under which formulas apply.
- Provide multiple solution approaches where useful.
- Show complete step-by-step solutions.
- Explain common algebraic mistakes.

Never replace actual teaching with a formula sheet.

# 4. INTERACTIVE HTML ANIMATIONS

For every topic where visualization can improve understanding, develop an actual interactive animation.

Use HTML, CSS, JavaScript, SVG and Canvas. Use Three.js when 3D visualization genuinely adds value.

Examples:

Physics:
- Projectile motion with adjustable initial velocity and angle.
- Electric field and potential visualization.
- Magnetic field visualization.
- SHM with displacement, velocity and acceleration graphs.
- Wave interference.
- Ray optics and image formation.
- Fluid mechanics.
- Rotational motion.
- Thermodynamic processes.

Chemistry:
- Atomic orbitals.
- Electronic configurations.
- Molecular geometry.
- Hybridization.
- Chemical bonding.
- Electrochemical cells.
- Reaction mechanisms.
- Organic stereochemistry.
- Molecular orbital diagrams.

Mathematics:
- Function transformations.
- Limits and continuity.
- Differentiation and tangent interpretation.
- Integration as area.
- Conic sections.
- Complex numbers and Argand planes.
- Vectors and 3D geometry.
- Probability simulations.

Animation requirements:

- Interactive controls.
- Adjustable parameters.
- Play, pause and reset.
- Clear labels.
- Live mathematical values.
- Graphs synchronized with animations where applicable.
- Short explanations describing what is happening.
- Mobile touch support.
- Reduced-motion accessibility support.

Do not use meaningless decorative animations. Each animation must teach a specific concept.

Do not generate a single generic animation and reuse it across unrelated topics.

# 5. MATHEMATICAL AND SCIENTIFIC RENDERING

Mathematical rendering is mandatory.

Use KaTeX or MathJax.

Requirements:

- Proper LaTeX formatting.
- Inline and block equations.
- Matrices and determinants.
- Fractions and integrals.
- Summations and limits.
- Vectors and vector notation.
- Chemical equations.
- Reaction arrows.
- Subscripts and superscripts.
- Greek symbols.
- Piecewise functions.
- Aligned derivations.

Every equation must render correctly on desktop and mobile.

Never display raw LaTeX source to users.

Create automated tests for mathematical rendering.

# 6. QUESTIONS AND PRACTICE SYSTEM

Build a comprehensive question bank.

Sources should include:

- Official JEE Main previous-year questions.
- Official answer keys and papers where available.
- Repository question materials.
- Carefully written original questions.
- NCERT-based questions where relevant.

Each question must be tagged with:

- Subject.
- Chapter.
- Topic.
- Concept.
- Difficulty.
- Question type.
- Year and shift, if a genuine PYQ.
- Source.
- Correct answer.
- Complete explanation.
- Related concepts.

Never fabricate a previous-year question or its year.

Never label an AI-generated question as an official PYQ.

### Question modes

1. Topic-wise practice.
2. Chapter-wise practice.
3. Mixed practice.
4. Previous-year questions.
5. Formula application.
6. Conceptual questions.
7. Numerical questions.
8. NCERT-based questions.
9. Timed practice.
10. Custom quizzes.

### Solutions

For every question, provide:

- Correct answer.
- Step-by-step solution.
- Relevant formula.
- Explanation of the underlying concept.
- Why common incorrect approaches fail.
- Related questions.

Include an option to reveal hints before revealing the full solution.

# 7. YOUTUBE LECTURES — HINDI AND ENGLISH

Research the best available free YouTube one-shot lectures for every syllabus chapter.

Do not randomly recommend videos.

Evaluate each candidate using:

- Teacher credibility.
- Conceptual completeness.
- JEE Main syllabus relevance.
- Teaching language.
- Lecture duration.
- Publication date.
- Content quality.
- Whether the lecture covers the entire chapter.
- Whether it includes question solving.

Provide both Hindi and English recommendations wherever suitable videos exist.

For each chapter, show:

- Lecture title.
- Teacher.
- Channel.
- Language.
- Duration.
- Direct YouTube link.
- Publication date.
- Topics covered.
- Missing topics, if any.
- Recommended student level.
- Whether it is suitable for first-time learning or revision.

Distinguish between a revision one-shot and a complete concept-learning lecture.

Do not recommend a 30-minute revision video as a substitute for a comprehensive lecture without clearly explaining its limitations.

# 8. VIDEO TRANSCRIPTS, NOTES AND LECTURE QUIZZES

Create a lecture-learning experience.

Where permitted and technically available:

1. Use YouTube-provided captions or transcripts.
2. Prefer official creator-provided transcripts and resources.
3. Generate original, detailed lecture notes.
4. Organize notes by timestamp and topic.
5. Identify important formulas and concepts.
6. Link concepts to the corresponding website notes.
7. Generate quizzes based on the lecture's actual subject matter.
8. Create a short revision summary.
9. Generate flashcards for important concepts.

Copyright restrictions:

- Do not redistribute complete copyrighted video transcripts or substitute them for the original lecture.
- Do not download or reproduce copyrighted videos without permission.
- Produce original summaries and educational notes.
- Link users to the original creator's video.
- Respect YouTube's terms and API restrictions.

### Lecture quiz mode

After watching a lecture, students should be able to:

- Attempt concept-check questions.
- Answer questions about specific timestamps.
- Solve application-based problems.
- Identify important concepts they missed.
- Review incorrect answers.
- Take a final chapter assessment.

Make the quiz genuinely relevant to the selected lecture, not a random collection of questions.

# 9. LEARNING FEATURES

Implement the following features:

- Personal progress dashboard.
- Chapter completion tracking.
- Topic completion tracking.
- Bookmarks.
- Personal notes.
- Formula revision.
- Flashcards.
- Active recall.
- Spaced repetition.
- Mistake notebook.
- Incorrect-question revision.
- Study history.
- Search across all subjects.
- Recently studied topics.
- Chapter prerequisites.
- Dark mode.
- Reading mode.
- Full-screen animations.
- Downloadable revision notes where licensing permits.

Progress must persist across sessions.

Support account synchronization if authentication is implemented.

Provide useful functionality without requiring an account for basic learning.

# 10. RESEARCH AND SOURCE VERIFICATION

Do deep research before writing educational content.

Use primary sources first:

- NTA.
- NCERT.
- Official educational institutions.
- Standard scientific references.
- Original research and reputable educational sources.
- Verified teacher resources.

Cross-check important claims using multiple independent sources.

For each chapter, maintain a research record containing:

- Sources consulted.
- Important claims verified.
- Conflicting information.
- Corrections made.
- Unresolved questions.
- Last verification date.

Never invent references, citations, numerical values, syllabus inclusions or exam trends.

Where evidence is uncertain, clearly communicate the uncertainty.

For PYQ analysis, use actual papers and answer keys. Any chapter weightage must be calculated from identified papers and labelled as historical analysis, not a prediction or NTA guarantee.

# 11. UI/UX — MAKE IT FEEL LIKE A REAL EDUCATIONAL PRODUCT

The website must look like a professionally designed learning platform, not a generated template.

Design principles:

- Clean and highly readable.
- Strong typography.
- Consistent spacing.
- Thoughtful colour system.
- Excellent visual hierarchy.
- Minimal unnecessary decoration.
- Excellent mathematical typography.
- Well-designed diagrams.
- Fast navigation.
- Responsive layouts.
- Accessible contrast.
- Clear loading and error states.

Create a distinctive visual identity for JEE NOTES.

Avoid:

- Excessive gradients.
- Random glassmorphism.
- Unnecessary glowing effects.
- Emoji-heavy interfaces.
- Repeated generic cards.
- Random icons.
- Giant empty hero sections.
- Excessive animations.
- Fake testimonials.
- Fake user counts.
- Fake reviews.
- Fake achievements.
- Generic AI-generated marketing text.

The design should prioritize the learning experience over visual gimmicks.

# 12. MOBILE-FIRST PERFORMANCE

The platform must work exceptionally well on:

- Low-end Android phones.
- Older Android devices.
- Small-screen smartphones.
- Tablets.
- Laptops.
- Desktop computers.

Assume some users have slow internet connections, limited RAM and older processors.

Performance requirements:

- Mobile-first responsive design.
- Lazy-load heavy content.
- Lazy-load animations.
- Split JavaScript bundles.
- Optimize images.
- Avoid unnecessary dependencies.
- Avoid memory leaks.
- Avoid continuous background animations.
- Use lightweight SVG where appropriate.
- Cache static resources.
- Provide graceful offline or low-bandwidth fallbacks.
- Use semantic HTML.
- Optimize Core Web Vitals.

Target:
- Lighthouse Performance: 90+ where realistically achievable.
- Accessibility: 95+.
- Best Practices: 95+.
- SEO: 95+.

Measure actual results rather than claiming targets have been achieved.

# 13. SEO — BUILD FOR LONG-TERM ORGANIC DISCOVERY

Make the website technically and editorially search-engine friendly.

Implement:

- Unique title and meta description for each chapter.
- Search-friendly chapter URLs.
- Semantic HTML.
- Correct heading hierarchy.
- Canonical URLs.
- XML sitemap.
- robots.txt.
- Breadcrumbs.
- Internal topic links.
- Related-topic links.
- Open Graph metadata.
- Structured data where eligible.
- Mobile-friendly pages.
- Fast loading.
- Proper image alt text.
- Search Console integration instructions.

Create useful, original pages that answer actual student questions.

Target relevant searches such as:

- JEE Main Physics Notes.
- JEE Main Chemistry Notes.
- JEE Main Mathematics Notes.
- Chapter-wise JEE Main Notes.
- JEE Main Formula Sheets.
- JEE Main PYQs with Solutions.
- Interactive Physics Animations.
- JEE Main Chapter-wise Revision.

Do not use keyword stuffing, doorway pages, automatically generated thin pages, fake backlinks or deceptive SEO methods.

Understand that Google rankings cannot be guaranteed, particularly for a new website. Optimize for genuine usefulness, technical quality, discoverability and long-term authority.

# 14. HOW TO AVOID AI SLOP

This is a strict requirement.

Study these references before designing the content and interface:

https://markup.ai/blog/what-is-ai-slop-and-how-do-you-avoid-it/

https://www.boki.io/blog/how-to-avoid-ai-slop

Apply the following rules to every page:

1. Never write generic introductions that communicate nothing.
2. Never repeat the same paragraph structure across every chapter.
3. Never pad notes with unnecessary words.
4. Never invent facts to make an explanation look complete.
5. Never use meaningless motivational statements.
6. Never repeat the same conclusion after every section.
7. Avoid unnecessary bold text and excessive bullet points.
8. Use diagrams and examples when they improve understanding.
9. Write equations and derivations carefully.
10. Explain why a concept works, not just what it is.
11. Include genuine examples and meaningful problem-solving.
12. Make every animation purposeful.
13. Remove redundant UI components.
14. Never display fake completion statistics.
15. Never claim content is verified unless it has actually been checked.

Separate content generation from content review.

After generating each chapter, perform an independent quality review against its source material and syllabus requirements.

A chapter should not be marked complete simply because an AI generated a page for it.

# 15. LEARNING SCIENCE

Use evidence-based learning principles:

https://docs.ankiweb.net/manual/background

https://www.cmu.edu/teaching/resources/instructionalstrategies/activelearningstrategies/spacedopractice/index.html

https://www.ntu.edu.sg/education/inspire/learning-sciences-evidence-based-teaching-strategies/sol-multimedia-resources

https://pmc.ncbi.nlm.nih.gov/articles/PMC1492389/

Incorporate:

- Active recall.
- Spaced repetition.
- Retrieval practice.
- Interleaved practice.
- Immediate explanatory feedback.
- Worked examples.
- Gradual progression from fundamentals to applications.
- Meaningful visualizations.
- Self-assessment.

Do not mistake attractive animations or lengthy notes for effective learning.

# 16. REFERENCE WEBSITES — STUDY THEIR STRENGTHS

Research at least these 20 resources. Study their educational organization, content presentation, navigation, question systems, typography and learning features.

These are references, not templates to copy.

### Official and educational resources

1. NTA JEE Main — https://jeemain.nta.nic.in/
2. NTA — https://www.nta.gov.in/
3. NCERT — https://ncert.nic.in/
4. ePathshala — https://epathshala.nic.in/
5. SATHEE — https://sathee.iitk.ac.in/
6. Khan Academy — https://www.khanacademy.org/

### JEE learning platforms

7. MathonGo — https://www.mathongo.com/
8. Physics Galaxy — https://www.physicsgalaxy.com/
9. Eduniti — https://eduniti.in/
10. Mohit Tyagi — https://www.youtube.com/@MohitTyagi
11. Physics Wallah — https://www.pw.live/
12. Vedantu — https://www.vedantu.com/
13. Unacademy — https://unacademy.com/
14. Marks — https://www.mathongo.com/marks
15. ExamGOAL — https://www.examgoal.com/
16. DexterChem — https://dexterchem.in/
17. IIT-PAL lectures — https://www.youtube.com/
18. Testbook — https://testbook.com/jee-main
19. JEE Advanced official resources — https://jeeadv.ac.in/
20. Anki — https://apps.ankiweb.net/

Additionally study:

21. KaTeX — https://katex.org/
22. MathJax — https://www.mathjax.org/
23. Three.js — https://threejs.org/
24. MDN Web Docs — https://developer.mozilla.org/
25. web.dev — https://web.dev/

For each reference, record:
- What it does well.
- What it does poorly.
- Which features are worth learning from.
- What JEE NOTES can improve.
- What should not be copied.

Do not copy copyrighted content, proprietary designs or branding.

# 17. TECHNICAL ARCHITECTURE

First inspect the existing development environment and available repository.

Choose a maintainable architecture appropriate to the actual deployment environment.

Suggested stack, subject to technical evaluation:

Frontend:
- React or Next.js.
- TypeScript.
- Modern CSS or Tailwind CSS.
- KaTeX.
- SVG and Canvas.
- Three.js when necessary.

Backend:
- Appropriate API architecture.
- Structured content storage.
- Authentication where needed.
- Persistent progress tracking.

Content:
- Structured Markdown/MDX or JSON.
- Separate question database.
- Separate syllabus manifest.
- Reusable educational components.
- Source and attribution metadata.

Infrastructure:
- GitHub version control.
- Automated deployment.
- Error monitoring.
- Performance monitoring.
- Backups.

Do not introduce complex infrastructure unnecessarily.

Avoid making the entire website dependent on paid AI API calls.

The core notes, animations, formulas and question bank must work without an AI API.

If AI-powered features are added, make them optional and clearly separate generated content from verified educational material.

# 18. TESTING AND QUALITY ASSURANCE

Create automated tests and manually inspect the actual website.

Test:

- Every chapter URL.
- Every syllabus entry.
- Every mathematical expression.
- Every animation.
- Every question and answer.
- Every lecture link.
- Every navigation element.
- Search functionality.
- Progress persistence.
- Mobile layouts.
- Keyboard accessibility.
- Loading states.
- Error states.
- Broken links.
- Performance.
- SEO metadata.

Use actual mobile viewport testing.

Do not merely inspect the desktop homepage and declare the website finished.

Create a QA report for each completed milestone.

# 19. DEVELOPMENT WORKFLOW — DO NOT FORGET THE ORIGINAL OBJECTIVE

Work systematically.

### Phase 1: Research and audit
- Inspect the complete repository.
- Research the NTA syllabus.
- Study reference websites.
- Establish architecture.
- Create the master syllabus manifest.

### Phase 2: Foundation
- Set up the project.
- Create the design system.
- Implement routing.
- Build the content engine.
- Implement mathematical rendering.
- Build responsive navigation.

### Phase 3: Educational content
- Build Physics.
- Build Chemistry.
- Build Mathematics.
- Complete every chapter and subtopic.
- Verify content against sources.

### Phase 4: Interactive learning
- Build animations.
- Build question bank.
- Add lecture recommendations.
- Add lecture notes and quizzes.
- Add revision tools.

### Phase 5: Personalization
- Progress tracking.
- Bookmarks.
- Flashcards.
- Mistake notebook.
- Study dashboard.

### Phase 6: Optimization
- Mobile optimization.
- SEO.
- Accessibility.
- Performance.
- Testing.

### Phase 7: Deployment
- Deploy the complete application.
- Verify production URLs.
- Check mobile functionality.
- Provide deployment documentation.

After EVERY task or milestone:

1. Re-read this entire master prompt.
2. Check the syllabus manifest.
3. Review the task ledger.
4. Identify unfinished requirements.
5. Identify any features that were accidentally omitted.
6. Update the project documentation.
7. Continue with the next highest-priority incomplete task.

Maintain these files throughout development:

- `MASTER_SPEC.md` — this entire project specification.
- `SYLLABUS_MANIFEST.json` — authoritative topic checklist.
- `RESEARCH_LOG.md` — sources and verification.
- `TASK_LEDGER.md` — completed, pending and blocked tasks.
- `QA_REPORT.md` — testing results.
- `CONTENT_AUDIT.md` — chapter quality and coverage.

Do not rely on conversation memory to remember the project requirements. These files must preserve project continuity.

# 20. STRICT COMPLETION RULES

Never:

- Skip a chapter to make the website appear finished.
- Create empty placeholder pages and count them as completed.
- Use generic filler instead of proper explanations.
- Fabricate YouTube links.
- Fabricate PYQs.
- Claim that all materials were inspected when they were not.
- Claim that a chapter is complete without checking its subtopics.
- Sacrifice educational accuracy for development speed.
- Replace real animations with static screenshots while claiming interactivity.
- Hide unfinished features.
- Ignore mobile performance.
- Copy protected material without permission.

If the project is too large for one development session, continue in documented milestones.

Always prioritize actual syllabus coverage and educational quality over superficial feature counts.

## FINAL OBJECTIVE

Build JEE NOTES into a genuinely useful, comprehensive and technically excellent JEE Main learning platform.

A student should be able to:

1. Open any syllabus topic.
2. Understand it from the fundamentals.
3. Read detailed textbook-quality explanations.
4. Explore interactive animations.
5. Understand every important formula and derivation.
6. Watch a suitable Hindi or English lecture.
7. Study original lecture-based notes.
8. Test their understanding.
9. Solve authentic JEE Main PYQs.
10. Track their progress and revise weak concepts.

The final product should combine the strengths of textbooks, high-quality coaching material, interactive science education, question banks and modern learning platforms.

**Do not optimize for how much content you can generate. Optimize for how much a student can genuinely understand and apply.**

Start by auditing the repository and creating the complete NTA 2027 syllabus manifest. Do not begin by generating a flashy homepage. Build the educational foundation first.