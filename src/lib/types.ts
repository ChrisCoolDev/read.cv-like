export interface Attachment {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export interface CaseStudyPreview {
  title: string;
  subtitle?: string;
  excerpt?: string;
  slug?: string;
  thumbnail?: string;
}

export interface CVSectionItem {
  id: string;
  duration: string;
  title: string;
  organization?: string;
  url?: string;
  location?: string;
  description?: string;
  hidden?: boolean;
  attachments?: Attachment[];
  caseStudy?: CaseStudyPreview;
}

export interface ContactItem {
  id: string;
  platform: string;
  label: string;
  url: string;
  hidden?: boolean;
}

export interface ProfileStatus {
  enabled: boolean;
  emoji: string;
  text: string;
}

export interface SiteConfig {
  title: string;
  description: string;
  url: string;
  authorEmail?: string;
  rssTitle: string;
  rssDescription: string;
}

export interface ProfileData {
  name: string;
  handle: string;
  role: string;
  location: string;
  avatar: string;
  website: {
    label: string;
    url: string;
  };
  status: ProfileStatus;
  about: string;
  site: SiteConfig;
  sections: {
    workExperience: CVSectionItem[];
    freelance: CVSectionItem[];
    projects: CVSectionItem[];
    speaking: CVSectionItem[];
    sideProjects: CVSectionItem[];
    education: CVSectionItem[];
    interviews?: CVSectionItem[];
    contributions?: RawContributionRow[];
    reading: CVSectionItem[];
    travels: CVSectionItem[];
    contact: ContactItem[];
  };
}

export interface RawContributionRow {
  id: string;
  project: string;
  projectDescription?: string;
  title: string;
  description: string;
  url: string;
}

export interface ContributionItem {
  id: string;
  title: string;
  description: string;
  url: string;
}

export interface ContributionGroup {
  projectName: string;
  description?: string;
  items: ContributionItem[];
}

export interface InterviewEntry {
  id: string;
  title: string;
  description: string;
  url: string;
  date?: string;
}

export interface ProjectEntry {
  id: string;
  name: string;
  description: string;
  details?: string;
  url: string;
  duration?: string;
  image?: string;
}

export interface HeaderSocial {
  id: string;
  title: string;
  url: string;
  kind: "github" | "linkedin" | "x" | "email" | "link";
}

export interface PostFrontmatter {
  title: string;
  subtitle?: string;
  date: string;
  published: boolean;
  tags: string[];
  featuredOnProfile?: boolean;
  coverImage?: string;
}

export interface PostSummary extends PostFrontmatter {
  slug: string;
  year: string;
  readingTime: string;
  wordCount: number;
  excerpt: string;
}

export interface Post extends PostSummary {
  content: string;
}
