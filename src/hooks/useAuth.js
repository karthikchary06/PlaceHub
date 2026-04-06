import { useSelector } from 'react-redux';
export function useAuth() {
  const { user, token, isAuthenticated } = useSelector(s => s.auth);

  const hasValidSession = Boolean(user && token && isAuthenticated);

  return { user, token, isAuthenticated: hasValidSession };
}
