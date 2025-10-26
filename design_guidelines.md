# Stock Trends Analysis Platform - Design Guidelines

## Design Approach

**Selected Approach:** Hybrid - Drawing from modern financial platforms (TradingView, Robinhood, Yahoo Finance) combined with Material Design principles for data-heavy applications.

**Core Principle:** Information density with clarity - maximize data visibility while maintaining scannable, hierarchical layouts that enable quick decision-making.

## Typography System

**Font Family:** 
- Primary: Inter or IBM Plex Sans (via Google Fonts CDN)
- Monospace: JetBrains Mono for numerical data, prices, and percentages

**Hierarchy:**
- H1 (Dashboard Title): text-3xl md:text-4xl, font-bold
- H2 (Section Headers): text-2xl, font-semibold
- H3 (Stock Ticker/Symbol): text-xl, font-bold, tracking-tight
- H4 (Card Titles): text-lg, font-semibold
- Body (Descriptions): text-base, font-normal
- Data Labels: text-sm, font-medium, uppercase, tracking-wide
- Numerical Data: text-lg md:text-xl, font-mono, font-semibold
- Small Data/Timestamps: text-xs, font-mono

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, and 8 (p-2, m-4, gap-6, space-y-8)

**Grid Structure:**
- Dashboard: 12-column grid (grid-cols-12)
- Main content area: 8-9 columns
- Sidebar/filters: 3-4 columns
- Stock cards grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Metrics display: grid-cols-2 md:grid-cols-4

**Container Strategy:**
- Max-width: max-w-7xl for main content
- Padding: px-4 md:px-6 lg:px-8
- Section spacing: space-y-6 md:space-y-8

## Core Layout Structure

### 1. Header Navigation (Fixed Top)
- Height: h-16
- Contains: Logo, search bar (centered, max-w-md), watchlist icon, settings
- Search bar: Prominent, always visible, autocomplete for ticker search
- Spacing: px-6, items-center, justify-between

### 2. Dashboard Overview Section
**Hero Data Display** (Not an image hero - data-focused)
- Market summary bar: flex layout with 4-6 key metrics
- Top bullish movers carousel/grid: Horizontal scroll on mobile, grid on desktop
- Quick stats cards: grid-cols-2 md:grid-cols-4
- Each stat card: p-4, rounded-lg, includes icon, label, value, change indicator

### 3. Main Analysis Dashboard
**Three-Column Layout (Desktop):**

**Left Sidebar (3 cols):**
- Filters panel: sticky top-20
- Bullish strength selector (checkboxes)
- Volume threshold slider
- Sector filters
- Time range selector
- Spacing: space-y-4, p-4

**Center Content (6 cols):**
- Stock list with infinite scroll
- Each stock row/card includes:
  - Ticker (bold, large)
  - Company name (smaller, below ticker)
  - Mini price chart (sparkline)
  - Current price (large, monospace)
  - Percentage change
  - Volume indicator badge
  - Bullish strength badge
  - Quick action buttons (View Details, Add to Watchlist)
- Card spacing: space-y-3, p-4, rounded-lg

**Right Sidebar (3 cols):**
- Market sentiment widget
- Trending analysis panel
- Volume alerts feed
- Upcoming earnings calendar preview
- Spacing: space-y-6, p-4

### 4. Detailed Stock View (Modal/Full Page)

**Layout Structure:**
- Full-width header: Ticker, company name, price, change (h-20)
- Grid layout below: grid-cols-1 lg:grid-cols-3, gap-6

**Column 1 (Main Chart Area - 2 cols on lg):**
- Large price chart with resistance levels overlay
- Height: min-h-96
- Chart controls: timeframe tabs (1D, 1W, 1M, 3M, 1Y)
- Technical indicators toggles below chart

**Column 2 (Metrics Sidebar - 1 col on lg):**
- Bullish Strength Card: Large visual indicator (gauge/progress), text description
- Unusual Volume Alert: Comparison chart, percentage vs average
- Analyst Estimates Card: Beat/Miss indicator, consensus data, grid of estimates
- Resistance Levels List: Sorted table with price levels
- Price Predictions: Weekly forecast cards, grid-cols-1, space-y-3

## Component Library

### Cards
- Base: rounded-lg, p-4 md:p-6, shadow-sm
- Compact data cards: p-3, rounded-md
- Featured/important cards: p-6, rounded-xl, shadow-md

### Data Tables
- Striped rows for readability
- Fixed header on scroll
- Monospace font for numbers
- Right-align numerical columns
- Compact: text-sm, py-2
- Hover states for rows

### Badges/Pills
- Rounded-full, px-3, py-1, text-xs, font-semibold
- Bullish strength: Different sizes (sm for Strong, xs for Weak)
- Volume alerts: Pulsing animation (animate-pulse) when unusual

### Buttons
- Primary CTA: px-6, py-3, rounded-lg, font-semibold
- Secondary: px-4, py-2, rounded-md, font-medium
- Icon buttons: p-2, rounded-full
- Ghost buttons for less emphasis: transparent background

### Charts & Visualizations
- Use Chart.js or Recharts via CDN
- Line charts: 2px stroke width, smooth curves
- Candlestick charts for detailed views
- Bar charts for volume
- Sparklines: 40-60px height, no axes, minimal design
- Resistance level overlays: Dashed horizontal lines

### Forms & Inputs
- Search: rounded-full, h-10, px-4, focus ring
- Filters: rounded-lg, consistent sizing
- Sliders: Modern range inputs with value display
- Checkboxes/radio: Custom styled, larger touch targets (min 44x44px)

### Progress Indicators
- Bullish strength gauge: Semi-circular, 120px diameter
- Volume comparison bars: Horizontal bars with percentage
- Loading states: Skeleton screens matching component structure

## Specialized Components

### Stock Card (List View)
Structure:
- Flex container: justify-between, items-center
- Left section: Ticker (flex-col), mini chart
- Center: Price data (flex-col, items-end)
- Right: Badges, action buttons
- Spacing: gap-4, p-4

### Earnings Estimate Widget
- Header: Quarter indicator, consensus badge
- Body: Grid of analyst estimates, beat/miss indicator icon
- Comparison chart: Expected vs actual bar chart
- Footer: Estimate range, date

### Resistance Level Display
- Visual: Horizontal level markers on chart
- List format: Table with price, distance percentage, strength
- Interactive: Hover to highlight on chart

### Price Prediction Card
- Time period header (1 Week, 2 Weeks, etc.)
- Target price: Large, monospace
- Confidence indicator: Progress bar
- Rationale: Bullet points, text-sm

## Navigation Patterns

**Primary:** Fixed top navigation
**Secondary:** Sticky filters sidebar
**Tertiary:** In-page tabs for chart timeframes
**Action buttons:** Floating action button (FAB) for quick add to watchlist on mobile

## Icons

**Library:** Heroicons (via CDN)
**Usage:**
- Navigation: 24px (w-6 h-6)
- Cards/inline: 20px (w-5 h-5)
- Badges: 16px (w-4 h-4)
- Large indicators: 32px (w-8 h-8)

Common icons: TrendingUp, TrendingDown, Bell (alerts), Search, Star (watchlist), ChartBar, Calendar

## Animations

**Minimal Usage:**
- Badge pulse for critical alerts only
- Smooth transitions on hover (transition-all duration-200)
- Chart data updates: Fade in new data points
- NO complex scroll animations or excessive motion

## Responsive Behavior

**Mobile (< 768px):**
- Stack all columns vertically
- Hide left sidebar, move to drawer/overlay
- Horizontal scroll for stock cards
- Simplified chart views
- Bottom navigation bar

**Tablet (768px - 1024px):**
- Two-column layout (main content + one sidebar)
- Compressed cards
- Maintain all functionality

**Desktop (> 1024px):**
- Full three-column layout
- Expanded data visibility
- Side-by-side comparisons enabled

## Images

**No hero image required** - This is a data-driven application, not a marketing site. Focus on data visualization and functional UI elements.