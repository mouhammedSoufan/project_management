export interface Address {
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  region?: string;
  postalCode: string;
  country: string;
  phone?: string;
}

export type CurrencyCode = 'USD' | 'EUR' | 'GBP';
