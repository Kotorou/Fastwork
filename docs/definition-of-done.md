# Definition of Done

An item is Done only when every box is ticked. Unfinished items go back to the
Product Backlog and are not shown at the sprint review.

Staging is deployed from `main`, so item 6 is checked after the merge.
A merged PR is not Done until item 6 is ticked.

## Before merge

- [ ] **1. Code is reviewed and approved in a PR**
  - PR review: the branch rule on main requires at least 1 approval, and authors cannot approve their own PR
- [ ] **2. CI passes: build, lint and automated tests, including tests for new or changed behaviour**
  - CI: ci.yml is a required check on main, so a failed job blocks the merge. PR review: the reviewer finds at least one success test and one error test for the change
- [ ] **3. NFR #48 (personal data access): resumes and assessment results open only for the student, the job owner and the listed co-evaluators**
  - CI: role tests with student, job owner and staff admin accounts find 0 unauthorised views. Each blocked request returns 401 or 403 and no data
- [ ] **4. Required documentation is updated**
  - PR review: openapi.yaml matches changed endpoints, the ER diagram matches changed migrations, and a changed design decision has a new ADR
- [ ] **5. No secrets, credentials or real personal data are committed**
  - CI: the secret scan in ci.yml passes. PR review: seed data, test resumes and screenshots are synthetic

## After merge, on staging

- [ ] **6. The change is deployed to staging and its acceptance criteria are met there**
  - CI: the deployment triggered by ci.yml succeeds and /api/health responds. Staging: a member other than the author runs every Given/When/Then of the issue and records pass or fail in the PR
