import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@workout_calendar/ad_free';

export async function getAdFreeFromStorage(): Promise<boolean> {
  const value = await AsyncStorage.getItem(STORAGE_KEY);
  return value === 'true';
}

export async function setAdFreeInStorage(enabled: boolean): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, enabled ? 'true' : 'false');
}
