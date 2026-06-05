import Constants from 'expo-constants';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { getAdFreeFromStorage, setAdFreeInStorage } from '../purchases/adFreeStorage';

const isExpoGo = Constants.appOwnership === 'expo';

type AdFreeContextValue = {
  isAdFree: boolean;
  isReady: boolean;
  grantAdFree: () => Promise<void>;
  refreshFromStorage: () => Promise<void>;
};

const AdFreeContext = createContext<AdFreeContextValue | null>(null);

export function AdFreeProvider({ children }: { children: React.ReactNode }) {
  const [isAdFree, setIsAdFree] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const refreshFromStorage = useCallback(async () => {
    const stored = await getAdFreeFromStorage();
    setIsAdFree(stored);
  }, []);

  const grantAdFree = useCallback(async () => {
    await setAdFreeInStorage(true);
    setIsAdFree(true);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const stored = await getAdFreeFromStorage();
      if (!cancelled) {
        setIsAdFree(stored);
        setIsReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo<AdFreeContextValue>(
    () => ({
      isAdFree,
      isReady,
      grantAdFree,
      refreshFromStorage,
    }),
    [grantAdFree, isAdFree, isReady, refreshFromStorage],
  );

  return <AdFreeContext.Provider value={value}>{children}</AdFreeContext.Provider>;
}

export function useAdFree(): AdFreeContextValue {
  const ctx = useContext(AdFreeContext);
  if (!ctx) {
    throw new Error('useAdFree must be used within AdFreeProvider');
  }
  return ctx;
}

export function useIsExpoGo(): boolean {
  return isExpoGo;
}
