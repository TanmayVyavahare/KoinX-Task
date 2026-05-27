# 📈 KoinX - Tax Loss Harvesting Dashboard

A responsive, high-performance **React + Tailwind CSS** Tax Loss Harvesting Dashboard built for active crypto investors. This tool helps users analyze capital gains, inspect asset holdings, and simulate tax offsets in real-time by selecting underperforming tokens to harvest losses.

Developed with clean architecture, ES6 arrow functions, generic abstractions, and interactive micro-animations.

---

## ⚡ Core Features

### 1. Capital Gains Analytics (Pre & Post Harvesting)
* **Real-time Tax Offsets**: Capital gains are computed dynamically:
  * `Net gains = profits - losses` (computed for STCG and LTCG).
  * `Realised Capital Gains = Net STCG + Net LTCG`.
* **Simulated Harvesting Card**: Initially mirrors pre-harvesting gains. When you select rows, it adds token gains (`gain > 0`) to **Profits** and token losses (`gain < 0`) as positive increments to **Losses** (`Math.abs(gain)`). It updates net/realised figures instantly.
* **Savings Indicator**: Shows an animated tax savings notification (`Tax Harvesting Saved: $X of gains offset`) only when pre-harvesting realized capital gains exceed post-harvesting gains.

### 2. Formatted 6-Column Holdings Table
Implements the exact requested table structure with high-contrast text and interactive selection feedback:
1. **Asset**: Logo, Coin Symbol (`coin`), and Token Name (`coinName`).
2. **Holdings / Avg Buy Price**: Portfolio holdings volume and purchase cost basis.
3. **Current Price**: Live token value.
4. **Short-Term Gain (STCG)**: STCG gains (colored green/red) and balance.
5. **Long-Term Gain (LTCG)**: LTCG gains (colored green/red) and balance.
6. **Amount to Sell**: Populates with the total asset quantity when checked, else shows `—`.

### 3. Interactive Column Sorting
* Click **any** column header (`Asset`, `Holdings / Avg Buy Price`, `Current Price`, `Short-Term Gain`, `Long-Term Gain`, `Amount to Sell`) to sort.
* Alternates between ascending (`▲`) and descending (`▼`) sorting order on successive clicks with active highlights.
* **Selection State Stability**: Uses a stable index mapper internally so that changing table sort orders *never* shifts checkbox selection indices or breaks math logic.

### 4. Advanced Hover Explainers & Exact Value Tooltips
* **"How it works?" Explainer Card**: Hovering over the header action button reveals an animated explain card explaining the math and rules of Tax Loss Harvesting.
* **Raw Decimals Tooltips**: Hovering over any formatted number (Holdings, STCG/LTCG gains, balances) reveals the **exact unformatted raw decimal amount** from the database (e.g. `3.469446951953614e-17` for Solana).

### 5. Collapsible Holdings View ("Show More")
* **Portfolios Cleanup**: Limits the visible list to the **top 4 assets** on load, placing your largest loss-harvesting opportunities first.
* **Expand Action Toggle**: An interactive button at the bottom (`Show More (21 more)`) expands the entire list with a rotating dropdown indicator arrow.

### 6. Integrated Light & Dark Theme Toggle
* **Theme Switcher**: An interactive switch in the header (☀️ / 🌙) toggles the `dark` class on the page root.
* **Responsive Styling**: Supports a clean modern light layout (`bg-slate-50 text-slate-800`) and a dark neon KoinX theme (`bg-[#080d1a] text-slate-100`) seamlessly.

---

## 🛠️ Tech Stack & Architecture

* **Core**: React 18 (Vite Bundler)
* **Styling**: Tailwind CSS v3 & Vanilla CSS
* **Mock APIs**: Integrated Promise chains simulating backend load delays (using `setTimeout`).
* **Design Philosophy**: Extremely clean modular folders, functional ES6 arrow variables, single-responsibility components, and reusable layout classes.

---

## 📂 Project Structure

```bash
├── src
│   ├── api
│   │   └── mockApi.js          # API mocks returning promise delays
│   ├── components
│   │   ├── DisclaimerAccordion.jsx  # Notes & warnings panel
│   │   ├── Header.jsx               # Header, theme switcher, and explainer tooltip
│   │   ├── HoldingRow.jsx           # Individual token row with exact hover values
│   │   ├── HoldingsTable.jsx        # Table headers, checkboxes, column sorters
│   │   ├── LoaderSkeleton.jsx       # Pulse loader skeletons
│   │   └── SummaryCard.jsx          # Pre/Post capital gain cards
│   ├── mocks
│   │   ├── capitalGains.json   # Capital Gains API mock data
│   │   └── holdings.json       # Holdings API mock data
│   ├── utils
│   │   └── format.js           # Currency and number formatting arrows
│   ├── App.jsx                 # Global state, dynamic sort lookups, and layout
│   ├── index.css               # Scrollbars, fonts, and base Tailwind overlays
│   └── main.jsx                # App initialization
├── index.html                  # Root template & Google Fonts preconnect
├── tailwind.config.cjs         # Color definitions & Dark Mode trigger
└── vite.config.js              # React plugin config
```

---

## 🚀 Setup Instructions

### 1. Install Dependencies
Open your terminal in the project directory and run:
```bash
npm install
```

### 2. Launch the Local Dev Server
```bash
npm run dev
```
Open **`http://localhost:5173`** in your browser.

### 3. Build for Production
To build and check static previews:
```bash
npm run build
npm run preview
```

---

## 📖 Key Assumptions & Implementation Details

1. **Currency**: All figures are displayed in United States Dollars (`$`) using US formatting standards (`en-US`) as requested, ensuring global portfolio readability.
2. **Wash-Sale Rules**: Explainer cards state that buybacks are subject to local wash-sale guidelines (illustrations are for simulation).
3. **Index Stability**: We mapped each sorted asset to its original database index to ensure React keys and checkboxes remain perfectly linked when sorting.
4. **Calculations**: Profit and Loss updates use direct additions based on positive/negative signs of gains as outlined in KoinX guidelines.
