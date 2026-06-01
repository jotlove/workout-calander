import { Platform } from 'react-native';
import { TestIds } from 'react-native-google-mobile-ads';

/** Replace with your AdMob App Open unit IDs before shipping to production. */
const PRODUCTION_APP_OPEN_IOS = 'ca-app-pub-xxxxxxxxxxxxx/yyyyyyyyyyyyyy';
const PRODUCTION_APP_OPEN_ANDROID = 'ca-app-pub-xxxxxxxxxxxxx/zzzzzzzzzzzzzz';

export function getAppOpenAdUnitId(): string {
  if (__DEV__) {
    return TestIds.APP_OPEN;
  }
  return (
    Platform.select({
      ios: PRODUCTION_APP_OPEN_IOS,
      android: PRODUCTION_APP_OPEN_ANDROID,
      default: TestIds.APP_OPEN,
    }) ?? TestIds.APP_OPEN
  );
}
