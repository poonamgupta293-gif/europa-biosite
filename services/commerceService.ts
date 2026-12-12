import { commerceData } from "../data/commerce";
import type { ProductCommerce } from "../types/commerce";

export function getVariantCommerce(
  variantId: string,
  subsidiary: string,
): ProductCommerce | undefined {
  return commerceData.find(
    (item) => item.variantId === variantId && item.subsidiary === subsidiary,
  );
}
