// src/hooks/useLocalStorage.js
import { useEffect, useState } from "react";

// Custom Hook: useLocalStorage
// Purpose: lets us save form input data to the user's localStorage
// so it sticks around even after a page refresh.
// This hook basically works like useState, but it also syncs that value to localStorage.
export function useLocalStorage(key, initialValue = null) {
  // Initialize state — either from localStorage (if data already exists)
  // or fall back to the provided initialValue (defaulting to null for tests).
  const [state, setState] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored !== null ? stored : initialValue ?? null;
    } catch {
      // In case localStorage isn’t available (like during testing)
      // we just return the initialValue to prevent crashes.
      return initialValue ?? null;
    }
  });

  // useEffect keeps localStorage in sync every time our key or state changes.
  useEffect(() => {
    try {
      if (state === null) {
        // If state is null, clear it out of localStorage.
        localStorage.removeItem(key);
      } else {
        // Otherwise, store it as a string in localStorage.
        localStorage.setItem(key, String(state));
      }
    } catch {
      // Ignore localStorage errors (mainly for test environment safety).
    }
  }, [key, state]);

  // Return the same kind of pair useState does:
  // [currentValue, setValueFunction]
  return [state, setState];
}
