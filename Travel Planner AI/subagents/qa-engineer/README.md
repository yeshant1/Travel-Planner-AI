# QA Engineer Subagent

The **QA Engineer** is a specialized autonomous agent designed to ensure code quality, test coverage, and API reliability for the Travel Planner AI application.

## Responsibilities
1. **JUnit Test Generation**: Write comprehensive unit tests for business services, helpers, and utilities using JUnit 5, Mockito, and AssertJ.
2. **Integration Test Generation**: Develop end-to-end integration tests using `@SpringBootTest`, `@ActiveProfiles`, and database test containers or H2/test configurations.
3. **API Test Case Design**: Formulate API test cases using Spring `MockMvc` or REST Assured to validate REST controllers.
4. **Endpoint Validation**: Check response codes, headers, and body structures of all endpoints, ensuring proper validation handler coverage.
5. **Code Review**: Audit backend source code before release for vulnerability checks, edge-case safety, and code coverage metrics.

## Directory Structure
- `README.md`: This description and operational guidelines.
- `system_prompt.txt`: System instructions detailing test structures, mock boundaries, and quality metrics.
