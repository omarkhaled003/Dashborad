## Analytics Dashboard (Next.js + Redux Toolkit)

This project is a **responsive analytics dashboard** built with **Next.js (App Router)**, **React**, **Tailwind CSS**, and **Redux Toolkit**.  
It demonstrates **mocked authentication**, a **dynamic data table** with sorting/filtering/pagination, **chart visualizations** with Recharts, and **PDF / Excel exports** for table data.  
The app is also **dockerized** for easy deployment and testing.

### Tech stack

- **Framework**: Next.js 14 (App Router) + React 18 + TypeScript
- **Styling**: Tailwind CSS
- **State management**: Redux Toolkit + React-Redux
- **Charts**: Recharts
- **Exports**: jsPDF + jspdf-autotable (PDF), xlsx (Excel)
- **Containerization**: Docker (Node 20, multi-stage build)

---

### Getting started

#### 1. Install dependencies

From the `dashboard` folder:

```bash
cd dashboard
npm install
```

#### 2. Run the development server

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.

#### 3. Demo credentials

- **Email**: `admin@example.com`
- **Password**: `password123`

These are validated by the mocked `/api/auth/login` endpoint.

---

### Features walkthrough

- **Authentication (mocked API)**
  - `/api/auth/login` validates the fixed demo credentials and returns a mock user + token.
  - `authSlice` in Redux Toolkit tracks `user`, `token`, loading state, and errors.
  - The root `app/page.tsx` switches between a **login screen** and the **dashboard** based on `isAuthenticated`.

- **Dynamic data table**
  - `/api/users` serves a mocked list of workspace users.
  - `dataSlice` fetches and stores these users via an async thunk.
  - `DataTable` provides:
    - **Search** (name, email, role)
    - **Status filter** (Active / Invited / Suspended)
    - **Sortable columns** (name, email, role, status, last active, usage %)
    - **Client-side pagination** (with page count and navigation)

- **PDF & Excel exports**
  - `DataTable` includes **Export PDF** and **Export Excel** buttons.
  - **PDF**: uses `jsPDF` + `jspdf-autotable` to export the current filtered/sorted dataset.
  - **Excel**: uses `xlsx` to generate a workbook from the same filtered/sorted dataset.

- **Charts**
  - `UsageChart` uses **Recharts** to visualize how many users fall into usage buckets (0–20%, 21–40%, etc.).
  - Chart is fully responsive and styled to match the dark dashboard theme.

- **Responsive UI**
  - Layout and components are styled with Tailwind CSS.
  - The login page, header, stats cards, chart panel, and table adapt to **mobile**, **tablet**, and **desktop** breakpoints.

- **State management**
  - `store.ts` configures a Redux store with `auth` and `data` slices.
  - `app/providers.tsx` wraps the app in `Provider` so that `useAppSelector` / `useAppDispatch` are available throughout.

---

### Docker usage

Build the image:

```bash
docker build -t analytics-dashboard .
```

Run the container:

```bash
docker run -p 3000:3000 analytics-dashboard
```

Then open `http://localhost:3000`.

---

### Git Flow & suggested commit messages

This project is structured to work well with **Git Flow**:

- **Main branches**
  - `main`: always points to the latest production-ready release.
  - `develop`: integration branch for the next release.

- **Support branches**
  - `feature/*`: new features (e.g. `feature/auth`, `feature/data-table`, `feature/charts`).
  - `release/*`: release preparation and final QA.
  - `hotfix/*`: urgent fixes from `main`.

Suggested local workflow:

```bash
git init
git checkout -b develop

git checkout -b feature/auth
# work on auth & Redux
git add .
git commit -m "Implement mocked auth flow with Redux Toolkit"

git checkout develop
git merge feature/auth

git checkout -b feature/data-table
# work on table + exports
git add .
git commit -m "Add sortable, filterable user table with PDF/Excel export"

git checkout develop
git merge feature/data-table
```

Example **meaningful commit messages**:

- `chore: scaffold Next.js dashboard with Tailwind and TypeScript`
- `feat(auth): add mocked login API and Redux slice`
- `feat(table): implement sortable, filterable user table with pagination`
- `feat(charts): visualize user usage distribution with Recharts`
- `chore(docker): add Dockerfile and container setup`

To publish to GitHub:

```bash
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
git push -u origin develop
```

> **Note**: I cannot create or push the GitHub repository from here, but the project is ready to be connected to any Git host. Use the commands above with your own GitHub URL.

---

### Demo recording guidelines

When you record your demo (e.g. with OBS, Loom, or similar), you can follow this outline:

1. **Intro (who you are & stack)**
   - Briefly mention that this is a Next.js + React + Tailwind + Redux Toolkit dashboard.
2. **Authentication**
   - Show the login page, explain the mocked `/api/auth/login` endpoint.
   - Log in with `admin@example.com / password123`.
3. **Dashboard overview**
   - Highlight the header with user info and logout.
   - Walk through the stats cards (active, invited, suspended, avg usage).
4. **Charts**
   - Show the usage distribution chart.
   - Explain what the buckets represent and how they’re derived from the mocked user data.
5. **Data table**
   - Demonstrate:
     - Searching by name/email/role.
     - Filtering by status.
     - Sorting columns and how the arrows change.
     - Pagination behavior.
6. **Exports**
   - Click **Export PDF** and open the generated PDF.
   - Click **Export Excel** and open the generated `.xlsx` file.
7. **Docker**
   - Show `docker build` and `docker run`, then access the app from the container.
8. **Wrap-up**
   - Summarize architecture: Next.js App Router, Redux Toolkit for state, Recharts for charts, Tailwind for responsive UI.

Make sure your **voice is clear** and that you briefly explain _why_ each part is implemented (not just _what_ it does).

---

### Implementation approach (short write-up)

- I manually scaffolded a **Next.js App Router** project with TypeScript and Tailwind, then wired up **Redux Toolkit** as the single source of truth for auth and user data.
- Authentication is intentionally mocked via a small `/api/auth/login` route so you can focus on front‑end behavior while still demonstrating an end‑to‑end login flow.
- User data is also mocked behind `/api/users`, then consumed by Redux thunks and rendered through a **reusable `DataTable` component** that centralizes sorting, filtering, pagination, and export logic.
- Charts are built with **Recharts** to keep the code simple while delivering a production-style visualization, and the whole app is wrapped in a **Docker multi-stage build** to make running the dashboard in a container straightforward.
