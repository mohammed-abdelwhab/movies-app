import { useState, useEffect } from "react";
export function useLocalStorageState(initialState, storageName) {
  // We need this initial state as in the beginnig if the locsal storage is empty somewhere in the code there is a map method on the array and it's now looping through undefined
  //* New: adding a lazy initial state "using callback func" for the watched movies from local storage

  const [valuesArr, setValues] = useState(function () {
    const storedValue = localStorage.getItem(storageName);
    return storedValue ? JSON.parse(storedValue) : initialState;
  });
  useEffect(
    function () {
      localStorage.setItem(storageName, JSON.stringify(valuesArr));
    },
    [valuesArr, storageName, initialState],
  );

  return [valuesArr, setValues];
}
