# Sravan Cars — Hyderabad Pre-Owned Marketplace & Self-Drive Rentals

A polished, animated, fully-interactive demo web application for **Sravan Cars** — a Hyderabad-based automotive enterprise specializing in certified used car sales and self-drive vehicle rentals.

Designed with a modern SaaS aesthetic inspired by **Fleetly SaaS UI**, featuring Framer Motion split hero transitions, Zustand state management with `localStorage` persistence, and an operational Admin Management Portal.

---

## 🔑 Admin Portal Credentials

- **URL**: [http://localhost:5173/admin/login](http://localhost:5173/admin/login)
- **Username**: `admin`
- **Password**: `sravan@123`

*(Note: Session is persisted in `localStorage`. Any car added, edited, or deleted in Admin immediately updates the public Buy and Rent pages.)*

---

## ⚡ How to Run Locally

```bash
# 1. Clone or navigate to directory
cd cars

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

To verify a production build:
```bash
npm run build
npm run preview
```

---

## 🛠️ Tech Stack & Key Libraries

- **React 18 + Vite** (Fast build system & HMR)
- **Tailwind CSS v4** (Fleetly dark SaaS design system, glassmorphic panels, neon accents)
- **Framer Motion** (Split hero expand physics, page transitions, live price calculator animations)
- **React Router v6** (Public marketplace + Protected Admin routes)
- **Zustand** (Global inventory state + `localStorage` persistence)
- **lucide-react** (Crisp automotive and interface icons)
- **react-hot-toast** (Toast notifications for admin and booking workflows)

---

## 📁 Project Structure Overview

```
cars/
├── index.html
├── package.json
├── vite.config.ts
└── src/
    ├── App.tsx                    # Router & Layout setup
    ├── main.tsx                   # Entry point
    ├── index.css                  # Fleetly design tokens & glassmorphism
    ├── types/
    │   └── car.ts                 # TypeScript definitions for Car, Filters, Bookings
    ├── data/
    │   └── mockCars.ts            # Seed data: 15 Buy cars + 10 Rent cars in Hyderabad
    ├── store/
    │   ├── useCarStore.ts         # Zustand store with localStorage sync & CRUD
    │   └── useAdminStore.ts       # Hardcoded admin auth store
    ├── components/
    │   ├── common/
    │   │   ├── Navbar.tsx         # Sticky glass nav with Buy/Rent mode pill
    │   │   ├── Footer.tsx         # Hyderabad locations & support details
    │   │   ├── FloatingContact.tsx # Floating WhatsApp & direct call buttons
    │   │   ├── Badge.tsx          # Sravan Verified, Featured, and Status badges
    │   │   └── SkeletonCard.tsx   # Loading placeholders
    │   ├── landing/
    │   │   ├── HeroSplit.tsx      # Hover split expand/contract & mobile stack
    │   │   ├── StatSection.tsx    # Animated trust counters
    │   │   └── Testimonials.tsx   # Hyderabad user reviews
    │   ├── buy/
    │   │   ├── CarCard.tsx        # Pre-owned car card
    │   │   ├── FilterSidebar.tsx  # Multi-facet filters & sliders
    │   │   └── TestDriveModal.tsx # Free home test drive booking modal
    │   ├── rent/
    │   │   ├── RentCarCard.tsx    # Self-drive car card
    │   │   └── BookingModal.tsx   # Multi-step rental booking + Demo OTP
    │   └── admin/
    │       └── ProtectedRoute.tsx # Route guard for admin panel
    └── pages/
        ├── LandingPage.tsx        # Root landing with hero split
        ├── BuyListingPage.tsx     # Used car search & multi-facet filters
        ├── BuyDetailPage.tsx      # Specs, gallery, EMI calculator, test drive modal
        ├── RentListingPage.tsx    # Date/Location picker bar & rental cards
        ├── RentDetailPage.tsx     # Live recalculating date price calculator
        ├── AboutPage.tsx          # Company story & Hyderabad hubs
        ├── ContactPage.tsx        # Contact details & mock form
        ├── AdminLoginPage.tsx     # Admin authentication screen
        ├── AdminDashboardPage.tsx # Fleet analytics, metrics & SVG charts
        ├── AdminInventoryPage.tsx # Inventory table with quick status toggles
        └── AdminFormPage.tsx      # Add/Edit car form with multi-image URL + Base64 upload
```

---

## 📌 Mocked vs Functional Architecture (Demo Scope)

As specified for this portfolio demo, real backend services are convincingly mocked:
- **State & Database**: Fully functional via `localStorage` (changes in Admin persist across browser refreshes and sync live to `/buy` and `/rent`).
- **Payment & Booking**: Multi-step booking flow terminates in a realistic mock confirmation screen with generated Booking ID (`HYD-RENT-xxxx`).
- **OTP / Verification**: Accepts any 4-digit code (e.g. `1234`), clearly labeled `// DEMO MOCK`.
- **Authentication**: Hardcoded admin credentials (`admin` / `sravan@123`) persisted in `localStorage`.
- **Image Storage**: Images loaded via Unsplash URLs or uploaded local files converted to Base64 data URLs.
