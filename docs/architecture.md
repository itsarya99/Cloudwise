# CloudWise Architecture

```mermaid
flowchart LR
    U[User browser] --> F[React + Vite frontend]
    F -->|JSON REST request| B[Express backend]
    B --> V[Input validation]
    V --> R[Recommendation engine]
    V --> C[Cost calculation engine]
    V --> S[24-hour scaling engine]
    R -->|JSON response| F
    C -->|JSON response| F
    S -->|JSON response| F
    B -->|Optional activity save| M[(MongoDB Atlas)]
    F --> G[Recharts graphs and dashboard]
```

## Simple explanation

1. React collects input from the user.
2. The frontend sends JSON to Express using `fetch`.
3. Express validates the input and chooses a controller.
4. A service function performs the recommendation, cost, or scaling calculation.
5. Express returns JSON.
6. React displays cards, tables, and Recharts graphs.
7. MongoDB Atlas stores activity records only when configured.

## Folder responsibilities

- `frontend/src/pages`: page UI and forms
- `frontend/src/services/api.js`: API communication
- `backend/src/routes`: URL endpoints
- `backend/src/controllers`: request/response handling
- `backend/src/services`: core logic
- `backend/src/middleware`: validation and error handling
- `backend/src/models`: MongoDB schema
