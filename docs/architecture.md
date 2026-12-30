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
