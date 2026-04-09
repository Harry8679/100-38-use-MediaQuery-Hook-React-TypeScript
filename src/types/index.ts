// Types pour localStorage - AUCUN ANY

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  language: 'fr' | 'en' | 'es';
  notifications: boolean;
  fontSize: 'small' | 'medium' | 'large';
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}