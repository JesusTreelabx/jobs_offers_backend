# Jobs Offers Backend

A REST API built with Node.js and Express for managing job vacancies. Employers can publish and delete vacancies, which are persisted in AWS DynamoDB.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js (ESM) |
| Framework | Express 5 |
| Database | AWS DynamoDB (`us-east-1`) |
| Validation | express-validator |
| Containerization | Docker (Node 18 Alpine) |

---

## Project Structure

```
jobs_offers_backend/
├── server.js                        # Entry point, Express app setup
├── routes/
│   ├── router.js                    # Root router, mounts sub-routers
│   ├── employerRouter.js            # Employer-specific routes
│   └── candidateRouter.js           # Candidate routes (empty, not yet active)
├── controllers/
│   ├── vacancyPublishController.js  # Handles publish and delete vacancy requests
│   └── vacancyTemplateController.js # Handles fetching vacancy templates
├── services/
│   ├── vacancyPublishService.js     # DynamoDB PutItem and DeleteItem logic
│   └── vacancyTemplateService.js    # DynamoDB Scan for templates
├── validators/
│   └── vacancyValidation.js         # Input validation rules for vacancy fields
├── users.json                       # Sample data file (not connected to the API)
├── Dockerfile
└── package.json
```

---

## API Endpoints

The `candidateRouter` is defined but **not mounted** (commented out in `router.js`). Only the employer routes are active.

### Base path: `/employers`

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/employers/vacancy/publish` | Creates a new vacancy in DynamoDB |
| `DELETE` | `/employers/vacancy/publish/:id` | Deletes a vacancy by ID from DynamoDB |

> There is also a `GET /testRouter` route for connectivity testing.

---

## Authentication

All employer endpoints require the `x-employer-id` header. This value is extracted by an inline middleware in `employerRouter.js` and attached to `req.employerId`. There is no token-based authentication; the header value is used as-is to identify the employer.

---

## Vacancy Validation Rules

Applied on `POST /employers/vacancy/publish` via `express-validator`:

| Field | Rule |
|---|---|
| `title` | String, 5–100 characters |
| `description` | String, minimum 50 characters |
| `location` | Required, non-empty |
| `salaryRange` | Required, non-empty |
| `requirements` | Optional, must be an array |
| `expirationDate` | Optional, must be a valid ISO 8601 date |

---

## DynamoDB Table

Both services connect to a single table named **`jobsOffersTable`** in the `us-east-1` region. The table structure used in the code is:

| Attribute | Description |
|---|---|
| `ID` | Partition key. Auto-generated as `VAC-{timestamp}-{random}` |
| `employerId` | Set from the `x-employer-id` request header |
| `creationDate` | ISO 8601 timestamp, set at write time |
| `isTemplate` | Boolean flag used to filter templates in `vacancyTemplateService` |
| `title`, `description`, `location`, `salaryRange` | Vacancy fields from the request body |
| `requirements`, `expirationDate` | Optional vacancy fields |

> AWS credentials are resolved at runtime from the environment (default AWS SDK credential chain). No credentials are hardcoded.

---

## Running Locally

**Prerequisites:** Node.js 18+, AWS credentials configured in your environment.

```bash
# Install dependencies
npm install

# Start in development mode (with nodemon)
npm run dev

# Start in production mode
npm start
```

The server listens on `process.env.port` or `3000` by default.

---

## Running with Docker

```bash
# Build the image
docker build -t jobs-offers-backend .

# Run the container
docker run -p 3000:3000 \
  -e AWS_ACCESS_KEY_ID=your_key \
  -e AWS_SECRET_ACCESS_KEY=your_secret \
  -e AWS_DEFAULT_REGION=us-east-1 \
  jobs-offers-backend
```

---

## CORS

The server allows requests from **any origin** (`*`) and explicitly permits the `Content-Type` and `x-employer-id` headers.

---

## Notes

- The `candidateRouter` exists in the codebase but is currently commented out and has no implemented routes.
- The `vacancyTemplateController` and `vacancyTemplateService` are implemented but no route currently exposes the template listing endpoint.
- `users.json` is a local sample data file and is not read or used by the API.
- No test suite is configured (`test` script exits with an error by default).
