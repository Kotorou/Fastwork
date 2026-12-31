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

  student -->|"Applications, resumes,<br/>time logs"| sys
  owner -->|"Job posts, selections,<br/>confirmed hours, skill levels"| sys
  staff -->|"Work categories,<br/>multipliers"| sys
  coeval -->|"Confirmed hours"| sys
  sys -->|"Sign-in requests"| cmu
  sys -->|"Confirmed work hours"| schol
  sys -->|"Skill results<br/>by sPLO code"| enginx
```
## 4. Data Model

erDiagram

```mermaid
erDiagram
    USERS ||--o{ USER_ROLES : has
    USERS ||--o{ SESSIONS : authenticates
    USERS ||--o| STUDENT_PROFILES : has
    USERS ||--o{ JOBS : posts

    STUDENT_PROFILES ||--o{ RESUMES : uploads
    STUDENT_PROFILES ||--o{ APPLICATIONS : submits

    WORK_CATEGORIES ||--o{ JOBS : categorizes

    RUBRIC_VERSIONS ||--o{ RUBRIC_CRITERIA : contains
    RUBRIC_VERSIONS o|--o{ JOBS : defines
    RUBRIC_CRITERIA o|--o{ RUBRIC_CRITERIA : parent_of

    JOBS ||--o{ JOB_CRITERIA : requires
    RUBRIC_CRITERIA ||--o{ JOB_CRITERIA : references

    JOBS ||--o{ SCREENING_QUESTIONS : contains
    JOBS ||--o{ APPLICATIONS : receives

    RESUMES ||--o{ APPLICATIONS : attached_to
    USERS o|--o{ APPLICATIONS : decides

    APPLICATIONS ||--o{ SCREENING_ANSWERS : contains
    SCREENING_QUESTIONS ||--o{ SCREENING_ANSWERS : answered_by

    APPLICATIONS ||--o{ WORK_LOGS : records
    USERS o|--o{ WORK_LOGS : reviews

    WORK_LOGS ||--o{ WORK_LOG_AUDIT : generates
    USERS ||--o{ WORK_LOG_AUDIT : performs

    APPLICATIONS ||--o| ASSESSMENTS : receives
    USERS ||--o{ ASSESSMENTS : evaluates

    ASSESSMENTS ||--o{ ASSESSMENT_SCORES : contains
    JOB_CRITERIA ||--o{ ASSESSMENT_SCORES : evaluated_by

    USERS ||--o{ NOTIFICATIONS : receives
    APPLICATIONS o|--o{ NOTIFICATIONS : triggers

    USERS {
        bigint id PK
        text name
        text email UK
        text password_hash
        boolean is_active
        timestamptz created_at
    }

    USER_ROLES {
        bigint user_id PK, FK
        text role PK
    }

    SESSIONS {
        text token_hash PK
        bigint user_id FK
        timestamptz created_at
        timestamptz expires_at
    }

    STUDENT_PROFILES {
        bigint user_id PK, FK
        text student_number UK
        text faculty
        text programme
        text phone
        timestamptz updated_at
    }

    RESUMES {
        bigint id PK
        bigint student_id FK
        text filename
        text content_type
        bytea content
        boolean is_current
        timestamptz uploaded_at
    }

    WORK_CATEGORIES {
        bigint id PK
        text name UK
        numeric multiplier
        boolean is_active
        timestamptz created_at
    }

    RUBRIC_VERSIONS {
        bigint id PK
        text version_code UK
        text description
        timestamptz created_at
    }

    RUBRIC_CRITERIA {
        bigint id PK
        bigint rubric_version_id FK
        bigint parent_id FK
        text criterion_code
        text title
        text description
    }

    JOBS {
        bigint id PK
        bigint employer_id FK
        bigint category_id FK
        bigint rubric_version_id FK
        text job_type
        text title
        text description
        timestamptz deadline
        integer vacancies
        text status
        timestamptz created_at
        timestamptz published_at
    }

    JOB_CRITERIA {
        bigint job_id PK, FK
        bigint criterion_id PK, FK
        bigint rubric_version_id FK
    }

    SCREENING_QUESTIONS {
        bigint id PK
        bigint job_id FK
        text question
        boolean is_required
        integer position
    }

    APPLICATIONS {
        bigint id PK
        bigint job_id FK
        bigint student_id FK
        bigint resume_id FK
        text status
        timestamptz submitted_at
        bigint decided_by FK
        timestamptz decided_at
    }

    SCREENING_ANSWERS {
        bigint application_id PK, FK
        bigint question_id PK, FK
        bigint job_id FK
        text answer
    }

    WORK_LOGS {
        bigint id PK
        bigint application_id FK
        timestamptz check_in_at
        timestamptz check_out_at
        text work_done
        text status
        text feedback
        bigint reviewed_by FK
        timestamptz reviewed_at
        integer approved_minutes
        numeric multiplier_snapshot
        numeric converted_hours
        timestamptz created_at
    }

    WORK_LOG_AUDIT {
        bigint id PK
        bigint work_log_id FK
        bigint actor_id FK
        text event_type
        jsonb old_record
        jsonb new_record
        timestamptz recorded_at
    }

    ASSESSMENTS {
        bigint id PK
        bigint application_id FK, UK
        bigint job_id FK
        bigint evaluator_id FK
        text feedback
        timestamptz assessed_at
    }

    ASSESSMENT_SCORES {
        bigint assessment_id PK, FK
        bigint job_id FK
        bigint criterion_id PK, FK
        smallint skill_level
        text feedback
    }

    NOTIFICATIONS {
        bigint id PK
        bigint recipient_id FK
        bigint application_id FK
        text notification_type
        text message
        timestamptz created_at
        timestamptz read_at
    }
```
