import Constants from 'expo-constants';
import React, { useEffect, useRef } from 'react';
import mobileAds, { useAppOpenAd, useForeground } from 'react-native-google-mobile-ads';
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
  const adUnitId = getAppOpenAdUnitId();
  const { isLoaded, isShowing, isClosed, load, show } = useAppOpenAd(adUnitId);
  const shouldShowOnLoad = useRef(true);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    mobileAds()
      .initialize()
      .then(() => load())
      .catch(() => {});
  }, [load]);

  useEffect(() => {
    if (isLoaded && shouldShowOnLoad.current && !isShowing) {
      shouldShowOnLoad.current = false;
      show();
    }
  }, [isLoaded, isShowing, show]);

  useEffect(() => {
    if (isClosed) {
      load();
    }
  }, [isClosed, load]);

  useForeground(() => {
    if (isShowing) return;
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
