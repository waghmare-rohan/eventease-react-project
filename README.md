# EventEase (React + Bootstrap 5)

## Run
Needs Node.js 18 or later.

    npm install
    npm run dev

Open the address Vite prints (usually http://localhost:5173).

## Folders
- `public/images/`: the nine original images
- `src/data/eventsData.js`: events and workshops
- `src/components/`: one file per section or card
- `src/App.jsx`: shared state
- `src/App.css`: custom styles

## Main components
- `App` holds saved IDs, the form data, the ticket and the open event.
- `Events` → `EventCard`, `Workshops` → `WorkshopCard`: lists built with `.map()`.
- `EventDetailsModal`: details popup; closes with X, Escape or an outside click.
- `EventPassport`: saved events.
- `RegistrationForm` and `DigitalTicket`: swapped with conditional rendering.

## How Event Passport works
Only event IDs are stored, under `eventease_passport_ids`. `useState` loads them once, `useEffect` saves every change, and `.filter()` turns IDs back into events.

## How the form works
Inputs are controlled by React state. `validate()` returns an errors object; the form submits only if it is empty. Choosing an event fills its date; choosing a workshop leaves the date to you.

## How the ticket is made
On submit, `App` copies the form data, adds a random number (`EE-2027-XXXX`) and shows `DigitalTicket`. Nothing is sent anywhere.

## React concepts used
Components, props, `useState`, `useEffect`, `useRef` (scrolling), event handling, conditional rendering, `.map()`, `.filter()`, `.find()`, controlled forms, localStorage.
