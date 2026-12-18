import { Navigate, useLocation } from 'react-router-dom';

import { useAuth } from '../hooks/useAuth';
import { getModuleEntryPath } from '../utils/accessRegistry';
import { AccessDenied } from './AccessDenied';

/** Requires a signed-in user; otherwise sends them to the common sign-in page. */
export function RequireAuth({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return children;
}

/**
 * Requires module access (level 1) and, optionally, section access (level 2).
 * - No module access  -> back to the console with an "access denied" notice.
 * - No section access -> full-page AccessDenied barrier.
 */
export function RequireAccess({ moduleId, sectionId, children }) {
  const { isAuthenticated, hasModuleAccess, hasSectionAccess } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  if (!hasModuleAccess(moduleId)) {
    return <Navigate to="/" replace state={{ accessDenied: true }} />;
  }
  if (sectionId && !hasSectionAccess(moduleId, sectionId)) {
    return <AccessDenied moduleId={moduleId} sectionId={sectionId} />;
  }
  return children;
}

/** Module root URL -> first section the user is allowed to open. */
export function ModuleEntryRedirect({ moduleId }) {
  const { hasSectionAccess } = useAuth();
  const entry = getModuleEntryPath(moduleId, hasSectionAccess);

  return (
    <RequireAccess moduleId={moduleId}>
      {entry ? <Navigate to={entry} replace /> : <AccessDenied moduleId={moduleId} />}
    </RequireAccess>
  );
}
