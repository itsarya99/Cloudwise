# CloudWise

CloudWise is a beginner-friendly full-stack cloud computing project for a second-year B.Tech CSE hackathon.

It recommends cloud service and deployment models, calculates fictional monthly cloud costs, and simulates 24-hour auto-scaling.

## Features

- IaaS, PaaS, and SaaS service model advisor
- Public, private, hybrid, and community deployment advisor
- Fictional ABES Cloud cost calculator and configuration comparison
- 24-hour CPU, traffic, instance, and scaling-event simulation
- Dashboard with local result persistence
- React architecture and project explanation pages
- MongoDB Atlas activity persistence when configured

> All cloud prices and scaling behavior are fictional educational simulations. CloudWise does not create real cloud instances or use actual ABES/commercial pricing.

## Project structure

```text
CloudWise/
├── frontend/                  React + Vite interface
│   ├── src/pages/             Seven application pages
│   ├── src/components/        Sidebar and page header
│   └── src/services/api.js    Backend API calls
├── backend/                   Node.js + Express API
│   ├── src/routes/            REST routes
│   ├── src/controllers/       Request handlers
│   ├── src/services/          Recommendation, cost, and scaling engines
│   ├── src/models/            MongoDB Activity model
│   └── src/middleware/        Validation and errors
├── docs/                      Architecture, test, demo, and viva files
├── render.yaml                Render deployment configuration
└── vercel.json                Vercel deployment configuration
```

## Local setup

### Requirements

- Node.js 20 or newer
- npm
- MongoDB Atlas account (optional for the app; required for saved activity)

### 1. Install dependencies

```powershell
cd C:\Cloud_Hackathon\frontend
npm install

cd C:\Cloud_Hackathon\backend
npm install
```

### 2. Configure backend environment

Copy `backend/.env.example` to `backend/.env`.

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-host>/<database>?retryWrites=true&w=majority
```

Do not commit `.env`. The repository already ignores it.

### 3. Configure frontend environment

Copy `frontend/.env.example` to `frontend/.env`.

```env
VITE_API_URL=http://localhost:5000
```

### 4. Start the backend

```powershell
cd C:\Cloud_Hackathon\backend
npm start
```

### 5. Start the frontend

In another terminal:

```powershell
cd C:\Cloud_Hackathon\frontend
npm run dev
```

Open `http://localhost:5173`.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Backend and database status |
| POST | `/api/recommendation/service-model` | Recommend IaaS, PaaS, or SaaS |
| POST | `/api/recommendation/deployment-model` | Recommend a deployment model |
| POST | `/api/cost/calculate` | Calculate fictional costs and compare configurations |
| POST | `/api/scaling/simulate` | Generate 24-hour scaling data |

## Testing

```powershell
cd C:\Cloud_Hackathon\backend
npm test
```

The tests cover health, recommendations, cost calculation, scaling limits, and invalid input.

## Production build

```powershell
cd C:\Cloud_Hackathon\frontend
npm run build
```

## Free-tier deployment

### Render backend

1. Push the project to GitHub.
2. Create a free Render Web Service.
3. Set the root directory to `backend`.
4. Set build command to `npm install`.
5. Set start command to `npm start`.
6. Add `MONGODB_URI` in Render environment variables.
7. Confirm `/health` returns HTTP 200.

### Vercel frontend

1. Create a free Vercel project from the GitHub repository.
2. Set root directory to `frontend`.
3. Set framework preset to Vite.
4. Add `VITE_API_URL` using your Render HTTPS URL.
5. Deploy.

Never put the MongoDB password in frontend environment variables or committed files.

## Documentation

- [Architecture diagram](docs/architecture.md)
- [Test cases](docs/test-cases.md)
- [Demo script](docs/demo-script.md)
- [Viva questions and answers](docs/viva-questions.md)
- [AI tools declaration](docs/ai-tools-declaration.md)
