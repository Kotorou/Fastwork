# Product Requirements: Fastwork – Work-Scholarship Job Platform

Last updated: 19 Dec 2026 · Owner: Product Owner · Client: Student Quality Development Unit (the course TA acts as client)

## Product Goal

> Lecturers, staff and units who hire work-scholarship students post jobs, select students and confirm hours in one place, and approved hours and assessed skills reach the scholarship system and ENGiNX without manual re-entry by the end of Release 2.

## Success metrics

| Metric | Baseline (today) | Target (Release 2) | How and when measured |
|---|---|---|---|
| Time for a job owner to publish a categorised job post | No central system today; jobs are announced manually on social media or students ask staff directly. Time per post is not recorded. | ≤ 5 min | Timed test using system timestamps from "start post" to "published", reported at the Release 1 and Release 2 reviews |
| Share of confirmed hours converted to work hours by the system using the category multiplier | No feature today (done manually) | 100% | Compare system results with test cases, reported at the Release 2 review |
| Share of skill results from works delivered to ENGiNX | 0% (no skill results sent today) | 100% | Count of skill results sent and shown in ENGiNX vs results assessed, reported at the Release 2 review |

These three metrics and their baselines are working assumptions until the lecturer confirms the figures (agreed with the TA on 19 Dec 2026).

## Releases

- **Release 1** (end of Sprint 2, tag v1.0.0 on Sun 7 Feb 2027): Lecturers, staff and job posters can post a categorised High Skill job, select a student, confirm the student's logged hours (converted by the category multiplier) and assess the student's skills, and students can apply, log hours and see their results.
- **Release 2** (end of Sprint 4, tag v2.0.0 on Sun 7 Mar 2027): Users can sign in with CMU OAuth, approved hours and assessed skill results reach the scholarship system and ENGiNX by API, and co-evaluators can confirm hours.

## Epics

- **Accounts and platform foundation**: walking skeleton and sign-in with mock accounts and roles (R1); sign-in with CMU OAuth (R2)
- **Work categories and incentive**: convert hours by the multiplier of each category (R1); new-category request and skill-credit incentive (R2)
- **Job posting system**: create and publish a job post with criteria, category, screening questions and job detail (R1); edit or close a job post (R2)
- **Application and selection**: students apply with profile, resume and screening answers, and job owners select students (R1); withdraw an application (R2)
- **Skill assessment**: sPLO rubric and a level for each skill given by the job owner (R1); rubric summary before applying (R2)
- **Time logging and approval**: log check-in and check-out with what the student has done, and the job poster confirms hours with feedback (R1); co-evaluator confirms hours (R2)
- **Transfer work hour to Scholarship**: transfer work hours to the scholarship system by API with transfer status (R2)
- **Transfer skills to ENGiNX**: transfer skills to ENGiNX by API with transfer status (R2)

The full ordered backlog is on the Product Backlog board (see Links).

## Out of scope

Payment of scholarship money, checking availability and required hours per scholarship level, and a mobile app.

## Links

[Product Backlog board](https://github.com/users/Kotorou/projects/2) · [Notion team space](https://app.notion.com/p/261361-SD-Fastwork-42bcf33eb70d80b9bbd7f874d425702c?source=copy_link) · [GitHub repository](https://github.com/Kotorou/Fastwork)
