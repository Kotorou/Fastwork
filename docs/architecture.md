```mermaid
C4Context
    title System Context Diagram: Fastwork

    Person(student, "Student", "Applies for jobs, logs hours and views results.")
    Person(employer, "Employer", "Posts jobs, selects students, approves hours and assesses skills.")
    Person(admin, "Admin", "Manages categories, multipliers and rubrics.")
    Person(coEvaluator, "Co-evaluator (R2)", "Confirms students' logged work hours.")

    System(fastwork, "Fastwork", "Manages jobs, applications, hours and skills.")

    System_Ext(oauth, "CMU OAuth (R2)", "Authenticates users with CMU accounts.")
    System_Ext(scholarship, "Scholarship System (R2)", "Receives approved scholarship hours.")
    System_Ext(enginx, "ENGiNX (R2)", "Receives assessed sPLO skill results.")

    Rel(student, fastwork, "Applies for jobs, logs hours and views results (R1)")
    Rel(employer, fastwork, "Posts jobs, selects students, approves hours and assesses skills (R1)")
    Rel(admin, fastwork, "Manages categories, multipliers and rubrics (R1)")

    Rel(coEvaluator, fastwork, "Confirms logged work hours (R2)")
    Rel(fastwork, oauth, "Authenticates users via OAuth (R2)")
    Rel(fastwork, scholarship, "Transfers approved scholarship hours (R2)")
    Rel(fastwork, enginx, "Transfers assessed sPLO skill results (R2)")
```
