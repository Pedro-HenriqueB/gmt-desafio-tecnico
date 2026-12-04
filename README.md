# GMT Technical Challenge – Payment API

A RESTful API developed with Node.js and Express to create payment records through an external payment provider.

The project focuses on payment creation, request validation, database persistence, idempotency, and integration with the Juntos Se Faz payment provider.

## Tech Stack

- **Node.js** – JavaScript runtime.
- **JavaScript** – Main programming language.
- **Express 5** – REST API and HTTP routing.
- **PostgreSQL 16** – Relational database.
- **Sequelize 6** – ORM for database operations and migrations.
- **Zod 4** – Request data validation.
- **Axios** – HTTP client for external API communication.
- **Docker Compose** – PostgreSQL container management.
- **Jest and Supertest** – Testing dependencies.

## Implemented Features

- Payment creation endpoint (`POST /payments`).
- Request validation using Zod.
- Payment persistence using Sequelize and PostgreSQL.
- Integration adapter for the Juntos Se Faz payment provider.
- Idempotency key support to help prevent duplicate payment records.
- Local payment status management.
- Database migrations.
- Separation of responsibilities between routes, controllers, services, repositories, and provider integrations.

**Implementation scope:** Due to the available development time, the payment creation flow was prioritized. Other payment operations, such as retrieving, updating, and canceling payments, were not implemented.

## Architecture and Technical Decisions

### JavaScript instead of TypeScript

TypeScript was initially considered because of its static typing and maintainability benefits. However, I decided to use JavaScript for this challenge because of the limited implementation time and my current level of practical experience with TypeScript.

This allowed me to focus on delivering the required functionality while working with a language and development workflow I already know.

### Layered Architecture

I chose a layered architecture because the project has a relatively simple scope and this is an architectural approach I am already more familiar with.

Using this structure allowed me to separate responsibilities without introducing unnecessary architectural complexity. It was also a practical decision considering the time available for implementation.

### AI Assistance

I used the free version of ChatGPT through the Chrome browser as an external development assistant. It was not embedded in the IDE or integrated into the development environment.

I used it to support implementation decisions, clarify technical concepts, and accelerate development. The suggestions were adapted to the project requirements and the implementation.

## Project Structure

```text
gmt-desafio-tecnico/
├── migrations/
│   └── [Sequelize migration files]
│
├── src/
│   ├── config/
│   │   ├── database.js
│   │   ├── database-connection.js
│   │   └── sequelize-cli.js
│   │
│   ├── integrations/
│   │   └── payment-providers/
│   │       └── juntos-se-faz.provider.js
│   │
│   ├── middlewares/
│   │   └── validate.js
│   │
│   ├── modules/
│   │   └── payments/
│   │       ├── controllers/
│   │       │   └── payment.controller.js
│   │       ├── models/
│   │       │   └── payment.model.js
│   │       ├── repositories/
│   │       │   └── payment.repository.js
│   │       ├── schemas/
│   │       │   └── payment.schema.js
│   │       ├── services/
│   │       │   └── payment.service.js
│   │       └── routes/
│   │           └── payment.routes.js
│   │
│   ├── test-validation.js
│   └── app.js
│
├── .env
├── .env.example
├── .sequelizerc
├── docker-compose.yml
├── package.json
└── README.md
```

## Payment Creation Flow

The payment creation process follows this sequence:

1. The client sends a `POST /payments` request.
2. The payment route receives the request and executes the Zod validation middleware.
3. The controller forwards the validated data to the payment service.
4. The service checks for an existing payment using the idempotency key.
5. A local payment record is created with an initial `pending` status.
6. The service communicates with the Juntos Se Faz provider through its integration adapter.
7. The provider response is processed and the local payment record is updated.
8. The controller returns the resulting payment information to the client.

## Requirements

Before running the project, make sure you have:

- Node.js (22 or compatible version).
- npm.
- Docker and Docker Compose.
- Git.

## How to Run

### 1. Clone the repository

```bash
git clone https://github.com/Pedro-HenriqueB/gmt-desafio-tecnico.git

cd gmt-desafio-tecnico
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file using `.env.example` as a reference.

```bash
cp .env.example .env
```

Configure the following variables:

```env
# PostgreSQL
POSTGRES_DB
POSTGRES_USER
POSTGRES_PASSWORD
POSTGRES_PORT
DB_HOST

# Juntos Se Faz
JUNTOS_SE_FAZ_API_TOKEN=your_api_token_here
JUNTOS_SE_FAZ_BASE_URL=https://www.juntosefaz.com.br/gateway/api/v1
```

Replace the placeholder API token with valid provider credentials.


### 4. Start PostgreSQL

Run the following command to start the PostgreSQL container:

```bash
docker compose up -d
```

Check whether the container is running:

```bash
docker compose ps
```

### 5. Run database migrations

After PostgreSQL is available, execute:

```bash
npm run db:migrate
```

To check migration status:

```bash
npm run db:migrate:status
```

To undo the latest migration:

```bash
npm run db:migrate:undo
```

### 6. Start the application

The Express application is configured in `src/app.js` and exported as an Express instance.

Since the project does not include a separate server entry-point file or an npm start script, you can start it directly from the project root with:

```bash
node -e "require('dotenv').config(); const app = require('./src/app'); const connectDatabase = require('./src/config/database-connection'); connectDatabase().then(() => app.listen(3000, () => console.log('API running on http://localhost:3000'))).catch((error) => { console.error(error); process.exit(1); });"
```

The API will be available at:

`http://localhost:3000`

## Testing

### Payment Validation

The project includes a standalone validation test file:

`src/test-validation.js`

Run it with:

```bash
node src/test-validation.js
```

Also a standalone create-payment test file:

`src/test-create-payment.js`

Run it with:

```bash
node src/test-create-payment.js
```
This script checks the payment schema using a sample payment payload and reports whether validation succeeds.

### Automated Testing

Jest and Supertest are included as development dependencies. However, a complete automated unit and integration test suite was not implemented within the available development time.

### Provider Authentication

The external payment integration requires valid Juntos Se Faz API credentials.

During development, the provider request returned HTTP `401` because a valid API token was not available. Therefore, successful end-to-end payment creation with the real provider could not be verified.

The local database connection and validation flow were tested independently.

## API Usage

### Create Payment

**Endpoint:** `POST /payments`

**Content-Type:** `application/json`

Example request:

```json
{
  "amount": 39.90,
  "currency": "BRL",
  "paymentMethod": "pix",
  "description": "Test payment",
  "idempotencyKey": "payment-test-001",
  "metadata": {
    "orderId": "order-123"
  }
}
```

The `currency`, `description`, `idempotencyKey`, and `metadata` fields are optional according to the request validation schema. Currency defaults to `BRL`.

### Validation Rules

- Amount must be a positive number.
- Amount must have no more than two decimal places.
- Currency must contain exactly three characters.
- Payment method is required.
- Description cannot exceed 255 characters.
- Idempotency key cannot exceed 255 characters.
- Metadata must be an object.

Invalid requests return HTTP `400` with validation details.

## Current Limitations

- Only payment creation is implemented.
- Other payment operations are outside the current implementation scope.
- A valid Juntos Se Faz API token is required to verify successful provider communication.
- Full automated test coverage has not been implemented.
- Provider behavior and response mapping should be verified against valid credentials and the provider's current API documentation.

## Possible Improvements

Given additional development time, the following improvements would be considered:

- Implement payment retrieval, cancellation, and status updates.
- Add unit and integration tests using Jest and Supertest.
- Implement centralized error handling.
- Improve provider error mapping and retry handling.
- Add webhook handling for asynchronous payment status updates.
- Expand Swagger documentation.
- Introduce TypeScript for stronger type safety.
- Add structured logging and monitoring.

---

**Repository:** [gmt-desafio-tecnico](https://github.com/Pedro-HenriqueB/gmt-desafio-tecnico)