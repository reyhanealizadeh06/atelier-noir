
export type ProjectCategory =
  | 'Architecture'
  | 'Interior'
  | 'Landscape';

export interface ProjectImage {
  src: string;
  alt: string;
  type: 'portrait' | 'landscape' | 'wide';
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: number;
  area: number;
  description: string;
  coverImage: string;
  heroImage: string;
  gallery: ProjectImage[];
  materials: string[];
  featured: boolean;
}
