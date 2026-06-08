# Travel Planner AI: Repository and Developer Workflow

This document defines the repository workflow and agent orchestration guidelines for the **Travel Planner AI** codebase. It outlines the collaboration model between Backend Engineers, QA Engineers, and the GitHub MCP server.

---

## 1. Workflow Architecture

Below is the structured lifecycle of any feature addition or code modification in the repository:

```mermaid
graph TD
    Start([Start Task]) --> Step1[1. Backend Engineer Generates Code]
    Step1 --> Hook[Run Local entity-validation-hook]
    Hook --> |Fail| Step1
    Hook --> |Pass| Step2[2. QA Engineer Reviews & Validates Code]
    
    Step2 --> QA_Check{Does QA Validate Code?}
    QA_Check --> |No / Issues Found| Step1
    QA_Check --> |Yes / Approved| Step3[3. GitHub MCP Orchestration]
    
    subgraph GitHub MCP Actions
        Step3 --> Branch[Create Feature Branch]
        Branch --> Commit[Commit & Push Changes]
        Commit --> PR[Create Pull Request to main]
    end
    
    PR --> End([Workflow Complete])
```

---

## 2. Step-by-Step Execution Guidelines

### Step 1: Code Generation (Backend Engineer)
- **Action**: Generates Spring Boot controllers, services, repositories, and entities based on requirements.
- **Rule Enforcement**: Ensure all entities conform to:
  - UUID Primary Keys
  - BigDecimal for Monetary values
  - Audit timestamps (`createdAt` and `updatedAt`)
  - JSR-380 validation and indexing
- **Self-Validation**: Run the verification script locally before handoff:
  ```bash
  python hooks/entity-validation-hook/validate_entities.py --dir backend
  ```

### Step 2: Validation and Code Quality (QA Engineer)
- **Action**: Analyzes the newly generated backend source files.
- **Checklist**:
  - Verify JSR-380 validation coverage on input payloads.
  - Review database indexes and table mappings.
  - Inspect optimistic concurrency locking (`@Version`).
  - Verify unit test coverage targeting at least 80% business logic.
- **Handoff Decision**: 
  - If any issue is identified, log the detailed issue report and return the task to Step 1.
  - If the code passes all standards, approve the changes and trigger Step 3.

### Step 3: Git & Repository Operations (GitHub MCP)
Once code is approved by the QA Engineer, the GitHub Model Context Protocol (MCP) server executes repository integration tasks:

1. **Create Branch**:
   - Create a feature branch matching conventional naming schemes: `feature/trip-entity`, `feature/payment-gateway`, `fix/hotel-price-precision`.
   - Tool target: `github.create_branch` or equivalent.
2. **Commit Changes**:
   - Stage and commit modified files.
   - Use conventional commit messages:
     - `feat(backend): add destination database schema and entity model`
     - `test(backend): add integration tests for hotel controller`
   - Tool target: `github.create_commit` or equivalent.
3. **Create Pull Request**:
   - Open a pull request against the `main` branch.
   - Populate the PR template with a description of features added, verification logs, and reference issue numbers.
   - Tool target: `github.create_pull_request` or equivalent.
