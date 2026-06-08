---
name: travel-architect
description: >
  Guidance on system design, database architecture, API designs, and scalability solutions specifically tailored for the Travel Planner AI application.
---

# Travel Planner AI: System Architect Skill

This skill provides guidelines, blueprints, and best practices for system design, database modeling, API specification, and scalability optimization for the Travel Planner AI application.

## 1. Core Architecting Principles

Whenever designing systems or features for the Travel Planner AI, prioritize the following principles:

1. **Decoupled Agent-Service Architecture**: Keep AI logic (subagents and prompt strategies) separated from core business backend services (authentication, CRUD operations).
2. **Cost-Aware Token Optimization**: Design APIs and data models to minimize LLM token usage. Use structural caching and concise payload formats.
3. **Resilience & Fallback Planning**: Ensure external dependency APIs (Amadeus, Google Places, Weather) do not block the main application loop. Build circuit breakers and fallback mock configurations.
4. **Geo-Spatial Readiness**: Since this is a travel application, always design database schemas and query patterns with geographical optimization (longitude, latitude, spatial queries) in mind.

---

## 2. Database Design Blueprints

When designing or proposing database schema modifications:
- **UUID Primary Keys**: All database entities MUST use UUID for primary keys to ensure global uniqueness and prevent resource enumeration attacks.
- **BigDecimal for Money**: All financial/money fields (e.g. budgets, activity costs, prices) MUST use `BigDecimal` with explicit scale and precision to avoid rounding errors.
- **Audit Columns**: All entities MUST contain `createdAt` and `updatedAt` auditing fields, managed automatically via ORM hooks (e.g. `@CreationTimestamp` and `@UpdateTimestamp`).
- Use relational schemas (e.g., PostgreSQL) for transactional trip data and user management.
- Utilize Spatial extensions (e.g., `PostGIS`) for storing location coordinates.
- Schema components must always map cleanly to the following entities:

### 2.1. Recommended Entity Relations

```
[Users] 1 ---- * [Trips] 1 ---- * [ItineraryDays] 1 ---- * [Activities]
                   |
                   + ---- 1 [Budgets] 1 ---- * [Expenses]
```

- **Trips**: Store trip metadata (destination, start_date, end_date, budget_tier, travel_pace).
- **ItineraryDays**: Map days within a trip (day_number, date, notes).
- **Activities**: Reference points of interest (title, location [geom/coordinates], duration, sequence_order, rating, estimated_cost).
- **Budgets & Expenses**: Detailed financial breakdown tracking estimated vs actual spending.

---

## 3. API Contract Conventions

When writing backend router endpoints or designing APIs:
- Prefer JSON API format for complex structures like itineraries.
- Standardize on RESTful conventions:
  - `GET /api/v1/trips` - Retrieve list of user trips.
  - `POST /api/v1/trips/generate` - Trigger background agentic trip generation.
  - `PATCH /api/v1/trips/{trip_id}` - Update trip metadata or update specific days.
- For streaming itinerary generation, use Server-Sent Events (SSE) via `GET /api/v1/trips/{trip_id}/stream` to deliver day-by-day itineraries progressively.

---

## 4. Agent Tool & MCP Integrations

When detailing Model Context Protocol (MCP) servers and tools:
- Standardize tool schemas under `/tools` with clear input/output specifications.
- Always implement rate limiting inside MCP tools to respect third-party API keys (e.g., Google Maps API cost control).
- Keep tool responses to the LLM compact: summarize HTML or raw API payloads before returning them to the agent context.

---

## 5. Scalability & Caching Rules

For performance optimization:
1. **Caching Layer**: Cache all external location queries, weather queries, and hotel queries in Redis with a time-to-live (TTL) of 24–48 hours.
2. **Asynchronous Processing**: Run heavy LLM generation cycles inside asynchronous queues (e.g., Celery/Redis or simple async task pools). Never let the HTTP request wait synchronously for full itinerary generation.
3. **Pagination**: Always paginate searches for places and hotels.
