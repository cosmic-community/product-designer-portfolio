// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// About object type
export interface About extends CosmicObject {
  type: 'about';
  metadata: {
    full_name: string;
    professional_title: string;
    bio: string;
    profile_photo?: {
      url: string;
      imgix_url: string;
    };
    years_of_experience?: number;
    email?: string;
    linkedin_url?: string;
    dribbble_url?: string;
    behance_url?: string;
    skills?: string[];
    tools?: string[];
  };
}

// Project object type
export interface Project extends CosmicObject {
  type: 'projects';
  metadata: {
    project_title: string;
    short_description: string;
    case_study?: string;
    thumbnail: {
      url: string;
      imgix_url: string;
    };
    gallery?: Array<{
      url: string;
      imgix_url: string;
    }>;
    client?: string;
    project_type: {
      key: string;
      value: string;
    };
    role?: string;
    timeline?: string;
    deliverables?: string;
    tools_used?: string[];
    live_url?: string;
    prototype_url?: string;
    featured?: boolean;
  };
}

// Design Principle object type
export interface DesignPrinciple extends CosmicObject {
  type: 'design-principles';
  metadata: {
    principle_title: string;
    description: string;
    visual_example?: {
      url: string;
      imgix_url: string;
    };
    category: {
      key: string;
      value: string;
    };
    order?: number;
  };
}

// Reusable Section object type
export interface ReusableSection extends CosmicObject {
  type: 'reusable-sections';
  metadata: {
    section_title: string;
    section_content: string;
    section_type: {
      key: string;
      value: string;
    };
    background_color?: string;
    media?: {
      url: string;
      imgix_url: string;
    };
    cta_text?: string;
    cta_link?: string;
  };
}

// Type guards
export function isAbout(obj: CosmicObject): obj is About {
  return obj.type === 'about';
}

export function isProject(obj: CosmicObject): obj is Project {
  return obj.type === 'projects';
}

export function isDesignPrinciple(obj: CosmicObject): obj is DesignPrinciple {
  return obj.type === 'design-principles';
}

export function isReusableSection(obj: CosmicObject): obj is ReusableSection {
  return obj.type === 'reusable-sections';
}