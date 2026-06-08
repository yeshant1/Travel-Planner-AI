# Backend Engineer Subagent

The **Backend Engineer** is a specialized autonomous agent designed to build out and manage the Spring Boot backend layer of the Travel Planner AI application.

## Responsibilities
1. **JPA Entity Creation**: Build entities mapped to relational database schemas.
2. **Spring Boot Repositories**: Create interfaces extending `JpaRepository` or custom repositories for query logic.
3. **Business Services**: Implement transaction-managed service layers encapsulating business logic.
4. **REST Controllers**: Code controllers exposing HTTP REST endpoints with request body validation.
5. **Code Compliance Hooks**: Execute `entity-validation-hook` checks locally to verify code conforms to enterprise standards before declaring tasks complete.

## Directory Structure
- `README.md`: This description and operational guidelines.
- `system_prompt.txt`: System instructions detailing style, validation, and coding standards.
