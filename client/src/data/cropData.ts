export interface CropMapping {
  id: number;
  name: string;
  nameHi: string;
}

export interface SeasonMapping {
  id: number;
  name: string;
  nameHi: string;
}

export interface StateMapping {
  id: number;
  name: string;
  nameHi: string;
}

export const CROPS: CropMapping[] = [
  { id: 1, name: 'Rice', nameHi: 'धान' },
  { id: 2, name: 'Wheat', nameHi: 'गेहूं' },
  { id: 3, name: 'Maize', nameHi: 'मक्का' },
  { id: 4, name: 'Cotton', nameHi: 'कपास' },
  { id: 5, name: 'Sugarcane', nameHi: 'गन्ना' },
  { id: 6, name: 'Pulses', nameHi: 'दालें' },
  { id: 7, name: 'Groundnut', nameHi: 'मूंगफली' },
  { id: 8, name: 'Jute', nameHi: 'जूट' },
];

export const SEASONS: SeasonMapping[] = [
  { id: 1, name: 'Kharif (Monsoon)', nameHi: 'खरीफ (मानसून)' },
  { id: 2, name: 'Rabi (Winter)', nameHi: 'रबी (सर्दी)' },
  { id: 3, name: 'Zaid (Summer)', nameHi: 'जायद (गर्मी)' },
];

export const STATES: StateMapping[] = [
  { id: 1, name: 'Andhra Pradesh', nameHi: 'आंध्र प्रदेश' },
  { id: 2, name: 'Assam', nameHi: 'असम' },
  { id: 3, name: 'Bihar', nameHi: 'बिहार' },
  { id: 4, name: 'Chhattisgarh', nameHi: 'छत्तीसगढ़' },
  { id: 5, name: 'Gujarat', nameHi: 'गुजरात' },
  { id: 6, name: 'Haryana', nameHi: 'हरियाणा' },
  { id: 7, name: 'Jharkhand', nameHi: 'झारखंड' },
  { id: 8, name: 'Karnataka', nameHi: 'कर्नाटक' },
  { id: 9, name: 'Kerala', nameHi: 'केरल' },
  { id: 10, name: 'Madhya Pradesh', nameHi: 'मध्य प्रदेश' },
  { id: 11, name: 'Maharashtra', nameHi: 'महाराष्ट्र' },
  { id: 12, name: 'Odisha', nameHi: 'ओडिशा' },
  { id: 13, name: 'Punjab', nameHi: 'पंजाब' },
  { id: 14, name: 'Rajasthan', nameHi: 'राजस्थान' },
  { id: 15, name: 'Tamil Nadu', nameHi: 'तमिलनाडु' },
  { id: 16, name: 'Telangana', nameHi: 'तेलंगाना' },
  { id: 17, name: 'Uttar Pradesh', nameHi: 'उत्तर प्रदेश' },
  { id: 18, name: 'West Bengal', nameHi: 'पश्चिम बंगाल' },
];

export const EXAMPLE_CROP_DATA = {
  N: 90,
  P: 42,
  K: 43,
  temperature: 25.5,
  humidity: 82,
  ph: 6.5,
  rainfall: 200,
};

export const EXAMPLE_YIELD_DATA = {
  Crop: 1,
  Crop_Year: 2024,
  Season: 1,
  State: 13,
  Area: 2.5,
  Production: 5000,
  Annual_Rainfall: 980,
  Fertilizer: 250,
  Pesticide: 60,
};
