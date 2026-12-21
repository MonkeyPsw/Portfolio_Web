import { useLayoutEffect, type RefObject, type KeyboardEvent } from 'react';

export function useScreenFocus<T extends HTMLElement>(ref: RefObject<T | null>) {
  useLayoutEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, [ref]);
}
export function isNavigationKey(event: KeyboardEvent) {
  return !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.defaultPrevented
    && !document.querySelector('dialog[open]')
    && !(event.target instanceof HTMLElement && event.target.closest('input, select, textarea, [contenteditable="true"]'));
}
