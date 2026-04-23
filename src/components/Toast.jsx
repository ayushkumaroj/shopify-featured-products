/**
 * Toast — Premium notification system
 * Appears on featured toggle with satisfying feedback
 * Auto-dismisses after 2.5 seconds
 */

import React, { useEffect, useState } from 'react';

export function Toast({ message, type = 'success', onDismiss }) {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    // Enter animation
    requestAnimationFrame(() => setVisible(true));

    // Auto dismiss
    const timer = setTimeout(() => {
      setLeaving(true);
      setTimeout(onDismiss, 300);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const configs = {
    success: {
      bg: 'linear-gradient(135deg, #008060, #00a878)',
      icon: '⭐',
      shadow: '0 8px 24px rgba(0,128,96,0.35)',
    },
    remove: {
      bg: 'linear-gradient(135deg, #4b5563, #6b7280)',
      icon: '○',
      shadow: '0 8px 24px rgba(75,85,99,0.25)',
    },
    status: {
      bg: 'linear-gradient(135deg, #1d4ed8, #3b82f6)',
      icon: '✓',
      shadow: '0 8px 24px rgba(29,78,216,0.25)',
    },
  };

  const config = configs[type] || configs.success;

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '12px 16px',
      borderRadius: '12px',
      background: config.bg,
      color: 'white',
      fontSize: '13px',
      fontWeight: '500',
      boxShadow: config.shadow,
      fontFamily: 'var(--font-family)',
      transform: visible && !leaving
        ? 'translateY(0) scale(1)'
        : leaving
          ? 'translateY(8px) scale(0.95)'
          : 'translateY(16px) scale(0.95)',
      opacity: visible && !leaving ? 1 : 0,
      transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
      cursor: 'pointer',
      userSelect: 'none',
      maxWidth: '280px',
      letterSpacing: '0.01em',
    }}
      onClick={() => {
        setLeaving(true);
        setTimeout(onDismiss, 300);
      }}
    >
      <span style={{ fontSize: '16px', flexShrink: 0 }}>{config.icon}</span>
      <span>{message}</span>
      <span style={{
        marginLeft: 'auto',
        opacity: 0.6,
        fontSize: '11px',
        flexShrink: 0,
      }}>✕</span>
    </div>
  );
}

export function ToastContainer({ toasts, onDismiss }) {
  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 'var(--z-toast)',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      pointerEvents: 'none',
    }}>
      {toasts.map(toast => (
        <div key={toast.id} style={{ pointerEvents: 'all' }}>
          <Toast
            message={toast.message}
            type={toast.type}
            onDismiss={() => onDismiss(toast.id)}
          />
        </div>
      ))}
    </div>
  );
}
