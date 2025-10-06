# JWT Authentication System - Implementation Guide

## 📋 Overview

This document describes the complete JWT authentication system implemented in the Angular frontend, integrated with a Spring Security + JWT backend.

## 🏗️ Architecture

### Directory Structure

```
src/app/
├── models/                    # Data models
│   ├── login-request.model.ts
│   ├── register-request.model.ts
│   ├── auth-response.model.ts
│   ├── user.model.ts
│   └── index.ts
├── service/                   # Business logic services
│   ├── auth.service.ts       # Authentication operations
│   ├── jwt.service.ts        # JWT token management
│   └── validation.service.ts
├── interceptors/              # HTTP interceptors
│   └── jwt.interceptor.ts    # JWT token injection & validation
├── guards/                    # Route guards
│   ├── auth.guard.ts         # Authentication guard
│   ├── role.guard.ts         # Role-based authorization guard
│   └── index.ts
└── component/
    ├── auth/                 # Login/Register page
    ├── dashboard/            # Main navigation hub
    ├── free/                 # Public authenticated content
    └── protected/            # Role-restricted content
```

## 📦 Models

### LoginRequest
```typescript
interface LoginRequest {
  email: string;
  password: string;
}
```

### RegisterRequest
```typescript
interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}
```

### AuthResponse
```typescript
interface AuthResponse {
  id: number;
  username: string;
  email: string;
  token: string;
}
```

### User
```typescript
interface User {
  id: number;
  username: string;
  email: string;
  roles: string[];  // Extracted from JWT
}
```

## 🔐 Services

### JwtService

Handles all JWT token operations:

**Key Methods:**
- `decodeToken(token: string)`: Decodes JWT and extracts payload
- `getRoles(token?: string)`: Extracts roles from JWT claims
- `isTokenExpired(token?: string)`: Validates token expiration
- `isTokenValid(token?: string)`: Complete token validation
- `saveToken(token: string)`: Stores token in localStorage
- `getToken()`: Retrieves token from localStorage
- `removeToken()`: Clears token
- `hasRole(role: string)`: Checks if user has specific role
- `hasAnyRole(roles: string[])`: Checks if user has any of the specified roles

**Security Features:**
- Automatic token decoding
- Expiration validation
- Role extraction from JWT claims
- Safe localStorage management

### AuthService

Manages authentication state and API communication:

**Key Methods:**
- `login(request: LoginRequest)`: Authenticates user
- `register(request: RegisterRequest)`: Registers new user
- `logout()`: Clears session and redirects to login
- `isAuthenticated()`: Checks if user is logged in
- `getCurrentUser()`: Returns current user observable
- `getUserRoles()`: Returns user roles array
- `hasRole(role: string)`: Role validation
- `hasAnyRole(roles: string[])`: Multiple role validation

**Features:**
- Observable-based user state management
- Automatic token handling
- AuthResponse to User mapping
- Role extraction and caching

## 🛡️ Interceptor

### JWT Interceptor

Automatically handles JWT tokens for all HTTP requests:

**Functionality:**
1. **Token Injection**: Adds `Authorization: Bearer {token}` header
2. **Expiration Check**: Validates token before sending request
3. **Error Handling**:
   - 401 Unauthorized → Clears token, redirects to /auth
   - 403 Forbidden → Redirects to home page
4. **Automatic Cleanup**: Removes expired tokens

**Configuration:**
```typescript
// app.config.ts
provideHttpClient(withInterceptors([jwtInterceptor]))
```

## 🚦 Guards

### AuthGuard

Protects routes requiring authentication:

```typescript
canActivate: [authGuard]
```

**Behavior:**
- ✅ Allows access if user is authenticated
- ❌ Redirects to `/auth` if not authenticated
- Preserves return URL for post-login redirect

### RoleGuard

Protects routes requiring specific roles:

```typescript
canActivate: [authGuard, roleGuard],
data: { roles: ['ROLE_ADMIN', 'ROLE_USER'] }
```

**Behavior:**
- ✅ Allows access if user has ANY of the required roles
- ❌ Redirects to `/dashboard` if insufficient permissions
- Works in conjunction with AuthGuard

## 🎨 Components

### Dashboard Component

**Purpose:** Main navigation hub after login

**Features:**
- Displays user information
- Shows assigned roles
- Navigation cards to Free and Protected zones
- Logout functionality

**Route:**
```typescript
{ path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] }
```

### Free Component

**Purpose:** Content accessible to all authenticated users

**Features:**
- No role restrictions
- User session information
- Educational content about public areas

**Route:**
```typescript
{ path: 'free', component: FreeComponent, canActivate: [authGuard] }
```

### Protected Component

**Purpose:** Role-restricted content area

**Features:**
- Requires ROLE_ADMIN or ROLE_USER
- Displays user roles and permissions
- Shows security features information
- Admin-specific content (conditional)

**Route:**
```typescript
{
  path: 'protected',
  component: ProtectedComponent,
  canActivate: [authGuard, roleGuard],
  data: { roles: ['ROLE_ADMIN', 'ROLE_USER'] }
}
```

### Auth Component (Enhanced)

**Updates Made:**
- Integrated with AuthService
- Handles login and registration
- Automatic redirect to dashboard on success
- Error handling and display

## 🔄 Authentication Flow

### Login Flow

1. User submits credentials in Auth component
2. AuthService.login() sends request to backend
3. Backend validates credentials and returns AuthResponse with JWT
4. JwtService saves token to localStorage
5. AuthService extracts user data and roles from JWT
6. User redirected to Dashboard
7. All subsequent requests include JWT via interceptor

### Registration Flow

1. User submits registration form
2. AuthService.register() sends request to backend
3. Backend creates user and returns AuthResponse with JWT
4. Same flow as login continues

### Protected Route Access

1. User navigates to protected route
2. AuthGuard checks if user is authenticated
3. RoleGuard checks if user has required roles
4. Access granted or denied based on validation
5. Invalid/expired tokens trigger automatic logout

## 🔒 Security Features

### Token Validation

- **Expiration Check**: Every request validates token expiration
- **Automatic Cleanup**: Expired tokens are removed automatically
- **Role Extraction**: Roles extracted directly from JWT claims
- **Secure Storage**: Token stored in localStorage (consider httpOnly cookies for production)

### Route Protection

- **Authentication Layer**: AuthGuard ensures user is logged in
- **Authorization Layer**: RoleGuard validates user permissions
- **Flexible Roles**: Support for multiple role requirements
- **Graceful Degradation**: Proper redirects on auth failures

### Error Handling

- **401 Unauthorized**: Auto-logout and redirect to login
- **403 Forbidden**: Redirect to safe page
- **Token Expiration**: Proactive validation before requests
- **User Feedback**: Clear error messages in UI

## 🎯 Usage Examples

### Protecting a Route with Authentication Only

```typescript
{
  path: 'profile',
  component: ProfileComponent,
  canActivate: [authGuard]
}
```

### Protecting a Route with Specific Roles

```typescript
{
  path: 'admin',
  component: AdminComponent,
  canActivate: [authGuard, roleGuard],
  data: { roles: ['ROLE_ADMIN'] }
}
```

### Checking Roles in Component

```typescript
constructor(private authService: AuthService) {}

ngOnInit() {
  if (this.authService.hasRole('ROLE_ADMIN')) {
    // Show admin features
  }
  
  if (this.authService.hasAnyRole(['ROLE_ADMIN', 'ROLE_MODERATOR'])) {
    // Show management features
  }
}
```

### Manual Token Operations

```typescript
constructor(private jwtService: JwtService) {}

checkToken() {
  const token = this.jwtService.getToken();
  const isValid = this.jwtService.isTokenValid();
  const roles = this.jwtService.getRoles();
  const username = this.jwtService.getUsername();
}
```

## 🌐 API Integration

### Backend Endpoints

```
POST /v1/api/auth/login
POST /v1/api/auth/register
```

### Request/Response Format

**Login Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Register Request:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Auth Response:**
```json
{
  "id": 1,
  "username": "johndoe",
  "email": "john@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### JWT Token Structure

**Header:**
```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```

**Payload:**
```json
{
  "sub": "john@example.com",
  "roles": ["ROLE_USER", "ROLE_ADMIN"],
  "iat": 1609459200,
  "exp": 1609545600
}
```

## 🎨 Styling

All components use **Tailwind CSS v4** with:
- Consistent color schemes
- Responsive design
- Grid pattern backgrounds
- Smooth transitions
- Modern card-based layouts

## 🚀 Quick Start

1. **Start Backend**: Ensure Spring Boot backend is running on `http://localhost:8080`

2. **Install Dependencies** (if needed):
```bash
npm install
```

3. **Run Frontend**:
```bash
npm start
```

4. **Access Application**:
   - Landing: `http://localhost:4200/`
   - Auth: `http://localhost:4200/auth`
   - Dashboard: `http://localhost:4200/dashboard` (requires login)

## 📝 Configuration

### Change API URL

The API URL is configured using Angular environments. Edit the appropriate environment file:

**Development** (`src/environments/environment.ts`):
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/v1/api',
};
```

**Production** (`src/environments/environment.prod.ts`):
```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-production-api.com/v1/api',
};
```

The AuthService automatically uses the correct environment:
```typescript
import { environment } from '../../environments/environment';

private readonly API_URL = `${environment.apiUrl}/auth`;
```

### Change Token Storage

Edit `jwt.service.ts`:
```typescript
private readonly TOKEN_KEY = 'your_token_key';
```

### Modify Required Roles

Edit route configuration in `app.routes.ts`:
```typescript
data: { roles: ['YOUR_ROLE_1', 'YOUR_ROLE_2'] }
```

## ✅ Best Practices Implemented

1. **Centralized Logic**: All JWT logic in JwtService
2. **Clean Separation**: Guards, services, and interceptors clearly separated
3. **Type Safety**: Full TypeScript typing
4. **Observable Patterns**: RxJS for state management
5. **Error Handling**: Comprehensive error catching and user feedback
6. **Scalability**: Easy to add new protected routes
7. **No Over-engineering**: Simple, straightforward implementation
8. **Security First**: Token validation on every request

## 🔧 Troubleshooting

### Token Not Being Sent

- Check if interceptor is registered in `app.config.ts`
- Verify token exists: `localStorage.getItem('auth_token')`

### Always Redirected to Login

- Check token expiration
- Verify backend JWT secret matches
- Check browser console for errors

### Roles Not Working

- Verify JWT contains `roles` claim
- Check role names match exactly (case-sensitive)
- Ensure backend includes roles in token generation

## 📚 Additional Resources

- [Angular HTTP Interceptors](https://angular.io/guide/http-intercept-requests-and-responses)
- [Angular Route Guards](https://angular.io/guide/router#preventing-unauthorized-access)
- [JWT.io](https://jwt.io/) - JWT Debugger
- [Spring Security JWT](https://spring.io/guides/tutorials/spring-boot-oauth2/)

## 🎉 Features Summary

✅ Complete JWT authentication system
✅ Role-based authorization
✅ Automatic token management
✅ HTTP interceptor for token injection
✅ Route guards (Auth & Role)
✅ Token expiration validation
✅ Clean, scalable architecture
✅ Tailwind CSS v4 styling
✅ Comprehensive error handling
✅ Type-safe TypeScript code
✅ Observable-based state management
✅ Easy to extend and maintain

---

**Created by:** Ghosty Development Team
**Version:** 1.0.0
**Last Updated:** 2024
