## 1. System Context Diagram (C4 Level 1)

```mermaid
flowchart LR
  student["<b>Student</b><br/>[Person]"]
  owner["<b>Job owner</b><br/>[Person]"]
  staff["<b>Unit staff</b><br/>[Person]"]
  coeval["<b>Co-evaluator</b><br/>[Person, Release 2]"]

  sys["<b>Fastwork</b><br/>[System]<br/>Job posts, selection,<br/>work hours and<br/>skill assessment"]

  cmu["<b>CMU account login</b><br/>[External, Release 2]"]
  schol["<b>Scholarship system</b><br/>[External, Release 2]"]
  enginx["<b>ENGiNX</b><br/>[External, Release 2]"]

  student -->|"Job applications, resumes,<br/>time logs, view results"| sys
  owner -->|"Job posting, applicant selection,<br/>hour approval, skill assessment"| sys
  staff -->|"Manage categories<br/>and multipliers"| sys

  coeval -.->|"Confirm work hours"| sys
  sys -.->|"Sign-in requests"| cmu
  sys -.->|"Approved work hours"| schol
  sys -.->|"Assessed sPLO skills"| enginx
```


## 2. Containers (C4 level 2)
```mermaid

flowchart LR
  student["<b>Student</b><br/>[Person]"]
  owner["<b>Job owner</b><br/>[Person]"]
  staff["<b>Unit staff</b><br/>[Person]"]

  subgraph fw["Fastwork (Release 1)"]
    web["<b>Web app</b><br/>[React 19, TypeScript, Vite]<br/>Pages for every role"]
    api["<b>API</b><br/>[Node.js, Express 5, TypeScript]<br/>Business rules, access control,<br/>hour conversion and skill assessment"]
    db[("<b>Database</b><br/>[PostgreSQL 17]<br/>Application data<br/>and resumes")]
  end

  student -->|"Job applications, resumes,<br/>time logs, view results<br/>[HTTPS]"| web
  owner -->|"Job posting, applicant selection,<br/>hour approval, skill assessment<br/>[HTTPS]"| web
  staff -->|"Manage categories,<br/>multipliers<br/>[HTTPS]"| web

  web -->|"API requests and file uploads<br/>[HTTPS/JSON, multipart]"| api
  api -->|"Reads and writes<br/>[SQL]"| db
```


  | Container | Technology | Responsibility | Runs on |
|---|---|---|---|
| Web app | React 19, TypeScript, Vite | Provides user interfaces for each role and communicates with the API. | Render static site / Faculty VM |
| API | Node.js, Express 5, TypeScript | Handles business logic, authentication, access control, hour conversion, skill assessments and audit logs. | Render web service / Faculty VM (Docker) |
| Database | PostgreSQL 17 | Stores user accounts, job posts, applications, resumes, work hours, skill assessments and audit logs. | Neon / Faculty VM (Docker with persistent volume) |





## 3. Deployment

### Staging
The web app and API will run on Render, while PostgreSQL will run on Neon in Singapore. Requests to `/api` will be forwarded to the backend. Staging will use synthetic data only.

### Production
Production is planned to run on a faculty VM using Docker Compose behind HTTPS. This is pending confirmation (#52). Render and Neon will be used as fallback options.

### CI/CD
GitHub Actions (`.github/workflows/ci.yml`) will run secret scanning, build, lint and tests. After a successful merge to `main`, the workflow will apply database migrations, trigger deployment and check `/api/health`.

### Secrets and configuration
Staging secrets will be stored in Render environment variables and GitHub Actions secrets. Production will use protected `.env` files. Only `.env.example` will be committed to the repository.

### Database backup and reset
Staging will be reset using `npm run db:reset` with synthetic data. Production will use nightly encrypted `pg_dump` backups, retained for 14 days, with an off-site copy and a tested restoration procedure.








## 4. Data Model

erDiagram

```mermaid
erDiagram
  users ||--o{ sessions : "signs in with"
  users ||--o| student_profiles : "has"
  users ||--o{ jobs : "posts"
  users ||--o{ notifications : "receives"
  student_profiles ||--o{ resumes : "uploads"
  student_profiles ||--o{ applications : "submits"
  work_categories ||--o{ jobs : "groups"
  rubric_versions ||--|{ rubric_criteria : "contains"
  rubric_criteria ||--|{ rubric_levels : "describes"
  rubric_criteria ||--o{ job_criteria : "is chosen in"
  jobs ||--o{ job_criteria : "trains"
  jobs ||--o{ screening_questions : "asks"
  jobs ||--o{ applications : "receives"
  resumes ||--o{ applications : "is attached to"
  screening_questions ||--o{ screening_answers : "is answered by"
  applications ||--o{ screening_answers : "includes"
  applications ||--o{ time_logs : "records"
  applications ||--o{ assessments : "is assessed by"
  applications ||--o{ notifications : "triggers"
  rubric_criteria ||--o{ assessments : "is scored in"
  time_logs ||--|{ time_log_events : "is traced by"

  work_categories {
    text name
    text job_type
    numeric max_multiplier
  }
  jobs {
    text title
    numeric multiplier
    text status
  }
  applications {
    text status
    timestamptz submitted_at
  }
  time_logs {
    timestamptz check_in
    timestamptz check_out
    text status
    numeric work_hours
  }
  assessments {
    smallint level
    text comment
  }
  resumes {
    text file_name
    bytea content
  }
```

Schema file: https://github.com/Kotorou/Fastwork/blob/docs/docs/db/schema.sql
API: https://github.com/Kotorou/Fastwork/blob/docs/docs/api/openapi.yaml
Wireframes: https://www.figma.com/design/VPxih7Jhmch5eSyoh2Rv8n/Fastwork-functional?node-id=0-1&t=DAhq0O8isiQeKd4G-1


## 5. Decisions
See docs/adr/ .

