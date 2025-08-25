
export interface UserProfile {
  name: string;
  bio: string;
  avatarUrl: string;
  skills?: string[];
  experience?: {
    role: string;
    company: string;
    period: string;
    description: string;
  }[];
  education?: {
    institution: string;
    degree: string;
    period: string;
  }[];
}
