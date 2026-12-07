# DiagnostiqAI Architecture

## Project overview
DiagnostiqAI is a separate React web app for guided equipment troubleshooting, connected to a Spring Boot backend and MySQL.

## Tech stack, ports and URLs
- Frontend: React with Vite, JavaScript, port 5174. Local URL: http://localhost:5174
- Backend: Java with Spring Boot and Maven, port 8083. Local URL: http://localhost:8083
- Database: MySQL at localhost:3306, database Ai_db. Do not change the MySQL server or port.
- Check ports before starting services. If occupied, choose another free port and update this document and frontend API configuration. Never stop, replace or reconfigure an unrelated website or service.

## Layers and structure
Backend requests pass through Controller -> Service -> Repository -> Entity. Backend packages include `controller/`, `admincontrollers/`, `service/`, `adminservices/`, `repository/`, `entity/`, `dto/`, `filter/`, and `exception/`.
Frontend `src/` contains app setup, API client, reusable components, feature pages, hooks, styles, and utilities.

## Database tables
Initial tables: users, assets, troubleshooting_sessions, session_messages, audit_logs. Use foreign keys and timestamps. Never store plain-text passwords or JWTs.

## Authentication and authorization
Login uses a JWT in an HTTP-only cookie named `authToken`. Customer routes start with `/api`; admin routes start with `/admin`. Enforce roles on the server. Never expose credentials or tokens in responses or logs.

## API conventions
Use JSON, DTOs, standard HTTP methods and status codes, validation, and safe consistent errors. Configure CORS for the actual frontend origin. Browser requests using cookie auth must include credentials.

## Coding rules
Use clear names, focused components, environment-based API configuration, and no frontend secrets. Preserve unrelated services and ports.

## Current progress
React/Vite setup and signup page are in place and call `POST http://localhost:8083/api/users/register`. The frontend is configured for port 5174.
