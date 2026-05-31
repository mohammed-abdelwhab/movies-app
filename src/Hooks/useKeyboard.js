import { useEffect } from "react";
export function useKeyboard(pressedKey, callbackAction) {
  useEffect(
    function () {
      function handleKeyPress(e) {
        const pressed = e.key.toLowerCase();
        if (pressed === pressedKey.toLowerCase()) {
          callbackAction();
        }
      }
      document.addEventListener("keydown", handleKeyPress);
      // Each time i close a movie, a new event listener is attached to the dom --> we need clean
      return function () {
        document.removeEventListener("keydown", handleKeyPress);
      };
    },
    [pressedKey, callbackAction],
  );
}
