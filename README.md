# gmt-desafio-tecnico

## Phase 1: Architecture & Technology Decisions

The first phase of the project focused on defining the folder architecture and selecting the core technologies to be used.

- **Popular & Reliable Stack:** The chosen libraries form a widely adopted Node.js ecosystem stack, making development, maintenance, and testing straightforward.
- **Project Requirements:** Certain tools were selected directly to meet project requirements, such as **Swagger** (`swagger-jsdoc` and `swagger-ui-express`) for interactive API documentation.
- **Node.js with JavaScript:** Although **TypeScript** would be a better long-term fit for type safety and maintainability in this architecture, the project uses **Node.js with JavaScript** to keep development fast and ensure delivery within the requested timeframe.

## Installed Tools & Dependencies

### Production Dependencies

- **express** (`^5.3.0`): Web framework used to build the REST API, routing, and middlewares.
- **sequelize** (`^6.37.8`): Promise-based Node.js ORM used for database connection management, models, repositories, migrations, and seeders.
- **zod** (`^4.6.7`): Schema declaration and validation library used to validate incoming requests and environment configuration.
- **axios** (`^1.22.0`): Promise-based HTTP client used for communicating with external payment provider APIs.
- **swagger-jsdoc** (`^6.3.0`): Generates OpenAPI/Swagger specifications from JSDoc comments in the codebase.
- **swagger-ui-express** (`^5.0.1`): Serves interactive Swagger API documentation through Express.

### Development Dependencies

- **jest** (`^30.5.2`): JavaScript/TypeScript testing framework used for unit and integration tests.
- **supertest** (`^7.3.2`): HTTP assertion library used alongside Jest to test API routes and middlewares in integration tests.

## Folder Structure

```text
src/
├── config/
│   ├── database.ts
│   ├── env.ts
│   └── swagger.ts
│
├── modules/
│   └── payments/
│       ├── controllers/
│       ├── services/
│       ├── repositories/
│       ├── models/
│       ├── schemas/
│       ├── routes/
│       ├── types/
│       └── interfaces/
│
├── integrations/
│   └── payment-providers/
│       ├── interfaces/
│       ├── providers/
│       └── types/
│
├── middlewares/
│   ├── error-handler.ts
│   └── validate-request.ts
│
├── shared/
│   ├── errors/
│   ├── utils/
│   └── types/
│
├── database/
│   ├── migrations/
│   └── seeders/
│
├── docs/
│
├── app.ts
└── server.ts

tests/
├── integration/
└── unit/
```

### Directory Overview

- `src/config/`: Application configuration files (`database.ts`, `env.ts`, `swagger.ts`).
- `src/modules/payments/`: Feature module containing controllers, services, repositories, Sequelize models, Zod validation schemas, routes, types, and interfaces.
- `src/integrations/payment-providers/`: External payment provider adapters, interfaces, and types.
- `src/middlewares/`: Express middlewares for global error handling (`error-handler.ts`) and request validation (`validate-request.ts`).
- `src/shared/`: Reusable application-wide errors, utilities, and shared types.
- `src/database/`: Database migrations and seeders.
- `src/docs/`: Additional API documentation resources.
- `src/app.ts` & `src/server.ts`: Express application setup and HTTP server bootstrap.
- `tests/`: Automated unit and integration test suites.
