export type Experience = {
  id: string;
  jobTitle: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
};

export type Education = {
  id: string;
  degree: string;
  school: string;
  graduationDate: string;
};

export type ResumeData = {
  fullName: string;
  email: string;
  phoneNumber: string;
  linkedIn: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string;
};

export type Template = 'classic' | 'modern' | 'creative' | 'minimalist' | 'professional';
