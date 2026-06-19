export type BookingStatus = "pending_payment" | "paid" | "confirmed" | "cancelled";
export type PaymentProviderName = "zarinpal" | "stripe";
export type Currency = "IRR" | "USD";

export interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  role: "user" | "admin";
  created_at: string;
}

export interface Service {
  id: string;
  slug: string;
  title_fa: string;
  title_en: string;
  description_fa: string;
  description_en: string;
  price_irr: number;
  price_usd: number;
  duration_minutes: number;
  is_active: boolean;
  created_at: string;
}

export interface AvailabilitySlot {
  id: string;
  service_id: string;
  start_time: string;
  end_time: string;
  is_booked: boolean;
  created_at: string;
}

export interface Booking {
  id: string;
  user_id: string;
  service_id: string;
  slot_id: string;
  status: BookingStatus;
  amount: number;
  currency: Currency;
  created_at: string;
}

export interface Payment {
  id: string;
  booking_id: string;
  provider: PaymentProviderName;
  provider_ref: string | null;
  status: "initiated" | "succeeded" | "failed";
  raw_response: unknown;
  created_at: string;
}
