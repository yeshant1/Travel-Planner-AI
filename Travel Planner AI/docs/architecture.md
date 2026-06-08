# Travel Planner AI: Architecture and Requirements Document

This document defines the architecture, functional requirements, and non-functional requirements for the **Travel Planner AI** application. It aligns the design with the project's directory structure to guide development.

---

## 1. Functional Requirements

The Travel Planner AI helps users seamlessly plan their travel experiences by utilizing specialized AI agents and integrated external services.

### 1.1. Trip Planning & User Preferences
- **FR-1.1**: The system MUST allow users to input trip details: destination (single or multi-city), travel dates, number of travelers, budget tier (Budget, Mid-range, Luxury), and travel pace (Relaxed, Moderate, Fast-paced).
- **FR-1.2**: The system MUST capture user preferences including interests (e.g., historical sites, adventure, food/dining, nature, relaxation) and dietary restrictions.
- **FR-1.3**: The system MUST support user accounts to save, retrieve, edit, and share draft or finalized trips.

### 1.2. AI-Driven Itinerary Generation
- **FR-1.4**: The system MUST generate a customized, day-by-day itinerary incorporating travel time, suggested activities, meals, and rest periods.
- **FR-1.5**: The system MUST allow users to edit the itinerary (e.g., add/remove activities, reorder days, swap suggested places).
- **FR-1.6**: The system MUST provide itinerary export options (PDF download, Google Calendar integration, email sharing).

### 1.3. Budget Estimation
- **FR-1.7**: The system MUST estimate total and categorized trip costs (Flights, Hotels, Food, Activities, Local Transportation).
- **FR-1.8**: The system MUST support real-time currency conversion based on user preferences.
- **FR-1.9**: The system MUST track actual expenses entered by the user against the estimated budget during the trip.

### 1.4. Hotel & Lodging Suggestions
- **FR-1.10**: The system MUST recommend hotels matching the user's budget tier, proximity to itinerary activities, and user rating requirements (e.g., minimum 4 stars).
- **FR-1.11**: Recommended hotels MUST include descriptions, average nightly rates, amenities, and external booking links (e.g., Booking.com, Expedia).

### 1.5. Place & Activity Recommendations
- **FR-1.12**: The system MUST suggest tourist spots, local attractions, and hidden gems with descriptions, opening hours, average visit duration, and estimated entry fees.
- **FR-1.13**: The system MUST integrate geolocation services to display recommended spots on an interactive map.

---

## 2. Non-Functional Requirements

To ensure a premium, reliable, and secure user experience, the system must adhere to these standards:

### 2.1. Performance & Responsiveness
- **NFR-2.1**: Initial itinerary generation from the LLM MUST complete within **8 seconds**. Progressive rendering (streaming) should be used to display day-by-day itineraries as they are generated.
- **NFR-2.2**: Standard API endpoints (non-LLM) MUST respond in less than **200ms** under normal load.
- **NFR-2.3**: Interactive map interactions and UI transitions MUST be smooth and target 60 FPS.

### 2.2. Reliability & Availability
- **NFR-2.4**: The application service SLA MUST target **99.9% uptime**.
- **NFR-2.5**: The system MUST implement fallback mechanisms for LLM service disruptions (e.g., secondary LLM provider or utilizing cached itinerary templates for common destinations).
- **NFR-2.6**: API calls to external services (weather, maps, hotel booking APIs) MUST be resilient with retries and circuit breakers.

### 2.3. Security & Data Protection
- **NFR-2.7**: All communication MUST be encrypted in transit via HTTPS (TLS 1.3).
- **NFR-2.8**: Sensitive user data (passwords, payment integration details) MUST be encrypted at rest.
- **NFR-2.9**: Authentication MUST use secure industry standards (OAuth 2.0 / JWT) with multi-factor authentication options.

### 2.4. Scalability & Cost Management
- **NFR-2.10**: The architecture MUST support horizontal auto-scaling of backend services.
- **NFR-2.11**: The system MUST utilize an aggressive caching strategy (e.g., Redis) for static data (attractions, historical weather, hotel metadata) to minimize external API costs and LLM tokens.
- **NFR-2.12**: Rate-limiting MUST be enforced per user to prevent API abuse and control operational costs.

### 2.5. Accessibility & Usability
- **NFR-2.13**: The frontend interface MUST comply with **WCAG 2.1 Level AA** standards.
- **NFR-2.14**: The interface MUST be fully responsive, supporting mobile, tablet, and desktop screens with adaptive layouts.

---

## 3. High-Level Architecture

The Travel Planner AI employs a decoupled, microservices-inspired multi-agent architecture. It utilizes the Model Context Protocol (MCP) to supply specialized tools to AI agents.

### 3.1. System Context Diagram (Mermaid)

```mermaid
graph TD
    User([User Browser / Mobile]) <--> |HTTPS / WSS| FE[Frontend UI - React/Vite]
    FE <--> |JSON API / REST| BE[Backend Gateway - FastAPI/Node.js]
    
    subgraph Backend Services
        BE <--> Auth[Auth Service]
        BE <--> DB[(Database - PostgreSQL)]
        BE <--> Cache[(Cache - Redis)]
        BE <--> Orchestrator[AI Agent Orchestrator]
    end

    subgraph Agentic Layer
        Orchestrator <--> SA_Itin[Itinerary Subagent]
        Orchestrator <--> SA_Hotel[Hotel Curator Subagent]
        Orchestrator <--> SA_Budget[Budget Specialist Subagent]
        
        SA_Itin -.-> |MCP Protocol| MCP[MCP Host Server]
        SA_Hotel -.-> |MCP Protocol| MCP
        SA_Budget -.-> |MCP Protocol| MCP
    end

    subgraph External APIs & Services
        MCP --> LLM[LLM API - Gemini/VertexAI]
        MCP --> HotelAPI[Hotel search API - Amadeus/Skyscanner]
        MCP --> MapsAPI[Maps/POI API - Google Places]
        MCP --> WeatherAPI[Weather API - OpenWeather]
    end
```

### 3.2. Architecture Component Breakdown & Directory Mapping

The project structure created aligns directly with the architectural components:

#### 1. Frontend (`/frontend`)
- **Technology**: React/Vite with TypeScript, TailwindCSS (if configured), and Lucide React icons.
- **Role**: Renders the responsive dashboard, map view, interactive itinerary builder, and budget charts.
- **Hooks (`/hooks`)**: Client-side custom hooks for fetching data, managing trip state, and subscribing to streaming itinerary updates.

#### 2. Backend (`/backend`)
- **Technology**: Python (FastAPI) or Node.js (Express).
- **Role**: Handles client authentication, databases CRUD operations (trips, users), session management, and proxies requests to the AI Orchestrator.

#### 3. Agentic Layer (`/subagents` & `/skills`)
- **Subagents (`/subagents`)**:
  - **Itinerary Planner Agent**: Orchestrates daily schedule planning based on distances and preferences.
  - **Hotel & Dining Curator Agent**: Filters and selects places to stay/eat based on constraints.
  - **Budget Specialist Agent**: Calculates and optimizes trip expenses.
- **Skills (`/skills`)**: Modular prompt-chains, system instructions, and execution workflows used by the subagents.

#### 4. Tools & MCP Config (`/tools` & `/mcp-config`)
- **Tools (`/tools`)**: Custom-developed tools (Python/JS) that the agents execute, such as routing calculations, weather checks, or custom web scraper interfaces.
- **MCP Configuration (`/mcp-config`)**: Connection configurations mapping local and remote Model Context Protocol servers to expose external data sources (Google Places, Amadeus, TripAdvisor) directly to the LLM.

### 3.3. Key Data Workflows

#### Trip Generation Sequence Workflow
```mermaid
sequenceDiagram
    autonumber
    actor User
    participant FE as Frontend UI
    participant BE as Backend API
    participant OR as Agent Orchestrator
    participant LLM as LLM API
    participant MCP as MCP Tools (Maps/Hotels)

    User->>FE: Fill Preferences & Request Trip
    FE->>BE: POST /trips/generate (Preferences JSON)
    BE->>OR: Spawn Travel Orchestration Task
    Note over OR: Orchestrator delegates to subagents
    OR->>LLM: Formulate initial plan structure
    LLM-->>OR: Outline destination targets
    OR->>MCP: Query Maps & Hotels for destination data
    MCP-->>OR: Return POIs, distances, & pricing
    OR->>LLM: Generate detailed day-by-day itinerary (inject POIs & hotels)
    LLM-->>OR: Complete Detailed Itinerary JSON
    OR->>BE: Save Trip to DB & Cache
    BE-->>FE: Return generated Trip Itinerary
    FE-->>User: Display interactive Trip Details & Maps
```

---

## 4. Design & Technology Stack Decisions

| Layer | Recommended Choice | Rationale |
| :--- | :--- | :--- |
| **Frontend UI** | React + TypeScript + Vite | Rapid development, strong ecosystem for mapping (Leaflet/Mapbox) and UI components (Shadcn/UI). |
| **Backend API** | FastAPI (Python) | Direct integration with AI/LLM SDKs, built-in async support, automatic OpenAPI docs generation. |
| **Database** | PostgreSQL | Robust relational structure for users, itineraries, and budget line items, with PostGIS extension support for spatial/geo queries. |
| **Caching** | Redis | Fast caching of external API results (weather, POIs) and user sessions to reduce downstream latency and external API consumption costs. |
| **AI Orchestration** | Custom Agent Framework / LangGraph | Allows deterministic control over agent collaboration (Itinerary agent handoff to Hotel agent, then to Budget agent). |
| **External APIs** | Google Places (POIs), OpenWeatherMap (Weather), Amadeus (Hotels/Flights) | Industry-standard data accuracy and reliability. |
