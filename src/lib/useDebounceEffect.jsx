import { useEffect } from 'react';

/**
 * A custom React hook that delays running a function until after a wait time
 * has passed since the last time the dependencies changed.
 * 
 * @param {Function} fn - The function to debounce.
 * @param {number} waitTime - Delay in milliseconds.
 * @param {Array} deps - Dependency array for useEffect.
 */
export function useDebounceEffect(fn, waitTime, deps = []) {
  useEffect(() => {
    const t = setTimeout(() => {
      fn();
    }, waitTime);

    return () => {
      clearTimeout(t);
    };
  }, deps);
}
