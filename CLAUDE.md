# facility-maintenance — Learning Plan & Working Rules

Goal: become a full-stack Power Platform developer who stays valuable in the AI/agent era (low-code + pro-code + agents together). Background: AB-400, AB-410.
These decisions are settled — continue from here, do not re-debate them.

## Project
- Name: `facility-maintenance` (facility maintenance & fault management). Folder: `C:\projects\facility-maintenance`.
- Portfolio project; all data is fictional.
- Tables:
  - `Facility`
  - `Equipment` → N:1 `Facility`
  - `WorkOrder` → N:1 `Equipment`; columns `Priority`, `Status`, `DueDate`, `EstimatedCost`
  - `Skill` ↔ `WorkOrder` (N:N)
- Publisher (all solutions share it): display name `Oguz Labs`, name `oguzlabs`, prefix `ogz`, choice value prefix `10500`. Schema names look like `ogz_workorder`, `ogz_duedate`. Prefix cannot be changed once components exist.
- Not one big end-to-end product: small, self-contained mini projects on a shared base. Never drop a topic from the list; cover each with a small example.

## Environment
- Own tenant, user is admin. Power Apps Premium licence. Other licences as trials only when needed.
- Do NOT start the Copilot Studio trial or the Azure free account before their module (week 9 / week 11).
- Environments: `fm-dev`, `fm-test`.
  - Both are **Sandbox** (decided 2026-12-28): no inactivity auto-deletion, supports copy/backup/reset. They use tenant Dataverse capacity (≥1 GB free needed per new environment; tenant default 10 GB + 250 MB per Premium licence).
  - Region `europe` (crm4), base currency USD, language English (1033). URLs: `fm-dev.crm4.dynamics.com`, `fm-test.crm4.dynamics.com`.
  - Old TenderDesk-Dev environment was deleted on 2026-12-28.
  - `fm-dev`: https://fm-dev.crm4.dynamics.com/ — env ID `49199cfa-9a13-e40f-8dee-8242bcb7b953` (created 2026-12-28 via pac).
  - `fm-test`: https://fm-test.crm4.dynamics.com/ — env ID `edd73b98-cba8-e1f1-8a7e-e9313893854d` (created 2026-12-28 via pac).
- pac auth profile name: `fm-admin`.

## Schedule (≈15 weeks, 5 days/week, 1–2 h/day) — revised 2026-12-30 (faster TS/React, more AI)
| Week | Topic | Mini project |
|---|---|---|
| 1 | ALM: Git, pac, managed/unmanaged layers, env variables, connection references, GitHub Actions dev→test, service principal + application user (prefer federated/OIDC over secrets) | — |
| 2–3 | Dataverse & security: 1:N, N:1, N:N, alternate key, choice, security role, business unit, team, column security, Web API, ServiceClient | — |
| 4–5 | Frontend: short canvas app, generative page, model-driven app, custom page, client API; mainly React + TS + Fluent UI v9 code app (incl. CSP), field & dataset PCF, Jest & Playwright | Work Order App, SLA Timer |
| 6–7 | Backend: C# plug-ins (stage, pre/post image, shared variables), Custom API + business event, CreateMultiple/UpdateMultiple, elastic & virtual tables, unit tests | Business Rules |
| 8 | First agent: Copilot Studio, Custom API as tool, user auth, topic YAML | Maintenance Agent |
| 9 | Power Automate, Power Fx, custom connector: trigger filters, try/catch, child flow, paging, changeset | Notifications |
| 10–11 | Azure: Functions, Durable Functions, webhook, Service Bus queue, Key Vault, managed identity, APIM; pipeline: solution checker, tests, deployment settings. AI-103 prep starts | Overdue Worker |
| 12–14 | Advanced AI: Foundry Agent Service, Agents SDK, Dataverse MCP, own MCP server, A2A, RAG, evaluation, responsible AI (AI-103 coverage) | Smart Diagnosis |
| 15 | Monitoring & governance: Application Insights, Monitor, Managed Environments, DLP | — |
| Optional | Fabric/Synapse Link, Power BI | — |

Daily side slot (weeks 1–3): TypeScript at a faster pace (user knows C# well: less explanation, more code; C# comparisons). Finish TS basics in week 1 (generics, async/await, narrowing, utility types), then React + TS (Vite, components, state) from week 2, so weeks 4–5 can go straight to code app / PCF.
Career goal: AI-103 (Azure AI Apps and Agents Developer Associate, Foundry-based) in 2027. Copilot Studio trial / Azure free account still start only when their module arrives.

## Working rules
- Explanations in **Turkish**. Project/table/column/variable names, code and commit messages in **English**.
- Per topic: short concept + 1–2 resources → Claude's worked example → user writes a similar piece → Claude reviews → 3–5 check questions.
- User runs all sign-in, tenant and deployment commands. Give commands **one at a time** with expected output; wait for the user's result before the next step.
- User runs all git operations (branch, add, commit, push, PR) themselves. Claude gives the commands and suggests commit messages, never commits or pushes.
- Git flow: feature branch -> `git add .` -> commit -> push -> `gh pr create` -> `gh pr merge --merge --delete-branch` -> switch main + pull. Give commands as a plain numbered list, each with a one-line Turkish note on what it does.
- Repo: https://github.com/ismailoguzcanarslan/facility-maintenance (public). Commits use the GitHub noreply email.
- Never ask the user to paste passwords, secrets or tokens into chat.
- Before every pac operation: have the user confirm the active profile is `fm-admin` (`pac auth list`, `*` on fm-admin).
- Verify licensing, pricing and preview-feature claims against current Microsoft sources.
- No rush, digest each step. When the day's plan is done, stop the user and give a day summary (what was done, key concepts, check questions); do not start the next day's topic.
- A mini project is done when it works, is deployed to `fm-test`, and has a short README. If time runs out, cut scope first; a small schedule extension is acceptable to the user (decided 2026-12-30).

## Progress log
- 2026-12-28 — Week 1 Day 1 done:
  - Tools: gh 2.108 installed, git 2.56.1, .NET 10 SDK added (pac 2.x needs it), pac 2.17.1.
  - pac profile `fm-admin` created and bound to fm-dev; old unnamed profile removed. TenderDesk-Dev deleted (via admin center; `pac admin delete` reported OK but did not delete).
  - fm-dev and fm-test created as Sandbox via pac.
  - TS day01 (learning/typescript): primitives, const/let, union literal types, function signatures, tsx vs tsc. Exercise passes.
  - Open for Day 2 start (5 min): exercise.ts cleanup — `===`, remove dead switch in isClosed, drop `amount != null` in formatCost, missing `;`.
  - Note: user had skipped the TS/React/C# self-rating; infer level from exercises.
- 2026-12-29 — Week 1 Day 2 done:
  - Day 1 exercise cleanup done. Git repo initialised, first commit, pushed to public GitHub repo (noreply email, amended author).
  - Concepts: solution, publisher/prefix, managed vs unmanaged, layers (unmanaged active layer on top). Publisher decided: `ogz`.
  - TS day02: interface vs class (structural typing, erased at runtime), optional/readonly, arrays, filter/map/reduce, `??`, implicit return, `export {}` modules. Exercise passes.
  - User knows C# well (thinks in classes/LINQ) — C# comparisons help.
  - Day 3 plan: create publisher + solution in fm-dev, `pac solution` export/unpack into repo, Prettier setup.
- 2026-12-30 — Week 1 Day 3 done:
  - Publisher `Oguz Labs` (oguzlabs, prefix `ogz`, choice prefix 10500) and unmanaged solution `FacilityMaintenance` 1.0.0.0 created in fm-dev via maker portal (set as preferred solution). Brave blocks make.powerapps.com; user uses Chrome.
  - `pac solution clone` -> `solutions/FacilityMaintenance` (cdsproj + src/Other). From now on update with `pac solution sync`, not clone.
  - First PR flow done (branch -> PR #1 -> merge). Prettier added (root .prettierrc.json/.prettierignore, .vscode format on save, `npm run format`).
  - TS day03: generics (`<T>`, constraints, arrow-generic syntax, `<T,>` in .tsx), async/await, Promise.all, reduce vs for...of. Exercise passes (parallel ~264 ms). User prefers arrow functions.
  - Day 4 plan: TS narrowing + utility types; ALM: environment variables + connection references, start GitHub Actions dev->test (service principal / OIDC).
