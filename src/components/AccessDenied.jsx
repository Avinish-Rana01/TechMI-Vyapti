import { Link } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';

import { useAuth } from '../hooks/useAuth';
import { getModule, getModuleEntryPath, getSection } from '../utils/accessRegistry';
import './AccessControl.css';

/** Full-page barrier rendered when a user opens a section URL they are not permitted to use. */
export function AccessDenied({ moduleId, sectionId }) {
  const { hasSectionAccess } = useAuth();
  const module = getModule(moduleId);
  const section = getSection(moduleId, sectionId);
  const moduleEntry = getModuleEntryPath(moduleId, hasSectionAccess);

  return (
    <div className="access-page">
      <div className="access-page__card">
        <div className="access-page__icon">
          <Lock size={28} />
        </div>
        <h1 className="access-page__title">You don&apos;t have access</h1>
        <p className="access-page__desc">
          Your account is not permitted to open
          <strong> {section?.label || 'this section'}</strong>
          {module && <> in <strong>{module.name}</strong></>}. Contact your administrator to request access.
        </p>
        <div className="access-page__actions">
          {moduleEntry && (
            <Link to={moduleEntry} className="access-page__btn access-page__btn--primary">
              Back to {module?.name || 'module'}
            </Link>
          )}
          <Link to="/" className="access-page__btn">
            <ArrowLeft size={14} />
            <span>Module Console</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
