# Sales Order & Line-Item Analytics (SAP CAP + Fiori Elements)

A full-stack **SAP Cloud Application Programming Model (CAP)** and **SAP Fiori Elements** application for managing Sales Orders, inspecting line-item compositions, and executing order-level business actions. Built to run 100% locally using Node.js and SQLite with zero cloud dependencies.

---

## Key Features

* **Relational CDS Data Model:** Header-to-item composition (`SalesOrders` → `SalesOrderItems`) with automatic audit fields (`managed`) and currency associations.
* **OData V4 Service & Draft Handling:** Full draft-enabled CRUD (`@odata.draft.enabled`) exposed at `/odata/v4/analytics`.
* **Custom Node.js Business Logic (`srv/analytics-service.js`):**
  * **Virtual KPI Calculation:** Dynamically computes `totalAmount` from child line items on every `READ` request.
  * **Status Criticality:** Maps order statuses (`Open`, `Approved`) to SAP Fiori semantic traffic-light indicators.
  * **Bound OData Actions:**
    * `approveOrder()`: Transitions an order's status to `Approved`.
    * `applyDiscount(percentage)`: Validates input (1–50%) and recalculates net prices across all associated line items.
* **Standalone Fiori Elements UI (`app/sales-orders-ui`):** List Report and Object Page featuring filter bars, search, semantic status badges, and an embedded line-items table.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Backend Framework** | SAP CAP (`@sap/cds` v10), Node.js, Express |
| **API Protocol** | OData V4 |
| **Database** | SQLite (`@cap-js/sqlite`) with CSV auto-seeding |
| **Frontend** | SAP Fiori Elements (SAPUI5), `@sap/ux-ui5-tooling` |

---

## Screenshots

### List Report — Sales Orders Overview
![List Report](docs/List%20Report.png)

### Object Page — Line Items & Custom Actions
![Object Page](docs/Object%20Page.png)

---

## Project Structure

```text
sales-order-analytics/
├── app/
│   └── sales-orders-ui/          # Standalone SAP Fiori Elements UI module
├── db/
│   ├── data/                     # CSV seed files for SQLite
│   │   ├── sap.sd.analytics-SalesOrders.csv
│   │   └── sap.sd.analytics-SalesOrderItems.csv
│   └── schema.cds                # CDS domain model (Header & Item entities)
├── srv/
│   ├── analytics-service.cds     # OData V4 service & Fiori UI annotations
│   └── analytics-service.js      # Custom Node.js handlers & bound actions
├── docs/                         # UI screenshots for documentation
└── package.json
