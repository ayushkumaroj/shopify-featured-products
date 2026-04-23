/**
 * App — Root component
 * Wraps everything in ProductProvider
 * Manages global toast notifications
 */

import React from 'react';
import { ProductProvider } from './context/ProductContext';
import Dashboard from './pages/Dashboard';
import { ToastContainer } from './components/Toast';
import { useToast } from './hooks/useToast';

function AppContent() {
  const { toasts, addToast, removeToast } = useToast();

  return (
    <>
      <Dashboard addToast={addToast} />
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </>
  );
}

export default function App() {
  return (
    <ProductProvider>
      <AppContent />
    </ProductProvider>
  );
}
