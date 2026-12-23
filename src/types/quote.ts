export type ServiceId =
  | 'obd-scan'
  | 'oil-change'
  | 'air-filter'
  | 'battery'
  | 'ppi-inspection'
  | 'brakes'
  | 'euro-specialty';

export type BrakeVariant = 'front' | 'rear' | 'all4';
export type BatteryVariant = 'standard' | 'euro-reg';
export type EuroTierVariant = 'tier-15' | 'tier-25' | 'coding-quote';
export type PartsPreference = 'customer-supplied' | 'source-oem';
export type TimeWindowId = 'weekend' | 'weekday' | 'evening';

export type BundleId =
  | 'driveway-refresh'
  | 'full-stopping-power'
  | 'used-car-confidence';

export interface VehicleInfo {
  year: string;
  make: string;
  model: string;
  trim: string;
  town: string;
  customTown: string;
}

export interface SecondVehicleInfo {
  enabled: boolean;
  label: string;
  serviceId: 'oil-change' | 'battery' | 'brakes-axle' | 'obd-scan';
}

export interface QuoteState {
  vehicle: VehicleInfo;
  partsPreference: PartsPreference;
  selectedServices: ServiceId[];
  brakeVariant: BrakeVariant;
  batteryVariant: BatteryVariant;
  euroTierVariant: EuroTierVariant;
  jackStandOilAddon: boolean;
  activeBundleId: BundleId | null;
  secondVehicle: SecondVehicleInfo;
  referralCode: string;
  leadSource: string;
  youtubeOptIn: boolean;
  preferredWindow: TimeWindowId;
  customerName: string;
  customerPhone: string;
  customerNotes: string;
}

export interface QuoteLineItem {
  id: string;
  label: string;
  detail: string;
  amount: number;
  isCredit?: boolean;
  isCustomQuote?: boolean;
}

export interface QuoteTotals {
  lineItems: QuoteLineItem[];
  subtotal: number;
  savingsTotal: number;
  finalTotal: number;
  estimatedHours: number;
  itemCount: number;
  hasCustomQuote: boolean;
  scanCreditApplied: boolean;
}
