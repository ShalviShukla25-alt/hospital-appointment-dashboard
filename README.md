# Hospital Appointment Dashboard

Interactive hospital appointment dashboard made with semantic HTML, CSS Grid/Flexbox and Vanilla JavaScript. No JavaScript libraries or frameworks are used.

## Features
- Real-time search by patient, doctor, department or appointment ID.
- Live department, status and date filters.
- Dynamic totals for total, confirmed, pending and completed appointments.
- Update appointment status directly in the table.
- Add appointment modal with required-field and past-date checks.
- Department snapshot bars update from the appointment data.
- Empty state and clear-filters action.
- Responsive desktop, tablet and mobile layout.

## Run
Open `index.html` in a browser. Alternatively run `python -m http.server 5500` in this folder and visit `http://localhost:5500`. No package installation or build step is needed.

## Test checklist
- [ ] Search using patient, doctor, department and appointment ID.
- [ ] Test each department and status filter.
- [ ] Test Today and Upcoming date filters.
- [ ] Change an appointment status and verify the counts and bars update.
- [ ] Add a valid appointment and check it appears.
- [ ] Try missing fields and a past date in the add form.
- [ ] Search for a non-existing patient and use Clear filters.
- [ ] Test narrow mobile and desktop widths.

## Design notes
Deep navy and teal healthcare palette. CSS Grid is used for the stat cards and lower panels; Flexbox is used for the header and filter bar. Rendering and filtering use plain JavaScript array methods and DOM events.

## Time tracking
Fill in your actual measured time before submission.

| Activity | Actual time |
|---|---:|
| HTML structure and sample data | ___ minutes |
| CSS and responsive styling | ___ minutes |
| Search, filters and statistics | ___ minutes |
| Add form and status updates | ___ minutes |
| Testing and README | ___ minutes |
| **Total** | **___ minutes** |

## Scope
This is a front-end demo. Sample data exists only in browser memory and resets on reload. It does not store real patient information or connect to a hospital system. A production system needs secure authentication, a backend, server-side validation, privacy safeguards and audit logging.
