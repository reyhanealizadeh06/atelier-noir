
import type { Project } from '@/types/project';

export const projects: Project[] = [
  {
    id: 'project-001',
    slug: 'the-silent-residence',
    title: 'The Silent Residence',
    category: 'Architecture',
    location: 'Copenhagen, Denmark',
    year: 2025,
    area: 420,
    description:
      'A quiet architectural retreat shaped by natural light, restrained materials, and a deep connection to its surroundings.',
    coverImage:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=85',
    heroImage:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=2000&q=90',
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=85',
        alt: 'Minimal contemporary residence exterior',
        type: 'landscape',
      },
      {
        src: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1600&q=85',
        alt: 'Minimal architectural interior',
        type: 'portrait',
      },
      {
        src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1600&q=85',
        alt: 'Warm residential living space',
        type: 'wide',
      },
    ],
    materials: ['Natural Stone', 'Oak', 'Concrete', 'Glass'],
    featured: true,
  },
  {
    id: 'project-002',
    slug: 'house-of-light',
    title: 'House of Light',
    category: 'Architecture',
    location: 'Lisbon, Portugal',
    year: 2024,
    area: 310,
    description:
      'An exploration of light and shadow through simple architectural volumes and carefully framed outdoor views.',
    coverImage:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1400&q=85',
    heroImage:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=2000&q=90',
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=85',
        alt: 'Modern residential architecture',
        type: 'landscape',
      },
      {
        src: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600&q=85',
        alt: 'Modern interior with natural light',
        type: 'portrait',
      },
    ],
    materials: ['Limestone', 'Timber', 'Plaster'],
    featured: true,
  },
  {
    id: 'project-003',
    slug: 'the-quiet-gallery',
    title: 'The Quiet Gallery',
    category: 'Interior',
    location: 'Milan, Italy',
    year: 2025,
    area: 185,
    description:
      'A restrained interior environment designed to allow art, texture, and natural materials to speak without distraction.',
    coverImage:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85',
    heroImage:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=2000&q=90',
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=85',
        alt: 'Contemporary gallery inspired interior',
        type: 'landscape',
      },
      {
        src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=85',
        alt: 'Minimal living space',
        type: 'portrait',
      },
    ],
    materials: ['Travertine', 'Walnut', 'Linen'],
    featured: true,
  },
  {
    id: 'project-004',
    slug: 'between-the-pines',
    title: 'Between the Pines',
    category: 'Architecture',
    location: 'Stockholm, Sweden',
    year: 2024,
    area: 260,
    description:
      'A woodland residence that balances contemporary living with the quiet atmosphere of the surrounding landscape.',
    coverImage:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1400&q=85',
    heroImage:
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=2000&q=90',
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1600&q=85',
        alt: 'Modern woodland house',
        type: 'landscape',
      },
    ],
    materials: ['Wood', 'Stone', 'Glass'],
    featured: true,
  },
  {
    id: 'project-005',
    slug: 'earth-and-form',
    title: 'Earth & Form',
    category: 'Interior',
    location: 'Barcelona, Spain',
    year: 2023,
    area: 145,
    description:
      'A tactile interior study built around earthy tones, organic forms, and understated contemporary furniture.',
    coverImage:
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1400&q=85',
    heroImage:
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=2000&q=90',
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1600&q=85',
        alt: 'Warm natural material interior',
        type: 'landscape',
      },
    ],
    materials: ['Clay', 'Oak', 'Linen'],
    featured: false,
  },
  {
    id: 'project-006',
    slug: 'the-open-landscape',
    title: 'The Open Landscape',
    category: 'Landscape',
    location: 'Zurich, Switzerland',
    year: 2025,
    area: 900,
    description:
      'A landscape intervention that connects architecture with its natural setting through thoughtful spatial composition.',
    coverImage:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1400&q=85',
    heroImage:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=2000&q=90',
    gallery: [
      {
        src: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600&q=85',
        alt: 'Architecture surrounded by natural landscape',
        type: 'landscape',
      },
    ],
    materials: ['Stone', 'Native Plants', 'Timber'],
    featured: false,
  },
];

export const featuredProjects = projects.filter(
  (project) => project.featured,
);

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
