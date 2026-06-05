import { useFocusEffect } from '@react-navigation/native';
import Constants from 'expo-constants';
import React, { useCallback, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { Product, Purchase } from 'expo-iap';
import {
  fetchProducts,
  getAvailablePurchases,
  initConnection,
  purchaseUpdatedListener,
  requestPurchase,
  restorePurchases,
} from 'expo-iap';
import { AppButton } from '../components/AppButton';
import { useAdFree } from '../context/AdFreeContext';
import { AD_FREE_PRODUCT_ID, AD_FREE_SKUS, isAdFreeProductId } from '../iap/productIds';
import type { AdFreeScreenProps } from '../navigation/types';
import { colors } from '../theme/colors';

const isExpoGo = Constants.appOwnership === 'expo';

function purchasesIncludeAdFree(purchases: Purchase[]): boolean {
  return purchases.some((p) => isAdFreeProductId(p.productId));
}

export function AdFreeScreen(_props: AdFreeScreenProps) {
  const { isAdFree, grantAdFree, refreshFromStorage } = useAdFree();
  const [product, setProduct] = useState<Product | null>(null);
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [isRestoring, setIsRestoring] = useState(false);

  const syncEntitlement = useCallback(async () => {
    if (isExpoGo) return;
    try {
      await initConnection();
      const purchases = await getAvailablePurchases();
      if (purchasesIncludeAdFree(purchases)) {
        await grantAdFree();
      }
      const result = await fetchProducts({ skus: [...AD_FREE_SKUS], type: 'in-app' });
      const products = (result ?? []).filter((p): p is Product => p.type === 'in-app');
      const match = products.find((p) => p.id === AD_FREE_PRODUCT_ID) ?? products[0] ?? null;
      setProduct(match);
    } catch {
      // Store unavailable offline or in simulator without IAP — screen still usable
    }
  }, [grantAdFree]);

  useFocusEffect(
    useCallback(() => {
      void syncEntitlement();
      void refreshFromStorage();
    }, [refreshFromStorage, syncEntitlement]),
  );

  const priceLabel = product?.displayPrice
    ? `Remove ads — ${product.displayPrice}`
    : 'Remove ads';

  async function onPurchase() {
    if (isExpoGo) {
      Alert.alert(
        'Not available in Expo Go',
        'Install the development build on your iPhone to test purchases.',
      );
      return;
    }
    setIsPurchasing(true);
    const subscription = purchaseUpdatedListener(async (purchase) => {
      subscription.remove();
      try {
        if (isAdFreeProductId(purchase.productId)) {
          await grantAdFree();
        }
      } finally {
        setIsPurchasing(false);
      }
    });
    try {
      await initConnection();
      await requestPurchase({
        type: 'in-app',
        request: {
          apple: { sku: AD_FREE_PRODUCT_ID },
          google: { skus: [AD_FREE_PRODUCT_ID] },
        },
      });
    } catch (e) {
      subscription.remove();
      setIsPurchasing(false);
      const message = e instanceof Error ? e.message : 'Could not start purchase';
      if (!message.toLowerCase().includes('cancel')) {
        Alert.alert('Purchase failed', message);
      }
    }
  }

  async function onRestore() {
    if (isExpoGo) {
      Alert.alert(
        'Not available in Expo Go',
        'Install the development build on your iPhone to restore purchases.',
      );
      return;
    }
    setIsRestoring(true);
    try {
      await initConnection();
      await restorePurchases();
      const purchases = await getAvailablePurchases();
      if (purchasesIncludeAdFree(purchases)) {
        await grantAdFree();
      } else {
        Alert.alert('Nothing to restore', 'No ad-free purchase was found for this Apple ID.');
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Could not restore purchases';
      Alert.alert('Restore failed', message);
    } finally {
      setIsRestoring(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {isAdFree ? (
          <>
            <Text style={styles.title}>You’re ad-free</Text>
            <Text style={styles.body}>
              Thanks for your support. Workout Calendar will not show ads on this device.
            </Text>
          </>
        ) : (
          <>
            <Text style={styles.title}>Go ad-free</Text>
            <Text style={styles.body}>
              One-time purchase to remove app open ads. Tap Restore if you already bought it on
              this Apple ID.
            </Text>
            <AppButton title={priceLabel} loading={isPurchasing} onPress={() => void onPurchase()} />
            <AppButton
              title="Restore purchase"
              variant="outline"
              style={styles.restoreBtn}
              loading={isRestoring}
              onPress={() => void onRestore()}
            />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    padding: 20,
    paddingBottom: 32,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.textMuted,
    marginBottom: 24,
  },
  restoreBtn: {
    marginTop: 12,
  },
});
