import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ToastState {
  message: string;
  visible: boolean;
  type: 'success' | 'error';
}

interface AppContextType {
  showToast: (message: string, type?: 'success' | 'error') => void;
  toast: ToastState;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toast, setToast] = useState<ToastState>({ message: '', visible: false, type: 'success' });

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, visible: true, type });
    setTimeout(() => setToast(prev => ({ ...prev, visible: false })), 3000);
  };

  return (
    <AppContext.Provider value={{ showToast, toast }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
