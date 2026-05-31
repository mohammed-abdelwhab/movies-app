/**
 * @project useMovies - Architecture, Challenges, and Implementation Notes
 *
 * [ARCHITECTURE & COMPOSITION]
 * - Component Composition: Utilized the `children` prop for layout components (<Navbar>, <Main>, <Box>) to mitigate prop drilling.
 * - State Extraction: Designed `<StarRating>` as a highly reusable component that tracks internal hover/click states (`tempRate`, `rate`) while lifting state via an `onSetRating` prop.
 * - Data Flow: Segregated fetching into two passes—a lightweight array fetch for search results, followed by an ID-based fetch for complete movie details, preventing unnecessary data loads.
 *
 * [DATA FETCHING & SIDE EFFECTS]
 * - Race Conditions: Addressed overlapping API requests during rapid typing by integrating the native `AbortController` API. The `useEffect` cleanup function actively aborts stale requests.
 * - Error Handling: Implemented explicit `try/catch` blocks that throw custom errors when the OMDB API returns a "False" response object, seamlessly triggering the `<ErrorMessage>` UI.
 * - Closures & Cleanup: Manipulated `document.title` on mount and leveraged closures in the cleanup function to revert to the original title upon component unmount.
 *
 * [CUSTOM HOOKS & DOM MANAGEMENT]
 * - Local Storage: Extracted `localStorage` synchronization into `useLocalStorageState`. Resolved the "undefined map" crash on first load by utilizing a lazy initializer callback inside `useState`.
 * - Event Listeners: Abstracted DOM event listeners into `useKeyboard` to handle global "Escape" (close movie) and "Enter" (focus search) events.
 * - Memory Management: Noted that failing to clean up DOM event listeners, or failing to memoize functions passed to custom hook dependency arrays, creates severe listener duplication leaks.
 * - Refs for Focus: Leveraged `useRef` to programmatically focus the search input `<input>` on mount and keypress without triggering React component re-renders.
 *
 * [EDGE CASES & UX LOGIC]
 * - Guard Clauses: Halted execution and reset UI state if the search query is less than 3 characters, preventing wasted API calls.
 * - Toggle State: Added UX logic to close the active movie detail view if the user clicks the currently selected movie's ID a second time.
 * - Guarding UI Rendering: Added early returns (e.g., `if (!Title) return;`) to prevent rendering undefined variables while waiting for network responses.
 */
import { useEffect, useState } from "react";
import { useLocalStorageState } from "../Hooks/useLocalStorageHook";
import { Navbar } from "./Navbar";
import { Logo } from "./Logo";
import { InputSearch } from "./InputSearch";
import { Results } from "./Results";
import { Main, Box } from "./Main";
import { Welcome, Loader, ErrorMessage } from "./Welcome";
import { SearchedList } from "./SearchedList";
import { Summary } from "./Summary";
import { WatchedList } from "./WatchedList";
import { SelectedMovieDetails } from "./SelectedMovieDetails";

export const Key = "32a03bae";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [welcomeMessage, setWelcomeMessage] = useState(true);
  const [watched, setWatched] = useLocalStorageState([], "watchedMovies");
  const [selectedID, setSelectedId] = useState(null);

  function handleSelection(id) {
    setSelectedId((curr) => (curr === id ? null : id));
    // "if i select the movie twice-> reset it back again(close the movie) without click the back button"
  }
  function handleCloseMovie() {
    setSelectedId(null);
  }

  function handleRemoveMovie(id) {
    setWatched((movies) => movies.filter((movie) => movie.imdbID !== id));
  }

  useEffect(() => {
    setErrorMessage("");
    setIsLoading(true);
    setWelcomeMessage(false);
    const controller = new AbortController();

    async function loadMovies() {
      try {
        const response = await fetch(
          `http://www.omdbapi.com/?apikey=${Key}&s=${query}`,
          { signal: controller.signal },
        );
        if (!response.ok) {
          throw new Error("Error");
        }

        const data = await response.json();
        if (data.Response === "False") {
          throw new Error("Movie not found");
        }
        setWelcomeMessage(false);
        setMovies(data.Search);
      } catch (error) {
        if (error.name !== "AbortError") {
          setErrorMessage(error.message);
        }
      } finally {
        setIsLoading(false);
      }
    }
    if (query.length < 3) {
      setMovies([]);
      setErrorMessage("");
      setIsLoading(false);
      setWelcomeMessage(true);
      return;
    }
    handleCloseMovie();
    loadMovies();

    //* cleanup: if the component unmounts or re-render while a request is still in progress, we don't need another request
    //* also while fetching data, we do tooo many requests at the same time --> we need to clean this up
    // من الاخر انا عايز اللي جاي يوقف اللي بيحصل
    //? It's a famous problem called : race condition --> we'll need abort controller browser native api
    //? the steps are systematic and you can serach for it
    return function () {
      controller.abort();
    };
  }, [query]);

  return (
    <>
      <Navbar>
        <Logo />
        <InputSearch query={query} setQuery={setQuery} />
        <Results movies={movies} />
      </Navbar>
      <Main>
        <Box>
          {/**Here we have 4 probabilities based on 4 states and only one of them will occur at a time */}
          {welcomeMessage && <Welcome />}
          {isLoading && <Loader />}
          {errorMessage && <ErrorMessage message={errorMessage} />}
          {!errorMessage && !isLoading && !welcomeMessage && (
            <SearchedList moviesArr={movies} onSelect={handleSelection} />
          )}
        </Box>
        <Box>
          {selectedID ? (
            <SelectedMovieDetails
              selectedID={selectedID}
              closeMovie={handleCloseMovie}
              setWatched={setWatched}
              watched={watched}
              key={selectedID}
            />
          ) : (
            <>
              <Summary watched={watched} />
              <WatchedList watched={watched} removeMovie={handleRemoveMovie} />
            </>
          )}
        </Box>
      </Main>
    </>
  );
}
