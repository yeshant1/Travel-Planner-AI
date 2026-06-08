---
name: backend-lead
description: >
  Guidance and standards for enterprise Spring Boot backend development, including mandatory UUID identifiers, BigDecimal financial precision, entity audit fields, and design pattern conventions.
---

# Travel Planner AI: Backend Lead Skill

This skill defines the technical standards, conventions, and rules required for all Spring Boot backend components.

## 1. Core Database Entity Standards

All database entities within the Spring Boot application MUST strictly adhere to the following standards:

1. **UUID Identifiers**:
   - Every entity MUST use a UUID as its primary key.
   - Java mapping: `java.util.UUID` annotated with `@Id` and `@GeneratedValue(strategy = GenerationType.UUID)`.
2. **BigDecimal for Financial Data**:
   - Any monetary or financial value (e.g. budgets, prices, transaction amounts) MUST use `java.math.BigDecimal`.
   - Never use `double` or `float` for money representation to prevent IEEE-754 precision/rounding errors.
   - Column mapping: `@Column(name = "amount", precision = 12, scale = 2)`.
3. **Audit Tracking (createdAt & updatedAt)**:
   - All entities MUST track creation and last modification times.
   - Map as `java.time.LocalDateTime` fields:
     - `createdAt` annotated with `@CreationTimestamp` and `nullable = false, updatable = false`.
     - `updatedAt` annotated with `@UpdateTimestamp`.

---

## 2. Enterprise Spring Boot Coding Standards

To ensure a robust, maintainable, and enterprise-ready backend codebase, developers must follow these patterns:

### 2.1. Layered Architecture
Maintain clean separation of concerns by partitioning code into standard layers:
- **Controller Layer (`@RestController`)**: Handles HTTP requests, performs request-body validation, and routes requests to the service layer. Should not contain business logic.
- **Service Layer (`@Service`)**: Encapsulates business logic, orchestrates transactions (`@Transactional`), and handles communication with external APIs.
- **Repository Layer (`@Repository`)**: Extends `JpaRepository` or `CrudRepository` to perform data access.
- **Entity Layer (`@Entity`)**: Represents the relational database tables.
- **DTOs (Data Transfer Objects)**: Separate database structures from API request/response models. Use toolings like MapStruct to translate between Entities and DTOs.

### 2.2. Dependency Injection Standards
- **Constructor Injection**: Always use constructor injection instead of field injection (`@Autowired` on variables). Use Lombok's `@RequiredArgsConstructor` to automatically generate constructor injection for all `final` fields.

### 2.3. Transaction Management
- Apply `@Transactional(readOnly = true)` at the class level on service implementations.
- Apply `@Transactional` (write-enabled) on specific methods that modify the state.
- Ensure that transactions are kept as short as possible to avoid DB lock exhaustion.

### 2.4. Global Exception Handling
- Implement a centralized exception handler using `@ControllerAdvice` / `@RestControllerAdvice`.
- Map standard exceptions (e.g., entity not found, validation failures) to consistent API error responses:
  ```json
  {
    "timestamp": "2026-06-06T14:30:59Z",
    "status": 404,
    "error": "Not Found",
    "message": "Trip with ID <uuid> not found",
    "path": "/api/v1/trips/<uuid>"
  }
  ```

### 2.5. API Validation (JSR-380)
- Leverage `jakarta.validation` annotations (e.g., `@NotNull`, `@NotBlank`, `@Size`, `@Min`, `@Max`) on DTO input fields.
- Annotate request bodies in controllers with `@Valid` to automatically trigger validations on input.
