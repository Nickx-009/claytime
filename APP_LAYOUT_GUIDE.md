# App Layout & Dashboard Guide

## ✅ Completed Tasks

### Task 1: App Layout (Protected Routes)

#### Left Sidebar (`src/components/app/sidebar.tsx`)

✅ **Width**: 256px (w-64) on desktop, hidden on mobile  
✅ **ClayTime Logo**: At top of sidebar  
✅ **Navigation Menu**:
- 📊 Dashboard (/dashboard)
- 💼 Roles (/roles)
- 👥 Candidates (/candidates)
- 📅 Interviews (/scheduling)
- ⚙️ Settings (/settings)

✅ **Active Route Highlighting**: Blue background (brand color) for active route  
✅ **User Section at Bottom**:
- Avatar with initials "JD"
- Name: "John Doe"
- Email: "john@company.com"
- Logout button (ghost variant)

✅ **Design**:
- Sidebar background: slate-50
- Active nav item: blue background (primary color)
- Smooth transitions for mobile menu
- Uses shadcn Avatar, Button, Separator

#### Top Header Bar (`src/components/app/header.tsx`)

✅ **Mobile Menu Toggle**: Hamburger icon (shows/hides sidebar)  
✅ **Page Title**: Dynamic based on pathname  
✅ **Right Side**:
- Search input (hidden on mobile)
- Notifications icon (bell) with badge showing "3"
- User avatar dropdown menu

✅ **Design**:
- Sticky header
- Responsive layout
- Uses shadcn Input, Badge, Dropdown Menu, Avatar

#### Main Content (`src/app/(app)/layout.tsx`)

✅ **Layout**: Flex layout with sidebar + main content  
✅ **Main Content**: Padding and independent scrolling  
✅ **Mobile**: Full width, sidebar slides in as overlay  
✅ **State Management**: Mobile menu state handled in layout

---

### Task 2: Dashboard Page

#### Page Structure (`src/app/(app)/dashboard/page.tsx`)

✅ **Page Header**:
- Heading: "Dashboard" (text-3xl, font-bold)
- Subheading: "Overview of your recruiting activity"

#### Stat Cards Grid

✅ **4 Cards**:
1. **Total Interviews**: 24, "+12% from last month" (green)
2. **Scheduled This Week**: 8, "+3 from last week" (green)
3. **Active Roles**: 5, "2 new this week" (blue)
4. **Pending Candidates**: 12, "+5 new applicants" (blue)

✅ **Layout**: 2x2 grid on desktop, 1 column on mobile  
✅ **Design**: Hover effects, icons from lucide-react

#### Recent Interviews Table

✅ **Columns**: Candidate, Role, Type, Date/Time, Status  
✅ **5 Mock Rows**:
1. Sarah Johnson | Senior Engineer | Technical | Today, 2:00 PM | Scheduled
2. Mike Chen | Product Manager | Panel | Today, 4:00 PM | Scheduled
3. Emily Davis | Designer | Portfolio | Yesterday | Completed
4. James Wilson | Engineer | Phone Screen | Yesterday | Completed
5. Lisa Brown | Marketing | Behavioral | Dec 18 | Cancelled

✅ **Status Badges**:
- Scheduled: Blue badge
- Completed: Green badge
- Cancelled: Gray badge

✅ **Design**: Alternating row colors, hover effects, responsive scrolling

#### Quick Actions

✅ **3 Buttons**:
1. "Create New Role" (primary)
2. "Add Candidate" (outline)
3. "Schedule Interview" (outline)

✅ **Design**: Flex wrap layout, icons from lucide-react

---

## 📁 File Structure

```
src/
├── app/
│   └── (app)/
│       ├── layout.tsx          ← App layout with sidebar/header
│       ├── dashboard/
│       │   └── page.tsx        ← Dashboard page
│       ├── roles/
│       │   └── page.tsx
│       ├── candidates/
│       │   └── page.tsx
│       ├── scheduling/
│       │   └── page.tsx
│       └── settings/
│           └── page.tsx
└── components/
    └── app/
        ├── sidebar.tsx         ← Sidebar component
        └── header.tsx          ← Header component
```

---

## 🎨 Design Features

### Sidebar
- **Background**: `slate-50` (light gray)
- **Active Item**: Primary blue background with white text
- **Hover**: Subtle gray background
- **User Section**: White background, separated with border

### Header
- **Sticky**: Stays at top when scrolling
- **Backdrop Blur**: Modern glass effect
- **Notifications Badge**: Red badge with "3" count
- **Search**: Hidden on mobile, visible on desktop

### Dashboard
- **Cards**: Hover shadow effect
- **Table**: Alternating row colors for readability
- **Responsive**: Mobile-first design
- **Type Safety**: Full TypeScript types for all data

---

## 🚀 Usage

### Access the Dashboard

1. Start dev server:
   ```bash
   cd /Users/nick/claytime
   npm run dev
   ```

2. Visit: `http://localhost:3001/dashboard`

### Navigate Between Pages

- Use sidebar navigation
- Click on nav items to switch pages
- Active page highlighted in blue

### Mobile Menu

- Tap hamburger icon (top left on mobile)
- Sidebar slides in from left
- Tap outside to close

---

## 🔧 TypeScript Types

All components use strict TypeScript:

- `SidebarProps`: Props for sidebar component
- `HeaderProps`: Props for header component
- `StatCard`: Interface for stat card data
- `Interview`: Interface for interview table data

---

## ✅ Verification Checklist

- [x] Sidebar with navigation and user section
- [x] Header with search, notifications, and user menu
- [x] Mobile menu toggle working
- [x] Active route highlighting
- [x] Dashboard with stat cards
- [x] Recent interviews table with mock data
- [x] Quick actions section
- [x] Responsive design (mobile/desktop)
- [x] TypeScript types for all data
- [x] Smooth transitions and hover effects

**Status**: ✅ Complete! App layout and dashboard are fully implemented.

