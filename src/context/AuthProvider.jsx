import { useCallback, useMemo, useState } from 'react';

import { AuthContext } from './AuthContext';
import * as authService from '../services/authService';
import { ALL_SECTIONS } from '../utils/accessRegistry';

const STORAGE_KEY = 'vyapti.session';

function readStoredSession() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredSession);

  const login = useCallback(async (username, password) => {
    const session = await authService.login(username, password);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    setUser(session);
    return session;
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  /** Level 1 — can the user open this module tile? */
  const hasModuleAccess = useCallback(
    (moduleId) => Boolean(user) && (user.isAdmin || user.allowedModules.includes(moduleId)),
    [user]
  );

  /** Level 2 — can the user open this feature inside the module? */
  const hasSectionAccess = useCallback(
    (moduleId, sectionId) => {
      if (!user) return false;
      if (user.isAdmin) return true;
      if (!user.allowedModules.includes(moduleId)) return false;
      const sections = user.allowedSections?.[moduleId] || [];
      return sections.includes(ALL_SECTIONS) || sections.includes(sectionId);
    },
    [user]
  );

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
      hasModuleAccess,
      hasSectionAccess,
    }),
    [user, login, logout, hasModuleAccess, hasSectionAccess]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
