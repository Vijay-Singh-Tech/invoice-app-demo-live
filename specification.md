# Specification — Invoice Creation App

## Tech Stack
- **Frontend:** React (with Vite) + JavaScript/TypeScript
- **Styling:** Plain CSS or a lightweight utility framework (e.g., Tailwind CSS)
- **State Management:** Local component state (useState) — no external state library needed given app size
- **Backend/Persistence:** None for the demo; data held in-memory in the browser session
- **Send Invoice Action:** Stubbed (e.g., console log / confirmation UI) — no real email/delivery integration in this phase

## Data Model

### Invoice
| Field | Type | Notes |
|---|---|---|
| companyName | string | Static or configurable header text |
| companyAddress | string | Static or configurable header text |
| invoiceNumber | string | User-entered, required |
| clientName | string | User-entered, required |
| lineItems | LineItem[] | Array of line item objects, see below |
| total | number | Derived — sum of all lineItems.amount, not user-editable |

### LineItem
| Field | Type | Notes |
|---|---|---|
| id | string / number | Unique key for React list rendering |
| sNo | number | Auto-incremented row position (1, 2, 3...) |
| description | string | The "Line Item" text |
| amount | number | Numeric, defaults to 0 |

## Key UI Components (mapped to sketch)

| Component | Sketch Element | Description |
|---|---|---|
| `InvoiceHeader` | "Company Name" / "Address" | Static text block at top |
| `InvoiceMeta` | "New Invoice #" input, "Client Name" input | Form fields for invoice number and client |
| `LineItemsTable` | S.No / Line Item / Amount table | Renders header row + one row per line item |
| `LineItemRow` | Individual table row | Editable description + amount fields, auto S.No |
| `AddLineItemButton` | "+ Add Line Item" | Appends a new blank LineItem to state |
| `TotalDisplay` | "Total: $0.00" | Read-only, computed from lineItems |
| `SendInvoiceButton` | "Send Invoice" button | Triggers send action (stubbed) |

## Validation Rules
- **invoiceNumber**: required, non-empty
- **clientName**: required, non-empty
- **LineItem.description**: required if a row exists (empty rows should not count toward total)
- **LineItem.amount**: must be a valid non-negative number; defaults to 0 if blank
- **total**: always auto-calculated as the sum of all `lineItems[].amount`; never directly editable by the user
- **Send Invoice**: disabled (or shows validation errors) if invoiceNumber, clientName, or all line items are missing/empty
