export interface ProfileData {
  name: string;
  headline: string;
  domicile: string;
  email: string;
  phone: string;
  github: string;
  summary: string;
  avatar?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  location: string;
  degree: string;
  major: string;
  gpa: string;
  maxGpa: string;
  period: string;
  logo?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  type: 'internship' | 'work';
  period: string;
  responsibilities: string[];
  logo?: string;
  gallery?: string[];
}

export interface OrganizationTeachingItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  type: 'teaching' | 'organization';
  period: string;
  responsibilities: string[];
  logo?: string;
  gallery?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  type: string;
  institution: string;
  period: string;
  technologies: string[];
  description: string;
  thumbnail?: string;
  screenshots?: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface SkillsData {
  programmingAndFrameworks: string[];
  database: string[];
  design: string[];
  networkingAndOffice: string[];
  softSkills: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  image?: string;
}

export interface PortfolioData {
  profile: ProfileData;
  education: EducationItem[];
  workExperiences: ExperienceItem[];
  organizationAndTeaching: OrganizationTeachingItem[];
  projects: ProjectItem[];
  skills: SkillsData;
  certifications: CertificationItem[];
}

export declare const portfolioData: PortfolioData;
export default portfolioData;
