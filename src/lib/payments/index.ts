import type { PaymentProvider } from "./types";
import { zarinpalProvider } from "./zarinpal";
import { stripeProvider } from "./stripe";

export type { PaymentProvider, PaymentSession } from "./types";

const providers: Record<string, PaymentProvider> = {
  zarinpal: zarinpalProvider,
  stripe: stripeProvider,
};

export function getPaymentProvider(name: "zarinpal" | "stripe"): PaymentProvider {
  return providers[name];
}
