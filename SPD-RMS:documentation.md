Sinta PD RMS: UI Build & Prototype Task Plan

**Project:** Sinta Police Department Records & Operations Management System (RMS)
**Team:** MLN&BM Systems Inc. (Trinidad Group), SIA1, BSIT 3-1
**Visual reference:** `SRMS_Dashboard_Mockup.png`

> **Fictional demo data notice.** All names, badge numbers, record IDs, coordinates and audit entries in this repository are fictional and exists for academic demonstration only. The single exception is the SRS sample coordinate pair `14.5995, 120.9842`.

1. Repository Layout

/ui
  rms.css = shared design tokens and components  
  rms.js = shared shell: sidebar, top bar, icons
  login.html = Front-End Branch
  dashboard.html = Back-End Branch
  incidents.html = Front-End Branch
  cases.html = Back-End Branch
  warrants_permits.html = main commit
  equipment.html = Front-End Branch
  officers.html = Front-End Branch
  users_audit.html = main commit
  /mockups = rendered PNGs (SRMS_*_Mockup.png)
  render.py = Playwright renderer (1600 px wide, 2x scale)

Pages use the shell contract `window.PAGE = { key, title, sub, user }` and the placeholders `<aside class="side"></aside>` and `<header class="top"></header>`.

2. Role Model for Navigation

The SRS defines six roles. The prototype demonstrates them through three user-facing views, as follows.

| Prototype view | SRS role(s) | Visible modules |
|---|---|---|
| `CHIEF / SUPERVISOR` | Chief / Supervisor | Dashboard, Officers, Incidents, Cases, Warrants & Permits, Equipment |
| `ADMIN` | Administrator | All of the above plus Users & Audit Log |
| `OFFICER` | Patrol Officer, Investigator, Records Clerk, Equipment Custodian | Modules cleared for that role only (e.g. Equipment Custodian sees Dashboard, Officers, Equipment) |

Role gating in the prototype is presentational only. Real RBAC is enforced by the backend per the SRS.

3. Modules

Feature 1: Authentication, Navigation Shell & Dashboard

- Login view: username/badge and password fields, sign-in action, lockout notice (5 failed attempts, 15-minute lock), session notice (60-minute token, 15-minute inactivity sign-out), prototype-only demo role selector.
- Persistent left sidebar and top bar rendered from `rms.js`, including nav badges (Incidents 24, Cases 11, Warrants & Permits 6).
- Role-scoped navigation for the three views in Section 3.
- Quick-search bar, notification indicator and signed-in user/role badge.
- Operations Overview Dashboard: pending-geocode banner, five summary cards, Recent Incident Reports, Expiry Watch, Case Snapshot, Equipment Status.

**Deliverables**
- `login.html`, `dashboard.html`, `rms.js`
- `SRMS_Login_Mockup.png`, `SRMS_Dashboard_Mockup.png`

Feature 2: Incident Reporting & Geocode/Map View

- Incident list: `INC-2026-xxxxx` rows with type, location, coordinates/geocode, status, reporter, occurrence time and actions.
- Status filters (All, Submitted, Under review, Approved, Rejected) and a "Location pending" filter.
- Incident detail panel: progress stepper, map placeholder, geocode status block, review actions.
- New Incident Report form with inline validation (narrative minimum 20 characters).
- Geocode states: `Geocoded` (including sample coordinates `14.5995, 120.9842`), `Pending · not yet mapped` with retry indicator (1 of 3, 10 minutes apart), `Manual entry`.

**Deliverables**
- `incidents.html`, `SRMS_Incidents_Mockup.png`

Feature 3: Case Management & Investigation Workflow

- Case list: `CASE-2026-xxxxx` rows with title, lead investigator, priority (`High`, `Medium`, `Low`), status (`Open`, `Under investigation`, `Pending prosecution`), linked incident count, opened date.
- Status chips with counts, priority and investigator filters.
- Case detail: lifecycle stepper (Open → Under investigation → Pending prosecution → Closed), closing-rule notice (Chief only, with remark, not while a linked warrant is Active), reassign action.
- Linked Incidents (Approved only) and Linked Warrants tables.
- Case Notes & Updates: append-only timeline and add-note composer (1–2,000 characters).

**Deliverables**
- `cases.html`, `SRMS_Cases_Mockup.png`

Feature 4: Warrants, Permits & Equipment Inventory

- Warrants & Permits: summary cards (Expired, Expiring in 7 Days, Pending Approval, Active Warrants), All / Warrants / Permits segmented control, `WRT-2026-xxxxx` and `PRM-2026-xxxxx` tables, Approve / Revoke / Execute / Update actions.
- Badges: `Expired` (red), `Expiring` (amber), `Pending approval` (blue), plus `Active`, `Executed`, `Revoked`.
- Equipment: summary cards, category chips (Firearm, Radio, Vehicle, Body Cam, Other), inventory table (`FA-`, `RD-`, `BC-`, `VH-`), Assign Equipment form, Assignment History timeline.
- States: `Assigned`, `Available`, `Under maintenance`.

**Deliverables**
- `warrants_permits.html`, `equipment.html`
- `SRMS_Warrants_Permits_Mockup.png`, `SRMS_Equipment_Mockup.png`

Feature 5: Officers, Administration/Audit Log & Prototype Integration

- Officers directory: summary cards, filters, 10-row directory, officer profile panel (assigned equipment, linked incidents, deactivation-blocked notice when equipment is unreturned).
- Users & Audit Log: user accounts table, Create User form (no self-registration, temporary password policy), append-only audit log with filters and result states (`Success`, `Denied · 403`, `Locked · 423`, `Pending · retry`).
- Shared tokens and components in `rms.css`: colors, spacing, cards, tables, badges, role badges, buttons, forms, pager, timeline.
- Cross-page navigation wiring and the final QA pass over all eight screens.

**Deliverables**
- `officers.html`, `users_audit.html`, `rms.css`
- `SRMS_Officers_Mockup.png`, `SRMS_Users_Audit_Mockup.png`
- QA report in the final integration PR description
