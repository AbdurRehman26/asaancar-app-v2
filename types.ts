
export type ScreenName = 
  | 'ONBOARDING' 
  | 'WELCOME' 
  | 'LOGIN' 
  | 'SIGNUP' 
  | 'OTP' 
  | 'PROFILE_SETUP'
  | 'BROWSE' 
  | 'OFFERING_DETAILS' 
  | 'CREATE_OFFERING' 
  | 'NOTIFICATIONS' 
  | 'MESSAGES' 
  | 'CHAT' 
  | 'PROFILE_SETTINGS'
  | 'TRIP_HISTORY'
  | 'PASSWORD_RESET_SUCCESS';

export interface Location {
  name: string;
  subtext?: string;
}

export interface Offering {
  id: string;
  provider: {
    name: string;
    rating: number;
    rides: number;
    avatar: string;
    verified: boolean;
  };
  route: {
    from: string;
    to: string;
  };
  schedule: {
    time: string;
    days: string[];
  };
  vehicle: {
    model: string;
    capacity: number;
    features: string[];
  };
  price: number;
  status: 'active' | 'paused' | 'expired';
}