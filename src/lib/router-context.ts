import { createContext, useContext } from 'react';

export interface RouterContextValue {
  pathname: string;
  navigate: (to: string) => void;
}

export const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  navigate: () => {},
});

export function normalizePathname(raw: string): string {
  const pathOnly = raw.split('#')[0].split('?')[0] || '/';
  if (pathOnly === '/') return '/';
  return pathOnly.replace(/\/+$/, '') || '/';
}

export function useRouter() {
  return useContext(RouterContext);
}
