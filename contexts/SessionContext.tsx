'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { SessionData } from '@/types';

type SessionContextType = {
  session: Partial<SessionData>;
  updateSession: (data: Partial<SessionData>) => void;
  updateInputs: (inputs: Partial<SessionData['inputs']>) => void;
  clearSession: () => void;
};

const SessionContext = createContext<SessionContextType | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Partial<SessionData>>({});

  const updateSession = useCallback((data: Partial<SessionData>) => {
    setSession(prev => ({ ...prev, ...data }));
  }, []);

  const updateInputs = useCallback((inputs: Partial<SessionData['inputs']>) => {
    setSession(prev => ({
      ...prev,
      inputs: { ...prev.inputs, ...inputs },
    }));
  }, []);

  const clearSession = useCallback(() => {
    setSession({});
  }, []);

  return (
    <SessionContext.Provider value={{ session, updateSession, updateInputs, clearSession }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used within SessionProvider');
  return ctx;
}
