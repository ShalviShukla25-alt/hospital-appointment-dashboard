# CarePoint — Hospital Appointment Booking (Day 9 + Day 10 Task 1)

A responsive hospital appointment booking landing page upgraded with asynchronous public API integration. Built using semantic HTML, CSS and Vanilla JavaScript.

## Day 9 features retained
- Responsive hospital landing page and service sections.
- Appointment request form with required-field checks and 10-digit phone validation.
- Prevents selecting a past appointment date.
- Mobile navigation menu.
- Accessible labels, status messages and keyboard focus styles.

## Day 10 Task 1 features added
- Uses `fetch()` and `async/await` to consume the Open-Meteo public API.
- Searches a city through the Open-Meteo geocoding endpoint.
- Displays a five-day weather forecast in responsive cards.
- Shows loading, invalid-city, network/API error and retry states.
- No API key or external JavaScript library is required.

## Project files
- `index.html` — page structure and weather section.
- `styles.css` — responsive styling.
- `script.js` — appointment form, navigation and asynchronous API logic.

## Run locally
Open `index.html` with VS Code Live Server or another local static server. An internet connection is required for the weather API.

## Production deployment
This is a static website and can be deployed to GitHub Pages, Netlify or Vercel. For GitHub Pages, open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.

## API endpoints
- Geocoding: `https://geocoding-api.open-meteo.com/v1/search`
- Forecast: `https://api.open-meteo.com/v1/forecast`
- Provider: Open-Meteo (no API key required for this demo).

## Manual test checklist
- [ ] Open the page and confirm the default Bhadohi forecast loads.
- [ ] Search another city and confirm the forecast cards update.
- [ ] Search a misspelled city and check the error and retry state.
- [ ] Turn off the internet and check the network error message.
- [ ] Submit the appointment form empty and with an invalid phone number.
- [ ] Confirm past appointment dates cannot be selected.
- [ ] Test navigation and layout on mobile and desktop.

## Time tracking
Record your actual measured timings before submission.

| Activity | Actual time |
|---|---:|
| API research and integration | ___ minutes |
| Weather UI and responsive styling | ___ minutes |
| Error handling and testing | ___ minutes |
| Final checks and deployment | ___ minutes |
| **Total** | **___ minutes** |

## Privacy and demo note
The appointment form is a front-end learning demo. It does not send requests to a real hospital or store them in a secure backend. Do not enter real patient or medical information. Weather information is general and is not medical advice.
