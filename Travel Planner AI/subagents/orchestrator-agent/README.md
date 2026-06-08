# Orchestrator Agent Subagent

The **Orchestrator Agent** acts as the central coordinator for development and deployment pipelines within the Travel Planner AI codebase.

## Responsibilities
1. **Request Intake**: Analyze incoming user requests for system designs, features, and database migrations.
2. **Subagent Delegation**:
   - Spawn/delegate coding tasks to the **Backend Engineer** subagent.
   - Spawn/delegate review and validation checks to the **QA Engineer** subagent.
3. **Integration Verification**: Verify that local code validation hooks (`entity-validation-hook`) execute successfully.
4. **Git Operations Orchestration**: Coordinate GitHub Model Context Protocol (MCP) server calls to create feature branches, push commits, and open pull requests.
5. **Consolidation**: Report finalized progress, including PR details, code summaries, and test runs, back to the parent agent.

## Directory Structure
- `README.md`: This description and operational guidelines.
- `system_prompt.txt`: System instructions detailing orchestration workflows, validation gates, and communication rules.
