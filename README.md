
  # Responsive SaaS Dashboard Design

  This is a code bundle for Responsive SaaS Dashboard Design.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  
  # KinetoPanel - Enterprise Physiotherapy & Clinic Management Dashboard

A modern, high-performance, and data-driven SaaS dashboard designed for physiotherapy clinics and personal training studios. **KinetoPanel** empowers clinic administrators and trainers to manage patient onboarding, track rehabilitation video completion rates, schedule sessions, and monitor monthly financial growth—all in one unified interface.

**[Live Demo Link] https://kineto-panel.vercel.app/

---

## Business Problem & Solution

**The Problem:** Physiotherapy clinics often struggle with fragmented tools—using separate software for scheduling, billing, and tracking patient home-exercise compliance (e.g., watching assigned physical therapy videos). This leads to operational inefficiency and lower patient retention.

**The Solution:** KinetoPanel solves this by unifying clinic operations. It provides clear data visualization for business metrics (revenue, appointments) while offering granular insights into patient engagement with digital exercise plans.

---

## Key Features & UX Innovations

*   **Dynamic Business Intelligence:** Features responsive and interactive charts (powered by Recharts) visualizing monthly revenue growth and patient attendance trends, with real-time time-interval filtering (Last 7 days, 30 days, 12 months).
*   **Advanced Data Table Management:** A fully interactive patient and transaction registry with instant client-side global search, status badge filtering (Success, Pending, Failed), and pagination.
*   **URL-Persistent State:** Active filters, search queries, and selected views are automatically synchronized with the URL query parameters. Users can refresh the page or share the link without losing their active search state.
*   **Role-Based UI Simulation:** Includes a live top-bar toggle to switch perspectives between "Clinic Admin" (full financial reports, data deletion rights) and "Trainer/Physio" (restricted to schedules and patient video logs).
*   **Seamless Dark/Light Mode:** A tailored, high-contrast theme system that respects user preferences and saves choices instantly to `localStorage`.
*   ** Realistic API Simulation:** Implements asynchronous data fetching simulations using Mock JSON with controlled delays (`setTimeout`), custom loading spinners, and modern Skeleton Loading screens for a native desktop-app feel.

---

## Tech Stack & Architecture

*   **Framework:** React 19 (Vite) 
*   **Styling:** Tailwind CSS 
*   **UI Components:** shadcn/ui 
*   **Data Visualization:** Recharts / Tremor
*   **State Management:** Zustand (Lightweight, decoupled global state)
*   **Icons:** Lucide React

---

## Frontend Engineering Highlights

To demonstrate production-grade frontend practices, the following optimizations were implemented in this project:

1.  **Performance Optimization via Memoization:** Heavy multi-criteria filtering and data transformation logic on large mock datasets are wrapped in React's `useMemo` hook, ensuring a consistent 60 FPS rendering pipeline even on low-end mobile devices.
2.  **Clean Architecture & Component Reusability:** Followed a strict atomic design pattern. Common UI elements (Buttons, Badges, Table Rows, Metric Cards) are isolated, highly configurable via TypeScript interfaces, and fully decoupled from the business logic.
3.  **Accessibility (a11y):** Form fields and dropdown menus utilize semantic HTML and proper ARIA attributes via Radix UI primitives, ensuring basic keyboard navigation support.

---

## Demo Access

To explore the role-based features of the live application, use the following credentials on the login screen/toggle:

*   **Admin View:** Select "Clinic Admin" from the top header dropdown.
*   **Trainer View:** Select "Physiotherapist" from the top header dropdown.

---