
export interface Photo {
  id: number;
  url: string;
  title: string;
  category: string;
}

export interface Award {
  id: number;
  year: number;
  title: string;
  description: string;
}

export interface ContactSubmission {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

export type View = 'home' | 'gallery' | 'about' | 'contact' | 'admin';