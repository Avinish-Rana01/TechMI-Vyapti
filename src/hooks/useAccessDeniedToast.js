import { useCallback, useEffect, useRef, useState } from 'react';

export const ACCESS_DENIED_MESSAGE = "You don't have access to the component";

/** Shows a transient "no access" message. Returns [message, showToast]. */
export function useAccessDeniedToast(duration = 3000) {
  const [message, setMessage] = useState('');
  const timerRef = useRef(null);

  const showToast = useCallback(
    (text = ACCESS_DENIED_MESSAGE) => {
      setMessage(text);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setMessage(''), duration);
    },
    [duration]
  );

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  return [message, showToast];
}
