import { Link } from 'react-router-dom';
import { ArrowLeft, Construction } from 'lucide-react';

import { getModule } from '../utils/accessRegistry';
import '../components/AccessControl.css';

/** Shown for permitted modules that are not built yet. */
export default function ModulePlaceholderPage({ moduleId }) {
  const module = getModule(moduleId);

  return (
    <div className="access-page">
      <div className="access-page__card">
        <div className="access-page__icon access-page__icon--info">
          <Construction size={28} />
        </div>
        <h1 className="access-page__title">{module?.name || 'Module'}</h1>
        <p className="access-page__desc">
          You have access to this module. Its screens are under construction and will be available soon.
        </p>
        <div className="access-page__actions">
          <Link to="/" className="access-page__btn">
            <ArrowLeft size={14} />
            <span>Module Console</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
