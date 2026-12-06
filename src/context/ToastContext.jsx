import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState({ message: '', visible: false });
  const timerRef = useRef(0);

  const showToast = useCallback((message) => {
    if (!message) return;
    window.clearTimeout(timerRef.current);
    setToast({ message, visible: true });
    timerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2800);
  }, []);

  const copyToClipboard = useCallback(
    async (text, feedbackMessage) => {
      let copied = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          copied = true;
        }
      } catch {
        copied = false;
      }

      if (!copied) {
        try {
          const area = document.createElement('textarea');
          area.value = text;
          area.setAttribute('readonly', '');
          area.style.position = 'fixed';
          area.style.opacity = '0';
          area.style.pointerEvents = 'none';
          document.body.appendChild(area);
          area.select();
          copied = document.execCommand('copy');
          document.body.removeChild(area);
        } catch {
          copied = false;
        }
      }

      showToast(copied ? feedbackMessage : text);
      return copied;
    },
    [showToast],
  );

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, copyToClipboard }}>
      {children}
      <div
        className={`globalToast ${toast.visible ? 'isVisible' : ''}`}
        role="status"
        aria-live="polite"
      >
        <span className="toastDot" aria-hidden="true" />
        <span>{toast.message}</span>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}
