# Workshop Guide: Atelier 2 Partie 1 - Composants Fonctionnels

This guide explains how the workshop was implemented and how to test it.

## 1. Setup & Installation

I have already set up the project structure for you. To define the dependencies:

```bash
npm install
```

This installs `react`, `react-dom`, `vite`, `bootstrap`, and `react-bootstrap`.

## 2. Project Structure

The project has been organized as follows:

- **`src/components/Event.jsx`**: The component handling the display and state of a single event. It uses `useState` to manage likes and bookings.
- **`src/components/Events.jsx`**: A container component that imports the event data and renders a grid of `Event` components.
- **`src/data/events.json`**: The dataset containing event details.
- **`public/images/`**: Contains the event images, `placeholder.jpg`, and `sold_out.png`.
- **`src/main.jsx`**: Imports the Bootstrap CSS.
- **`src/App.jsx`**: The main application entry point rendering the `Events` list.

## 3. Implementation Details

### Step 1: Bootstrap Integration

- Installed `react-bootstrap` and `bootstrap`.
- Added `import 'bootstrap/dist/css/bootstrap.min.css';` to `src/main.jsx`.

### Step 2: Component Design

- **Event Component**:
  - Receives `event` data via `props`.
  - Uses `useState` to create a local state from props, enabling interactivity (Like, Book).
  - Displays image (with fallback to placeholder), title, description, price, and stats.
  - **Booking Logic**: Clicking "Book" decreases tickets and increases participants. If tickets reach 0, the button updates to "Sold Out" and the image changes to `sold_out.png`.
  - **Like Logic**: Toggles the "Like" button state.

### Step 3: Data Handling

- Moved `events.json` to `src/data/`.
- Moved images to `public/images/` to be easily accessible via URL paths (e.g., `/images/event1.jpg`).

## 4. How to Test

1.  **Start the development server**:
    ```bash
    npm run dev
    ```
2.  **Open your browser** to the Local URL provided (usually `http://localhost:5173`).
3.  **Verify the following**:
    - **Welcome Message**: You should see "Hey welcome to Esprit Events" at the top for 3 seconds.
    - **Like Button**: Click "Like" on an event. The button should turn red and say "Dislike". Click again to revert.
    - **Book Button**: Click "Book".
      - An alert "You have booked an event" should appear.
      - "Number of tickets" should decrease.
      - "Number of participants" should increase.
    - **Sold Out**: Continue clicking "Book" on an event until tickets reach 0.
      - The button should become disabled and say "Sold Out".
      - The main image of the card should change to the "Sold Out" image.

## 5. Cleaning Up (Optional)

I have replaced the content of `App.jsx` to focus solely on this workshop. The previous demos (Lifecycle, Counter, etc.) are still in the file system but not rendered.
