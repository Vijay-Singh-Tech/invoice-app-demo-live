# Requirements — Invoice Creation App

## Purpose
Provide a simple, fast way for a small business owner to create a new invoice, add line items, see the total calculate automatically, and send the invoice to a client — without the overhead of a full accounting system.

## Target User
A small business owner or freelancer who needs to generate ad-hoc invoices for clients. Not an accountant; expects a lightweight, no-frills tool.

## Core Features
Derived directly from the sketch:

1. **Company Info Header** — Display company name and address at the top of the invoice.
2. **Invoice Numbering** — A "New Invoice #" field to identify the invoice.
3. **Client Info** — A "Client Name" field to identify who the invoice is for.
4. **Dynamic Line Items** — A table (S.No / Line Item / Amount) that starts empty and lets the user add new rows via "+ Add Line Item".
5. **Auto-Calculated Total** — The "Total" field updates automatically as line items are added, edited, or removed — no manual entry.
6. **Send Action** — A "Send Invoice" button to submit/send the completed invoice.

## Out of Scope
- Payment processing or collecting payments
- Multi-currency support (single default currency only)
- User authentication / login / accounts for this demo
- Invoice editing/history after sending
- PDF export or printing (unless added later)
- Tax calculation, discounts, or multi-client management

## Assumptions
- This is a demo/prototype, not a production billing system.
- Single currency, single company profile (no multi-tenant support).
- "Send Invoice" can be a stubbed action (e.g., logs or shows confirmation) rather than actual email delivery, unless specified otherwise later.
- Invoice number is manually entered by the user (not auto-generated) based on the sketch's blank field.
- No backend/database persistence is assumed unless specified in a later step — data may live in-memory for the demo.
