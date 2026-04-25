export interface Rider {
  id: string;
  name: string;
  motorcycle: string;
  image: string;
  shortDescription: string;
  bio: string;
  achievements: string[];
  instagram: string;
  gallery: string[];
}

export interface Application {
  id: string;
  riderHandle: string;
  experience: string;
  videoLink: string;
  submittedAt: any;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
}

export interface ApplicationFormData {
  name: string;
  instagram: string;
  experience: string;
  videoLink: string;
}
