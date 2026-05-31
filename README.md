# useMovies 🍿

A React application that allows users to search for movies, view detailed information, and manage a persistent watched list with custom ratings.

## Functionality

- **Live Search:** Queries the OMDB API to fetch movie results based on user input.
- **Detailed View:** Displays comprehensive movie data, including cast, director, plot, runtime, and IMDb rating.
- **Custom Rating System:** Users can rate movies on a 1-10 star scale before adding them to their watched list.
- **Persistent Storage:** The watched list is automatically saved to the browser's `localStorage`, ensuring data persists across page reloads.
- **Keyboard Accessibility:** Supports global event listeners (`Enter` to focus the search bar, `Escape` to close the selected movie view).

## Technical Architecture

This project was built to implement and solidify core React patterns:

- **Component Composition:** Eliminates prop drilling by utilizing the `children` prop for layout wrappers (`<Navbar>`, `<Main>`, `<Box>`).
- **Custom Hooks:** Abstracts side effects and state logic into reusable, modular hooks (`useLocalStorageState`, `useKeyboard`).
- **Side-Effect Management:** Handles API race conditions using browser native APIs (`AbortController`) and proper cleanup functions within `useEffect` to prevent memory leaks.
- **State Colocation:** Manages localized state strictly where it is needed to avoid unnecessary tree-wide re-renders.

## Local Setup

1. Clone the repository.
2. Install dependencies using your preferred package manager (e.g., `npm install`).
3. Create a `.env` file in the root directory and add your OMDB API key. _(Note: Adjust the prefix based on your build tool, such as `VITE_OMDB_KEY` or `REACT_APP_OMDB_KEY`)_.
4. Start the development server.
