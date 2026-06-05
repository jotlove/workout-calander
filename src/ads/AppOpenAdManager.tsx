import Constants from 'expo-constants';
import React, { useEffect, useRef } from 'react';
import mobileAds, { useAppOpenAd, useForeground } from 'react-native-google-mobile-ads';
import { useAdFree } from '../context/AdFreeContext';
import { getAppOpenAdUnitId } from './adUnits';

const isExpoGo = Constants.appOwnership === 'expo';

/** Shows a full-screen App Open ad on cold start and when the app returns to the foreground. */
export function AppOpenAdManager() {
  if (isExpoGo) {
    return null;
  }
  return <AppOpenAdManagerInner />;
}

function AppOpenAdManagerInner() {
  const { isAdFree, isReady } = useAdFree();
  const adUnitId = getAppOpenAdUnitId();
  const { isLoaded, isShowing, isClosed, load, show } = useAppOpenAd(adUnitId);

  if (!isReady || isAdFree) {
    return null;
  }
  const shouldShowOnLoad = useRef(true);
  const initialized = useRef(false);

  useEffect(() => {
    if (!isReady || isAdFree) return;
    if (initialized.current) return;
    initialized.current = true;
    mobileAds()
      .initialize()
      .then(() => load())
      .catch(() => {});
  }, [isAdFree, isReady, load]);

  useEffect(() => {
    if (!isReady || isAdFree) return;
    if (isLoaded && shouldShowOnLoad.current && !isShowing) {
      shouldShowOnLoad.current = false;
      show();
    }
  }, [isAdFree, isLoaded, isReady, isShowing, show]);

  useEffect(() => {
    if (!isReady || isAdFree) return;
    if (isClosed) {
      load();
    }
  }, [isAdFree, isClosed, isReady, load]);

  useForeground(() => {
    if (!isReady || isAdFree || isShowing) return;
    shouldShowOnLoad.current = true;
    if (isLoaded) {
      shouldShowOnLoad.current = false;
      show();
    } else {
      load();
    }
  });

  return null;
}
