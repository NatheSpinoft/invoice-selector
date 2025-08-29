# Invoice App Development Workflow & Analysis

## Project Structure

**Frontend (React)**

frontend/
├─ public/
│ └─ index.html # React entry point
├─ src/
│ ├─ App.jsx
│ ├─ index.js
│ └─ components/
│ ├─ CompanyHeader.jsx
│ ├─ PartyBlocks.jsx
│ ├─ InvoiceTable.jsx
│ └─ Totals.jsx
└─ package.json


**Backend (Flask)**

backend/
├─ app.py # Main Flask API
└─ invoice.db # SQLite database


> **Tip:** Keep entry points (`index.js`, `index.html`) in correct locations to avoid startup errors.

---

## State Flow

**App.jsx (Central State)**
- `company` → selected company for invoice
- `payable` → recipient information
- `rows` → invoice line items
- `subtotal`, `tax`, `total` → computed totals

**Child Components**
- `CompanyHeader` → fetch/save companies, updates `company`
- `PartyBlocks` → updates `payable`
- `InvoiceTable` → updates `rows`
- `Totals` → displays totals derived from `rows`

> **Tip:** Pass state and handlers from App.jsx; avoid disconnected component states.

---

## Backend API Workflow

**Flask Routes**
- `GET /companies` → list saved companies
- `POST /companies` → save new company
- `POST /invoice` → generate PDF invoice

**Best Practices**
- Avoid duplicate routes (e.g., `get_companies` or `save_company` defined twice)
- Standardize JSON keys between frontend and backend (e.g., `postal_code`)

---

## Step-by-Step Iterative Build

1. **Initialize Project**
   - Create frontend with `create-react-app` or Vite
   - Create Flask backend
   - Ensure SQLite database and tables exist

2. **Build Components**
   - Start with `CompanyHeader` and `PartyBlocks`
   - Verify save/fetch of companies works

3. **Invoice Table**
   - Implement live line totals
   - Ensure totals update as you type

4. **Totals**
   - Compute `subtotal`, `tax`, `total`
   - Pass from App.jsx to Totals component

5. **PDF Generation**
   - Implement `handleGeneratePDF`
   - Test Flask `/invoice` endpoint
   - Verify PDF matches React invoice

6. **Print Functionality**
   - Use `react-to-print`
   - Confirm printed invoice matches rendered version

7. **Styling**
   - Add CSS after functionality is solid

---

## Communication with ChatGPT

- Provide **current snapshots of related files** when requesting adjustments
- Explain **state relationships**:
  - Which component owns which state
  - Which props are being passed
- Make **small incremental requests** for adjustments
- Maintain a **master file history** for reference

---

## Optional Utilities

- Create helper functions for `subtotal`, `tax`, and `total` calculations in `utils.js`
- Keep PDF formatting logic **separate from state logic** for clarity

---

## Outcome

- Reliable React ↔ Flask communication
- Live-updating totals
- Predictable PDF generation
- Minimized duplicate routes, missing files, and forgotten state updates

---