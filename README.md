# HMS Next.js Dashboard

A modern, responsive dashboard built with Next.js, React, and TailwindCSS. Features a custom cursor effect, interactive charts, and a clean UI design.

## Features

- ✅ **Modern Next.js Structure** - Uses App Router (`app` folder)
- ✅ **Responsive Design** - Fully responsive for desktop and tablet screens
- ✅ **Custom Cursor** - Animated cursor with hover effects
- ✅ **Interactive Charts** - Multiple chart types using Recharts
- ✅ **Dark Mode Support** - Built-in dark mode styling
- ✅ **Component-Based Architecture** - Well-organized, commented components

## Components

### Core Components

1. **Sidebar** (`components/Sidebar.tsx`)
   - Navigation menu with icons
   - User profile section
   - Mobile-responsive hamburger menu

2. **Header** (`components/Header.tsx`)
   - Search functionality
   - Notifications and settings
   - User profile dropdown

3. **DashboardCards** (`components/DashboardCards.tsx`)
   - Key metric cards with icons
   - Trend indicators
   - Color-coded categories

4. **ChartsSection** (`components/ChartsSection.tsx`)
   - Revenue line chart
   - Sales bar chart
   - Activity area chart

5. **RightPanel** (`components/RightPanel.tsx`)
   - Recent activity feed
   - Upcoming events
   - Quick stats

6. **CustomCursor** (`components/Cursor.tsx`)
   - Animated cursor trail
   - Hover state detection
   - Interactive element highlighting

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
hms-nextjs/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout with cursor component
│   └── page.tsx             # Main dashboard page
├── components/
│   ├── Cursor.tsx           # Custom cursor component
│   ├── Sidebar.tsx          # Left navigation sidebar
│   ├── Header.tsx           # Top navigation header
│   ├── DashboardCards.tsx   # Metric cards
│   ├── ChartsSection.tsx    # Chart visualizations
│   └── RightPanel.tsx       # Right sidebar panel
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Customization

### Changing Colors

Edit `tailwind.config.ts` to customize the color scheme, or modify the color classes directly in components.

### Adding New Charts

1. Import chart components from `recharts` in `ChartsSection.tsx`
2. Add your data array
3. Create a new `ResponsiveContainer` with your chart

### Modifying Cursor Behavior

Edit `components/Cursor.tsx` to change:
- Cursor size and colors
- Animation speed
- Hover detection logic

### Adding New Navigation Items

Edit the `menuItems` array in `components/Sidebar.tsx` to add or remove navigation items.

## Responsive Breakpoints

- **Mobile**: < 768px (Sidebar hidden, hamburger menu)
- **Tablet**: 768px - 1024px (Sidebar visible, RightPanel hidden)
- **Desktop**: > 1024px (Full layout with all panels)

## Technologies Used

- **Next.js 14** - React framework
- **React 18** - UI library
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **Recharts** - Chart library
- **Lucide React** - Icons

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- The custom cursor is disabled on mobile devices (touch screens)
- All data is currently dummy data - replace with your API calls
- Dark mode styling is included but toggle functionality can be added

## License

MIT
