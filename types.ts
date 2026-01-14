
export type Language = 'en' | 'ar';

export interface Experience {
  company: string;
  role: string;
  period: string;
  department?: string;
  description: string[];
}

export interface Skill {
  category: string;
  items: string[];
}

export interface ContentData {
  name: string;
  title: string;
  location: string;
  contact: {
    phones: string[];
    email: string;
  };
  profile: string;
  experience: Experience[];
  education: {
    degree: string;
    institution: string;
    period: string;
  };
  skills: Skill[];
  certifications: string[];
  labels: {
    experience: string;
    education: string;
    skills: string;
    certifications: string;
    contact: string;
    profile: string;
  };
}
