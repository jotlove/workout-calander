/** Non-consumable product ID — create the same ID in App Store Connect and Google Play Console. */
export const AD_FREE_PRODUCT_ID = 'com.lovejot02.workoutcalendar.adfree';

export const AD_FREE_SKUS = [AD_FREE_PRODUCT_ID] as const;

export function isAdFreeProductId(productId: string): boolean {
  return AD_FREE_SKUS.includes(productId as (typeof AD_FREE_SKUS)[number]);
}
