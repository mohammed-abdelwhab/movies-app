import { useRef } from "react";
import { useKeyboard } from "../Hooks/useKeyboard";

export function InputSearch({ query, setQuery }) {
  /**
    New: using useRef to get dom element and make the cursor focus on the search input
    when the app mount && when i click Enter key also the cursor focus on the input search
   *
   *  */
  //**NEW: Implementing the keypress using a custom hook */
  const inputElement = useRef(null);
  useKeyboard("enter", () => {
    if (document.activeElement === inputElement.current) return;

    inputElement.current.focus();
    setQuery("");
  });

  return (
    <input
      className="search"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      ref={inputElement}
    />
  );
}
