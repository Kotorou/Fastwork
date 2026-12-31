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
