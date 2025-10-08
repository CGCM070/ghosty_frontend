# 🏗️ JWT Authentication System - Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                         ANGULAR FRONTEND                             │
│                                                                       │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                      PRESENTATION LAYER                       │   │
│  │                                                               │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │   │
│  │  │  Landing │  │   Auth   │  │Dashboard │  │ Protected│   │   │
│  │  │Component │  │Component │  │Component │  │ Component│   │   │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │   │
│  │                                                               │   │
│  │  ┌──────────┐                                                │   │
│  │  │   Free   │                                                │   │
│  │  │Component │                                                │   │
│  │  └──────────┘                                                │   │
│  └───────────────────────────────┬───────────────────────────────┘   │
│                                  │                                    │
│  ┌───────────────────────────────▼───────────────────────────────┐   │
│  │                         ROUTING LAYER                          │   │
│  │                                                                │   │
│  │  ┌──────────────┐              ┌──────────────┐              │   │
│  │  │  AuthGuard   │              │  RoleGuard   │              │   │
│  │  │              │              │              │              │   │
│  │  │ - Check Auth │              │ - Check Role │              │   │
│  │  │ - Validate   │              │ - Validate   │              │   │
│  │  │   Token      │              │   Perms      │              │   │
│  │  └──────────────┘              └──────────────┘              │   │
│  └───────────────────────────────┬───────────────────────────────┘   │
│                                  │                                    │
│  ┌───────────────────────────────▼───────────────────────────────┐   │
│  │                       BUSINESS LOGIC LAYER                     │   │
│  │                                                                │   │
│  │  ┌──────────────┐              ┌──────────────┐              │   │
│  │  │ AuthService  │              │  JwtService  │              │   │
│  │  │              │              │              │              │   │
│  │  │ - Login      │◄─────────────┤ - Decode JWT │              │   │
│  │  │ - Register   │              │ - Validate   │              │   │
│  │  │ - Logout     │              │ - Get Roles  │              │   │
│  │  │ - State Mgmt │              │ - Storage    │              │   │
│  │  └──────────────┘              └──────────────┘              │   │
│  └───────────────────────────────┬───────────────────────────────┘   │
│                                  │                                    │
│  ┌───────────────────────────────▼───────────────────────────────┐   │
│  │                      HTTP INTERCEPTOR LAYER                    │   │
│  │                                                                │   │
│  │  ┌──────────────────────────────────────────────────────┐     │   │
│  │  │              JWT Interceptor                         │     │   │
│  │  │                                                       │     │   │
│  │  │  1. Check Token Existence                            │     │   │
│  │  │  2. Validate Token Expiration                        │     │   │
│  │  │  3. Add Authorization Header                         │     │   │
│  │  │  4. Handle 401/403 Errors                            │     │   │
│  │  └──────────────────────────────────────────────────────┘     │   │
│  └───────────────────────────────┬───────────────────────────────┘   │
│                                  │                                    │
│  ┌───────────────────────────────▼───────────────────────────────┐   │
│  │                         HTTP CLIENT                            │   │
│  └───────────────────────────────┬───────────────────────────────┘   │
└───────────────────────────────────┼────────────────────────────────┘
                                    │
                                    │ HTTP/HTTPS
                                    │
┌───────────────────────────────────▼────────────────────────────────┐
│                      SPRING BOOT BACKEND                            │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────┐    │
│  │                   AuthController                            │    │
│  │                                                             │    │
│  │  POST /v1/api/auth/login                                   │    │
│  │  POST /v1/api/auth/register                                │    │
│  └───────────────────────┬────────────────────────────────────┘    │
│                          │                                          │
│  ┌───────────────────────▼────────────────────────────────────┐    │
│  │              AuthenticationService                          │    │
│  └───────────────────────┬────────────────────────────────────┘    │
│                          │                                          │
│  ┌───────────────────────▼────────────────────────────────────┐    │
│  │                  JwtService                                 │    │
│  │                                                             │    │
│  │  - Generate Token with Roles                               │    │
│  │  - Sign with HS256                                         │    │
│  │  - Set Expiration                                          │    │
│  └─────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────┘
```

## Authentication Flow

```
┌──────────┐                                                    ┌──────────┐
│  User    │                                                    │ Backend  │
└────┬─────┘                                                    └────┬─────┘
     │                                                                │
     │  1. Navigate to /auth                                         │
     ├──────────────────────────────────────────────────────────────►│
     │                                                                │
     │  2. Enter credentials and submit                              │
     ├──────────────────────────────────────────────────────────────►│
     │     POST /v1/api/auth/login                                   │
     │     { email, password }                                       │
     │                                                                │
     │                                3. Validate credentials         │
     │                                4. Generate JWT with roles      │
     │                                                                │
     │  5. Return AuthResponse with JWT                              │
     │◄──────────────────────────────────────────────────────────────┤
     │     { id, username, email, token }                            │
     │                                                                │
     │  6. JwtService: Save token to localStorage                    │
     │  7. AuthService: Extract roles from JWT                       │
     │  8. AuthService: Set currentUser state                        │
     │  9. Router: Navigate to /dashboard                            │
     │                                                                │
     │  10. AuthGuard: Check authentication                          │
     │      ✓ Token exists and valid                                 │
     │                                                                │
     │  11. Render Dashboard with user info                          │
     │                                                                │
     ▼                                                                ▼
```

## Protected Route Navigation Flow

```
┌──────────┐                                                    ┌──────────┐
│  User    │                                                    │  Guards  │
└────┬─────┘                                                    └────┬─────┘
     │                                                                │
     │  1. Click "Enter Protected Zone"                              │
     ├──────────────────────────────────────────────────────────────►│
     │     Navigate to /protected                                    │
     │                                                                │
     │                                    2. AuthGuard.canActivate()  │
     │                                       - Check isAuthenticated()│
     │                                       - Token exists?          │
     │                                       - Token valid?           │
     │                                       ✓ Authenticated          │
     │                                                                │
     │                                    3. RoleGuard.canActivate()  │
     │                                       - Get required roles     │
     │                                         ['ROLE_ADMIN',         │
     │                                          'ROLE_USER']          │
     │                                       - Get user roles from JWT│
     │                                       - Check hasAnyRole()     │
     │                                       ✓ Has required role      │
     │                                                                │
     │  4. Access Granted - Render Protected Component               │
     │◄──────────────────────────────────────────────────────────────┤
     │                                                                │
     ▼                                                                ▼

     ┌────────────────────────────────────────────────────────┐
     │  If AuthGuard fails:                                    │
     │  - Remove expired token                                 │
     │  - Navigate to /auth with returnUrl                     │
     └────────────────────────────────────────────────────────┘

     ┌────────────────────────────────────────────────────────┐
     │  If RoleGuard fails:                                    │
     │  - User authenticated but lacks permission              │
     │  - Navigate to /dashboard                               │
     │  - Show insufficient permissions message                │
     └────────────────────────────────────────────────────────┘
```

## HTTP Request Flow with JWT Interceptor

```
┌──────────┐         ┌───────────┐         ┌──────────┐         ┌──────────┐
│Component │         │Interceptor│         │ Backend  │         │ Response │
└────┬─────┘         └─────┬─────┘         └────┬─────┘         └────┬─────┘
     │                     │                     │                     │
     │  1. HTTP Request    │                     │                     │
     ├────────────────────►│                     │                     │
     │                     │                     │                     │
     │              2. Get Token from            │                     │
     │                 localStorage               │                     │
     │                     │                     │                     │
     │              3. Validate Token            │                     │
     │                 - Check expiration        │                     │
     │                 - If expired:             │                     │
     │                   • Remove token          │                     │
     │                   • Navigate to /auth     │                     │
     │                   • Throw error           │                     │
     │                     │                     │                     │
     │              4. Clone Request             │                     │
     │                 Add Header:               │                     │
     │                 Authorization: Bearer JWT │                     │
     │                     │                     │                     │
     │                     │  5. Send Request    │                     │
     │                     ├────────────────────►│                     │
     │                     │                     │                     │
     │                     │                     │  6. Process Request │
     │                     │                     │     Validate JWT    │
     │                     │                     │     Check roles     │
     │                     │                     │                     │
     │                     │  7. Response        │                     │
     │                     │◄────────────────────┤                     │
     │                     │                     │                     │
     │              8. Handle Errors             │                     │
     │                 - 401: Logout & /auth     │                     │
     │                 - 403: Navigate /         │                     │
     │                     │                     │                     │
     │  9. Return Response │                     │                     │
     │◄────────────────────┤                     │                     │
     │                     │                     │                     │
     ▼                     ▼                     ▼                     ▼
```

## JWT Token Structure

```
┌─────────────────────────────────────────────────────────────────┐
│                         JWT TOKEN                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  HEADER                                                          │
│  ┌────────────────────────────────────────────────────────┐     │
│  │  {                                                      │     │
│  │    "alg": "HS256",                                      │     │
│  │    "typ": "JWT"                                         │     │
│  │  }                                                      │     │
│  └────────────────────────────────────────────────────────┘     │
│                                                                  │
│  PAYLOAD (Claims)                                                │
│  ┌────────────────────────────────────────────────────────┐     │
│  │  {                                                      │     │
│  │    "sub": "user@example.com",   ← Username/Email       │     │
│  │    "roles": [                   ← User Roles           │     │
│  │      "ROLE_USER",                                      │     │
│  │      "ROLE_ADMIN"                                      │     │
│  │    ],                                                  │     │
│  │    "iat": 1609459200,           ← Issued At            │     │
│  │    "exp": 1609545600            ← Expiration           │     │
│  │  }                                                      │     │
│  └────────────────────────────────────────────────────────┘     │
│                                                                  │
│  SIGNATURE                                                       │
│  ┌────────────────────────────────────────────────────────┐     │
│  │  HMACSHA256(                                            │     │
│  │    base64UrlEncode(header) + "." +                     │     │
│  │    base64UrlEncode(payload),                           │     │
│  │    secret                                              │     │
│  │  )                                                      │     │
│  └────────────────────────────────────────────────────────┘     │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│               HOW JWT IS USED IN APPLICATION                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. JwtService.decodeToken()                                     │
│     → Extracts payload from base64                              │
│                                                                  │
│  2. JwtService.getRoles()                                        │
│     → Returns ["ROLE_USER", "ROLE_ADMIN"]                       │
│                                                                  │
│  3. JwtService.isTokenExpired()                                  │
│     → Compares exp with current time                            │
│                                                                  │
│  4. JwtService.hasRole(role)                                     │
│     → Checks if role exists in roles array                      │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## State Management

```
┌──────────────────────────────────────────────────────────────────┐
│                      AuthService State                            │
├──────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │  currentUserSubject: BehaviorSubject<User | null>       │    │
│  │  currentUser$: Observable<User | null>                  │    │
│  └─────────────────────────────────────────────────────────┘    │
│                           │                                       │
│                           │                                       │
│                           ▼                                       │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │  Components subscribe to currentUser$                    │    │
│  │  - Dashboard                                             │    │
│  │  - Protected                                             │    │
│  │  - Free                                                  │    │
│  │  - Any component needing user state                      │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │  State Updates:                                          │    │
│  │                                                          │    │
│  │  1. Login/Register success:                             │    │
│  │     currentUserSubject.next(user)                       │    │
│  │                                                          │    │
│  │  2. Logout:                                             │    │
│  │     currentUserSubject.next(null)                       │    │
│  │                                                          │    │
│  │  3. App initialization:                                 │    │
│  │     loadCurrentUser() from localStorage                 │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

## Security Layers

```
┌─────────────────────────────────────────────────────────────────┐
│                     SECURITY ARCHITECTURE                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Layer 1: Route Protection                                       │
│  ┌────────────────────────────────────────────────────────┐     │
│  │  AuthGuard                                              │     │
│  │  - Checks if user is authenticated                      │     │
│  │  - Validates token existence and expiration             │     │
│  │  - Redirects to /auth if not authenticated              │     │
│  └────────────────────────────────────────────────────────┘     │
│                           ↓                                      │
│  Layer 2: Role Authorization                                     │
│  ┌────────────────────────────────────────────────────────┐     │
│  │  RoleGuard                                              │     │
│  │  - Checks if user has required roles                    │     │
│  │  - Validates role permissions from JWT                  │     │
│  │  - Redirects to /dashboard if insufficient perms        │     │
│  └────────────────────────────────────────────────────────┘     │
│                           ↓                                      │
│  Layer 3: HTTP Request Security                                  │
│  ┌────────────────────────────────────────────────────────┐     │
│  │  JWT Interceptor                                        │     │
│  │  - Validates token before each request                  │     │
│  │  - Checks token expiration                              │     │
│  │  - Adds Authorization header                            │     │
│  │  - Handles 401/403 errors                               │     │
│  └────────────────────────────────────────────────────────┘     │
│                           ↓                                      │
│  Layer 4: Backend Validation                                     │
│  ┌────────────────────────────────────────────────────────┐     │
│  │  Spring Security + JWT Filter                           │     │
│  │  - Validates JWT signature                              │     │
│  │  - Checks token expiration (server-side)                │     │
│  │  - Validates user permissions                           │     │
│  │  - Enforces role-based access control                   │     │
│  └────────────────────────────────────────────────────────┘     │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## Component Interaction Diagram

```
                              ┌──────────────┐
                              │   Landing    │
                              │  Component   │
                              └──────┬───────┘
                                     │
                                     ▼
                              ┌──────────────┐
                              │     Auth     │
                              │  Component   │
                              └──────┬───────┘
                                     │
                        ┌────────────┼────────────┐
                        │                         │
                   Login/Register           JWT Token Stored
                        │                         │
                        ▼                         ▼
                 ┌─────────────┐         ┌──────────────┐
                 │ AuthService │◄────────┤  JwtService  │
                 │             │         │              │
                 │ - State     │         │ - Decode     │
                 │ - API calls │         │ - Validate   │
                 └─────────────┘         │ - Roles      │
                        │                └──────────────┘
                        │
                        ▼
                 ┌──────────────┐
                 │  Dashboard   │
                 │  Component   │
                 └──────┬───────┘
                        │
            ┌───────────┼───────────┐
            │                       │
            ▼                       ▼
     ┌─────────────┐         ┌─────────────┐
     │    Free     │         │  Protected  │
     │  Component  │         │  Component  │
     │             │         │             │
     │ (No role    │         │ (Requires   │
     │  required)  │         │  ROLE_*)    │
     └─────────────┘         └─────────────┘
```

## Folder Organization

```
src/app/
│
├── models/                    ← Data Transfer Objects
│   ├── login-request.model.ts      (API Request)
│   ├── register-request.model.ts   (API Request)
│   ├── auth-response.model.ts      (API Response)
│   ├── user.model.ts                (App State)
│   └── index.ts                     (Barrel Export)
│
├── service/                   ← Business Logic
│   ├── auth.service.ts             (Authentication)
│   ├── jwt.service.ts              (Token Management)
│   └── validation.service.ts       (Form Validation)
│
├── interceptors/              ← HTTP Middleware
│   └── jwt.interceptor.ts          (Token Injection)
│
├── guards/                    ← Route Protection
│   ├── auth.guard.ts               (Authentication)
│   ├── role.guard.ts               (Authorization)
│   └── index.ts                     (Barrel Export)
│
└── component/                 ← UI Components
    ├── auth/                       (Login/Register)
    ├── dashboard/                  (Main Hub)
    ├── free/                       (Public Content)
    └── protected/                  (Role Content)
```
