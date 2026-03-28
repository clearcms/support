# ClearCMS Plane Project Management

## Workspace
- **Slug:** clearcms
- **ID:** 8970dfdf-7520-4845-98a8-3bec9765aeee

## Projects

| Project | ID | Identifier |
|---------|-----------|------|
| ClearCMS Core | 69ce8d1e-f03b-44fa-9272-25f6e5494a0d | CLEAR |
| ClearCMS Console | e5450e6d-11cc-4987-b0e7-6d5b8e676452 | CON |
| ClearCMS Docs | f09f278c-32d0-4d20-87e7-6c8b5d97e7b5 | DOCS |
| ClearCMS Packages | 88e7f6c9-c377-4dac-9829-2477d00525eb | PKG |
| ClearCMS UI | b8559427-80f2-4ff7-87d7-c4d748f38998 | UI |

## Core Epics

| Epic | ID | Owner | Scope |
|------|----|-------|-------|
| Critical Bug Fixes (v1.0 Blockers) | 9d21ab5c-1e01-4cbe-92de-33a6788826da | Shared | Core |
| Design Token System Fixes | 4f3f1142-b3fc-410f-99b4-e61112b8f285 | Agent | Core |
| Section Audit & Token Fixes | f06f0a94-a9a2-42b6-b280-e257c6ad93bc | Agent | Core |
| Editor Top Bar + Right Panel Redesign | e225af18-c044-4bc9-8ed9-7db201e6edb2 | Marko | Core |
| Admin Shell Redesign | 112ffaf9-e8a4-4f50-bf40-68045848e255 | Dev | Core + Console |
| Editor Left Panel Redesign | bbd77ff4-3350-4271-bcac-4db583d4ff2a | Marko | Core |
| Site Template System | b42cfc02-7a1d-47b7-8256-ead172cbfd93 | Shared | Core + Console |
| Onboarding First-Time Experience | ff9e9fd9-4f9a-4fab-8cfe-1767bfe2c2f3 | Shared | Core + Console |

### Epic Work Order (dependencies)
1. Critical Bug Fixes + Design Token Fixes (parallel, agents)
2. Section Audit (agents, once tokens fixed)
3. Editor Top Bar + Right Panel (Marko, hands-on)
4. Admin Shell Redesign (Dev, while Marko does editor)
5. Editor Left Panel (Marko, after top bar stable)
6. Site Template System (after sections clean)
7. Onboarding (after templates)

## Core Modules (product areas)

| Module | ID |
|--------|----|
| Page Editor | 4e2395cf-8ee3-41e6-ab0f-5ccd39b3007d |
| Admin Shell | 69b34109-aa40-43b4-a0d3-c28b5cd5f3e4 |
| Design System | 5403f20e-d052-49aa-81a8-08a1978d81f0 |
| Sections & Primitives | 881fee9b-a84a-40c1-8cd6-5632abd3103f |
| Collections & Content | 1f60d1d3-a60a-4cdf-963c-e3469c0e4439 |
| Headless API | cc67676d-0002-4b0f-8f31-4b31e8fb8bb5 |
| Bridge Mode | 46e502c3-8923-4840-aca0-abd60aa6c5ae |
| Editor Core | 697e435f-d8ab-40a8-8ffd-890af345244e |
| Inline Editing | 3f1153de-7ff2-402d-ad34-3689eff5e613 |
| Editor Permissions | 64ae29ea-b63e-4a8a-bb26-406a0232c80b |
| Open Source Prep | 2472bd50-d895-42f8-a085-7083b3959b80 |

## Milestones

| Milestone | Core ID | Console ID | Target |
|-----------|---------|------------|--------|
| v1.0 — First Public Release | 3d6d8960-ed3b-4d4a-8955-2b382f381d90 | cde8a97f-b98b-42da-9b9c-e55d1f9edaa0 | 2026-05-04 |
| v1.1 — Post-Launch Polish | 26c45b1d-b735-49af-96e1-4a46b6578bbc | 4135e124-6a48-4d1a-9a2a-75c34422e920 | 2026-06-30 |
| v2.0 — Open Source / Enterprise | 9bf0805f-c68f-4709-a536-f4b8078ed818 | 61fc96a9-7e58-433f-ae75-7e11298ec67c | TBD |

## Workflow Labels (same names in Core + Console)

| Label | Core ID | Console ID | Use |
|-------|---------|------------|-----|
| agent-ready | 6047e9c2-ec86-4faa-8639-8917e9a7c66f | b2d49772-e28d-4dfc-9e85-452fb2e33694 | Agent can ship autonomously |
| hands-on | 99fad235-2185-4730-a765-e44cd6446c55 | 28d2e5af-085b-49a1-a8c2-2fb6bf91f09d | Needs collaborative session |
| needs-design | 70873dc4-a57f-4994-9748-1a17e27a7ce4 | 82e346e1-c787-4679-b4c3-f0e5ef2ea0e4 | Design thinking first |
| blocked | 6e09cf5e-c35f-41e6-9f76-8b117f2a544c | 6dc21ac9-3a89-4188-a32a-37d2f9895770 | Waiting on dependency |
| quick-win | 19663f0f-512c-47aa-aca8-378521a86adb | dce8d16c-a5b7-43f0-80f4-bb56c55c29a3 | Under 30 min |

## Core States

| State | ID | Group |
|-------|----|-------|
| Backlog | 1acca158-e457-4326-b612-b1d2733a8b1d | backlog |
| Todo | 1215cfc7-9f33-4ac2-89bd-9276dd223850 | unstarted |
| In Progress | 9f275a31-26e4-413f-9679-35354c663d62 | started |
| Done | 3736606b-447e-4b6c-8986-1cc7fa03d363 | completed |
| Cancelled | b4e8a350-bdd7-45bc-9011-6044eb72bb5e | cancelled |

## How We Work

### Structure
- **Modules** = permanent product areas (what part of the product)
- **Milestones** = version targets with deadlines (v1.0, v1.1, v2.0)
- **Epics** = feature-level goals that group related items
- **Labels** = workflow type (who does it, how)
- **Cycles** = archived, not used for sprints

### Daily workflow
1. Filter by Milestone (v1.0) to see what needs shipping
2. Filter by Label (agent-ready) to find items for autonomous agents
3. Filter by Label (hands-on) for collaborative sessions
4. Filter by Epic to see progress on a specific feature
5. Filter by Module to see all work in a product area

### Rules
- Always assign items to a Module and Milestone
- Always label items (agent-ready, hands-on, needs-design, blocked, quick-win)
- Link items to Epics when they're part of a feature
- Use Plane MCP tools for queries — always paginate (API caps at 100/page)
- When creating items, include: description with relevant file paths, priority, assignee
- Console stays on Vercel. Only Core targets Cloudflare migration.

### Marko (lead)
- ID: dae0a195-a051-4e56-9946-ddd3e08de96e
- Works across all repos, focuses on editor UI (hands-on)

## Quick Queries
- Open v1.0 items: `list_work_items(project_id="69ce8d1e...", state_groups=["backlog","unstarted","started"], limit=50)`
- Items by epic: `update_work_item` parent field links items to epics
- Items by module: `list_module_work_items(project_id="69ce8d1e...", module_id="...")`
