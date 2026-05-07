# EduCast — Content Broadcasting System

A modern school content broadcasting platform where teachers upload educational content, principals review and approve it, and students view it live — all in real time.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 8 |
| Routing | React Router DOM v7 |
| Server State | TanStack React Query v5 |
| Forms | React Hook Form + Zod |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| Fonts | Space Grotesk (display) + Inter (body) |
| Notifications | React Hot Toast |
| Date Utilities | date-fns |

---

## Getting Started

```bash
npm install
npm run dev
```

The app opens in your system default browser at `http://localhost:5173`.

### Demo Credentials

| Role | Email | Password |
|---|---|---|
| Principal | principal@school.edu | password123 |
| Teacher | teacher@school.edu | password123 |
| Teacher 2 | teacher2@school.edu | password123 |

> Any email not already in the system will be accepted and logged in as a teacher role.

---

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── AppLayout.jsx       # Root layout wrapper for authenticated pages
│   │   ├── Navbar.jsx          # Fixed top navbar — theme toggle, user info, logout
│   │   └── Sidebar.jsx         # Collapsible left sidebar — role-based nav links
│   └── ui/
│       ├── ContentCard.jsx     # Card for displaying a single content item
│       ├── EmptyState.jsx      # Empty/zero-state placeholder component
│       ├── Modal.jsx           # Reusable modal dialog
│       ├── Pagination.jsx      # Centered pagination with ellipsis support
│       ├── ProtectedRoute.jsx  # Route guard with role-based redirect
│       ├── Skeleton.jsx        # CardSkeleton + RowSkeleton loading states
│       ├── StatCard.jsx        # Dashboard stat tile with icon and value
│       └── StatusBadge.jsx     # Approval status + schedule status badges
│
├── context/
│   ├── AuthContext.jsx         # Global auth state — user, login, logout
│   ├── SidebarContext.jsx      # Global sidebar open/close state
│   └── ThemeContext.jsx        # Dark/light mode — persisted to localStorage
│
├── pages/
│   ├── LandingPage.jsx         # Public landing page — hero, features, CTA
│   ├── LoginPage.jsx           # Login form with demo credential fill
│   ├── teacher/
│   │   ├── TeacherDashboard.jsx  # Stats + recent uploads
│   │   ├── UploadContent.jsx     # Drag-and-drop upload form
│   │   └── MyContent.jsx         # Paginated content list with filters
│   ├── principal/
│   │   ├── PrincipalDashboard.jsx  # Stats + paginated pending approvals
│   │   ├── Approvals.jsx           # Full approval queue with search + pagination
│   │   └── AllContent.jsx          # All content with status filter + pagination
│   └── public/
│       └── LivePage.jsx        # Public live broadcast page — no login required
│
├── services/
│   ├── auth.service.js         # Login, logout, getCurrentUser, token management
│   ├── content.service.js      # CRUD for content — getMyContent, upload, live feed
│   └── approval.service.js     # Approve and reject content actions
│
├── utils/
│   ├── mockData.js             # In-memory data store — 8 users, 80 content items
│   └── helpers.js              # formatDate, formatFileSize, getScheduleStatus, generateId
│
├── App.jsx                     # Route definitions + provider tree
├── main.jsx                    # React DOM entry point
└── index.css                   # Global styles, fonts, animations, skeleton keyframes
```

---

## Authentication Flow

Authentication is entirely client-side using localStorage to simulate a JWT-based backend.

```
User submits email + password
        │
        ▼
authService.login()
  ├── Searches MOCK_USERS for matching email + password
  ├── If email exists but password wrong → throws "Invalid email or password"
  ├── If email not in system → creates a dynamic teacher session (any credentials accepted)
  └── On success:
        ├── Generates a mock JWT token: "mock-jwt-{userId}-{timestamp}"
        ├── Stores token in localStorage (key: cbs_token)
        ├── Stores sanitised user object in localStorage (key: cbs_user, password stripped)
        └── Returns { token, user }
        │
        ▼
AuthContext.login()
  ├── Calls authService.login()
  ├── Sets user state in React context
  └── Returns user object to LoginPage
        │
        ▼
LoginPage.onSubmit()
  └── Navigates to /teacher or /principal based on user.role
```

**Session persistence:** On app load, `AuthContext` initialises user state by calling `authService.getCurrentUser()` which reads from localStorage. If a valid session exists, the user is already logged in without re-entering credentials.

**Logout:** Clears both localStorage keys, sets user state to null, and navigates to `/login` with `replace: true` so the dashboard is removed from browser history.

---

## Role-Based Routing

There are three route categories:

### Public Routes (no auth required)
| Path | Component | Description |
|---|---|---|
| `/` | LandingPage | Marketing/landing page |
| `/login` | LoginPage | Authentication form |
| `/live/:teacherId` | LivePage | Public live broadcast viewer |

### Teacher Routes (auth + role = teacher)
| Path | Component | Description |
|---|---|---|
| `/teacher` | TeacherDashboard | Stats overview + recent uploads |
| `/teacher/upload` | UploadContent | Drag-and-drop content upload form |
| `/teacher/content` | MyContent | Paginated list of own uploads |

### Principal Routes (auth + role = principal)
| Path | Component | Description |
|---|---|---|
| `/principal` | PrincipalDashboard | Stats + paginated pending approvals |
| `/principal/approvals` | Approvals | Full approval queue with search |
| `/principal/content` | AllContent | All content across all teachers |

**ProtectedRoute** wraps every authenticated route. It performs two checks:
1. If not authenticated → redirect to `/login` (preserving the intended path in `location.state.from`)
2. If authenticated but wrong role → redirect to the user's correct dashboard

**AuthRedirect** at `/app` reads the current user's role and redirects to the appropriate dashboard, used as a generic post-login landing fallback.

---

## API Integration Approach

There is no real backend. All data lives in a single in-memory module (`src/utils/mockData.js`) that exports a mutable array `MOCK_CONTENT` and helper mutation functions. The service layer sits on top of this and simulates real API behaviour.

### Service Layer Pattern

Each service file (`auth.service.js`, `content.service.js`, `approval.service.js`) exposes async functions that:
- Call `delay(ms)` to simulate network latency (600–1200ms)
- Read from or mutate `MOCK_CONTENT` / `MOCK_USERS`
- Throw `Error` objects on validation failure (same as a real API would)
- Return plain data objects (same shape a REST API would return)

This means swapping to a real backend only requires updating the service files — no changes to components, contexts, or React Query usage.

### React Query Usage

All data fetching goes through TanStack React Query:

```js
// Reading data
const { data, isLoading } = useQuery({
  queryKey: ['teacher-content', user.id],
  queryFn: contentService.getMyContent,
  refetchInterval: 30000,   // auto-poll every 30s
});

// Mutating data
const mutation = useMutation({
  mutationFn: approvalService.approveContent,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['pending-content'] });
    queryClient.invalidateQueries({ queryKey: ['principal-stats'] });
  },
});
```

After any mutation (approve, reject, upload), related query keys are invalidated so all dependent components re-fetch automatically.

### Polling / Auto-refresh

| Page | Interval | Purpose |
|---|---|---|
| LivePage | 30s | Keep live broadcast current |
| MyContent | 30s | Reflect approval status changes |
| Approvals | 15s | Catch new submissions quickly |

---

## State Management Approach

State is split into three layers:

### 1. Server State — TanStack React Query
All async data (content lists, stats, pending approvals) is managed by React Query. It handles caching, background refetching, loading/error states, and cache invalidation after mutations. Components never hold fetched data in local `useState`.

### 2. Global Client State — React Context
Three contexts handle app-wide synchronous state:

| Context | State | Persistence |
|---|---|---|
| `AuthContext` | `user`, `loading`, `login()`, `logout()` | localStorage (token + user) |
| `ThemeContext` | `dark`, `toggle()` | localStorage (cbs_theme) |
| `SidebarContext` | `sidebarOpen`, `setSidebarOpen` | In-memory (resets on page reload) |

`SidebarContext` exists specifically to prevent sidebar state from resetting on route changes. Since each page mounts its own `AppLayout`, sidebar state had to be lifted above the router into a persistent context.

### 3. Local UI State — useState
Used only for ephemeral UI concerns within a single component:
- Form field visibility (show/hide password)
- Modal open/close state
- Current page number for pagination
- Active filter tab
- Search input value
- Drag-over state on the upload dropzone

---

## Bonus Features Implemented

| Feature | Implementation |
|---|---|
| TanStack React Query | All data fetching, caching, mutation, and invalidation |
| Light / Dark mode | ThemeContext with localStorage persistence, toggle on every navbar |
| Drag-and-drop upload | Native drag events on UploadContent with visual feedback |
| Pagination | Shared `Pagination` component on all content list pages |
| Polling / auto-refresh | `refetchInterval` on LivePage, MyContent, and Approvals |
| Reusable components | ContentCard, StatCard, EmptyState, Modal, Skeleton, StatusBadge, Pagination |
| Skeleton loaders | `CardSkeleton` and `RowSkeleton` shown during all loading states |
| Protected routes | `ProtectedRoute` with authentication check and role-based redirect |

---

## Assumptions

1. **No real backend** — The project spec did not require a backend. All data is stored in-memory in `mockData.js`. Refreshing the browser resets any content uploaded during the session (uploaded file URLs use `URL.createObjectURL` which is tab-scoped).

2. **Any credentials are accepted** — If a user enters an email not in `MOCK_USERS`, they are logged in as a teacher. This was intentional to allow easy exploration without being locked out. Only existing emails with wrong passwords are rejected.

3. **Role assignment for new users** — Dynamic users (not in mock data) are always assigned the `teacher` role. There is no self-registration flow for principals.

4. **File storage is simulated** — Uploaded files are not persisted to a server. `URL.createObjectURL()` is used to generate a preview URL. In a real implementation this would be replaced with a presigned S3 upload.

5. **Token is not validated** — The mock JWT (`mock-jwt-{id}-{timestamp}`) is stored in localStorage but never cryptographically verified. In production this would be a real signed JWT validated on every request.

6. **Sidebar state resets on page reload** — `SidebarContext` is in-memory only. This is intentional — a collapsed sidebar on fresh load is the expected default UX.

7. **Principal cannot upload content** — Only teachers have the upload flow. Principals are assumed to be administrative-only users in this system.

8. **Live page is fully public** — `/live/:teacherId` requires no authentication. This matches the requirement that students can view broadcasts without an account.

9. **Content approval is immediate** — There is no email notification or async queue. Approving or rejecting content updates the in-memory store instantly and React Query invalidation propagates the change to all open views within the same session.

10. **Pagination page size is 8** — Chosen to be large enough to show meaningful content on desktop while still demonstrating pagination with the 80-item mock dataset.
