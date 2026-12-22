Mám k dispozici celou historii vývoje (617 commitů, červen–prosinec) a nyní čtu rozhodovací dokumenty a statistiky PR, abych je porovnal s osnovou.

Mám dost podkladů; ještě jeden rychlý pohled na zamítnuté alternativy u přechodu katalogu na Postgres a píšu shrnutí.

Your outline covers the main arcs. From the git history (617 commits, 22 June – 14 December), the decision docs and my notes, these are the things I'd add, most important first.

## Missing from the outline

1. **Integration came late.** Services were built in parallel for about six weeks; the first end-to-end run was 10 August. The integration PR (#85, 155 files) found that every indexer call to dal and catalog returned 401 because of a wrong auth header, plus field-name drift between services. This is the counterweight to your ownership takeaway: owned services need shared contract tests and an early walking skeleton.

2. **"No person reviews code" was a dated decision (13 October, #180).** Median time a merged PR stayed open:

   | Month     | Merged PRs | Median hours open |
   | --------- | ---------- | ----------------- |
   | July      | 49         | 40                |
   | August    | 46         | 54                |
   | September | 14         | 161               |
   | October   | 23         | 0.8               |
   | November  | 45         | 9                 |
   | December  | 22         | 2                 |

   The median merged PR was about 1,000 changed lines all along, and several were 40–70k, so human review was never realistic. The human moved to testing behaviour instead (the human-test gate, then `/nomox-qa` in December). The AI reviewer also blocked its own introduction PRs for self-grading loopholes; one is recorded as an accepted risk.

3. **You measured late.** The Spider and BIRD harnesses merged on 14 October, four months in. Spider could not show value (a clean schema answers its questions); BIRD could. Documents only went into table indexing behind a threshold of +5 pp on BIRD. The results are gitignored, so I could not see the numbers; the post needs them.

4. **The cost of free LLM compute.** You went from MetaCentrum cluster jobs to the e-INFRA HTTPS API on 3 August. Model aliases were then retired without notice (glm-5.2 in October, qwen3.5 in November), and a reindex still reported success with nothing described. Two demos lost hours to this. The limit of four parallel requests per key also stalled review panels.

5. **Subtraction as a product decision.** #190 deleted 2,686 lines of UI: merge, retire, metrics, domains, pricing and confidence. BI was demoted to an add-on, and MCP (10 August) became the main product surface. This fits your "fallacy of UI" point.

6. **Enterprise hardening with no customer.** RLS, envelope encryption, per-service roles, SSO/SAML, masking, sensitivity policy and profiling levels were all built without a customer asking. That this supports your "too generic without stakeholders" section is my reading, not something the repo states.

7. **Agentic loop beats beyond sandboxing and pi.** Each of these is in the repo:
   - It was built in a private sandbox fork and ported in one 41k-line PR (#147, 10 October).
   - Tests are written first and locked; guardrails redirect the agent instead of ending its turn.
   - `LEARNINGS.md` feeds past mistakes back into worker prompts.
   - Subagents were pinned to cheaper models (#116); the repo records four Explore agents costing 28.7M tokens.
   - Free workers time out on large units, so unit sizing became a skill.
   - Parallel sessions overwrote each other's branches until every task got its own worktree.

8. **`CLAUDE.md` invariants became the real specification.** They work as both onboarding and spec, for people and agents. Commits with a Claude co-author went from 16% in July to about 75% in September.

9. **Team rhythm.** Commits per month were 125, 103, 80, 73, 152, 61 (July–December). September was almost entirely two people, and you had 4 commits that month. This is useful data for the dynamic-team section.

## Corrections to existing sections

- **Monorepo:** this repo starts on 23 June with "copied the services into one repository", so the microservices era is not in this history. The shared `nomox_semantics` package still lives in its own repo and its version pins kept breaking CI.
- **Ontology:** the catalog ran on Oxigraph (RDF) plus Qdrant from July and was replaced on 18 September in one PR (#143, 71k changed lines) by normalised Postgres with pgvector.
  - The design doc says it was synthesised from three designs, four adversarial reviews and a judge's verdict.
  - Oxigraph was rejected for having no constraints, no RLS, load-modify-save writes and replay-based history.
  - Qdrant was dropped so there is one store, with RLS covering vectors too.
  - The human-curation model was reversed the day before merge.
