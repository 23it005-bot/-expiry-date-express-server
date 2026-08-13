# Task 2: Implementing Auth APIs - Login & Register

## Summary of Accomplishments

Implemented authentication endpoints (`/auth/register` and `/auth/login`), User Mongoose model, password hashing via `bcryptjs`, JWT token authorization middleware, and OpenAPI 3.0 Swagger UI documentation.

### Features & Endpoints Implemented

1. **User Model (`models/User.js`)**:
   - Mongoose Schema with attributes: `name`, `email` (unique, lowercase), `password` (hashed using bcrypt), and timestamps (`createdAt`, `updatedAt`).
   - Includes `pre('save')` hook for hashing passwords and `matchPassword` instance method.

2. **Auth Controllers (`controllers/authController.js`)**:
   - `registerUser`: Validates input, prevents duplicate registrations, hashes password, generates JWT token, returns `201 Created`.
   - `loginUser`: Validates credentials against stored hash, generates JWT token, returns `200 OK` or `401 Unauthorized`.
   - `getMe`: Protected endpoint returning authenticated user details.

3. **JWT Authentication Middleware (`middleware/authMiddleware.js`)**:
   - `protect`: Verifies Bearer JWT token from `Authorization` header.

4. **Swagger Documentation (`config/swagger.js` & `routes/authRoutes.js`)**:
   - Integrated `swagger-ui-express` and `swagger-jsdoc`.
   - Interactive Swagger UI served at `http://localhost:5001/api-docs` and `http://localhost:5001/docs`.
   - Comprehensive OpenAPI schemas for `RegisterRequest`, `LoginRequest`, `AuthResponse`, and `ErrorResponse`.

## Verification Logs

Ran automated node test script testing all endpoints:
- `POST /auth/register` -> `201 Created`
- Duplicate Registration -> `400 Bad Request`
- `POST /auth/login` -> `200 OK`
- Invalid Login -> `401 Unauthorized`
- `GET /auth/me` with Bearer Token -> `200 OK`
- `GET /api-docs/` -> `200 OK` (Swagger UI HTML)
