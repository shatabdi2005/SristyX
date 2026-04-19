import { useInternetIdentity } from "@caffeineai/core-infrastructure";

export interface UseAuthReturn {
  isLoggedIn: boolean;
  isLoggingIn: boolean;
  isInitializing: boolean;
  identity: ReturnType<typeof useInternetIdentity>["identity"];
  login: () => void;
  logout: () => void;
  principalText: string | null;
}

export function useAuth(): UseAuthReturn {
  const {
    identity,
    login,
    clear,
    isAuthenticated,
    isLoggingIn,
    isInitializing,
  } = useInternetIdentity();

  const principalText =
    identity && !identity.getPrincipal().isAnonymous()
      ? identity.getPrincipal().toText()
      : null;

  return {
    isLoggedIn: isAuthenticated,
    isLoggingIn,
    isInitializing,
    identity,
    login,
    logout: clear,
    principalText,
  };
}
