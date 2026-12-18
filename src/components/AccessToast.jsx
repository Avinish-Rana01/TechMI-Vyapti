import { AlertCircle } from 'lucide-react';

import './AccessControl.css';

export function AccessToast({ message }) {
  if (!message) return null;
  return (
    <div className="access-toast" role="alert">
      <AlertCircle size={16} />
      <span>{message}</span>
    </div>
  );
}
