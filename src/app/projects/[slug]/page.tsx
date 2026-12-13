
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { getProjectBySlug, projects } from '@/data/projects';

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found | ATELIER NOIR',
    };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="project-detail-page">
      <section
        style={{
          padding: '100px 5% 50px',
          backgroundColor: '#eae7df',
          color: '#24231f',
        }}
      >
        <Link
          href="/projects"
          style={{
            display: 'inline-block',
            marginBottom: '45px',
            color: 'inherit',
            textDecoration: 'none',
            fontSize: '13px',
          }}
        >
          ← Back to Projects
        </Link>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '30px',
          }}
        >
          <div>
            <span
              style={{
                fontSize: '12px',
                letterSpacing: '3px',
                textTransform: 'uppercase',
              }}
            >
              {project.category} / {project.year}
            </span>

            <h1
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(48px, 8vw, 100px)',
                fontWeight: 400,
                lineHeight: 1,
                margin: '20px 0',
              }}
            >
              {project.title}
            </h1>
          </div>

          <p
            style={{
              maxWidth: '380px',
              fontSize: '14px',
              lineHeight: 1.9,
              color: '#69675f',
            }}
          >
            {project.description}
          </p>
        </div>
      </section>

      <section
        style={{
          backgroundColor: '#eae7df',
          padding: '0 5% 70px',
        }}
      >
        <img
          src={project.heroImage}
          alt={project.title}
          style={{
            display: 'block',
            width: '100%',
            height: 'clamp(300px, 65vw, 750px)',
            objectFit: 'cover',
          }}
        />
      </section>

      <section
        style={{
          backgroundColor: '#eae7df',
          color: '#24231f',
          padding: '60px 5% 100px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '35px',
            borderTop: '1px solid #c9c5bb',
            borderBottom: '1px solid #c9c5bb',
            padding: '30px 0',
            marginBottom: '80px',
          }}
        >
          <div>
            <span>Location</span>
            <p>{project.location}</p>
          </div>

          <div>
            <span>Year</span>
            <p>{project.year}</p>
          </div>

          <div>
            <span>Area</span>
            <p>{project.area} m²</p>
          </div>

          <div>
            <span>Category</span>
            <p>{project.category}</p>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '50px',
            marginBottom: '80px',
          }}
        >
          <h2
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '48px',
              fontWeight: 400,
              margin: 0,
            }}
          >
            About the project.
          </h2>

          <div>
            <p
              style={{
                fontSize: '15px',
                lineHeight: 2,
                color: '#69675f',
                marginTop: 0,
              }}
            >
              {project.description}
            </p>

            <h3
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: '27px',
                fontWeight: 400,
                marginTop: '35px',
              }}
            >
              Materials
            </h3>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
              }}
            >
              {project.materials.map((material) => (
                <span
                  key={material}
                  style={{
                    border: '1px solid #c9c5bb',
                    padding: '10px 16px',
                    fontSize: '12px',
                  }}
                >
                  {material}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '48px',
              fontWeight: 400,
              marginBottom: '35px',
            }}
          >
            Project Gallery.
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '20px',
            }}
          >
            {project.gallery.map((image, index) => (
              <div
                key={`${image.src}-${index}`}
                style={{
                  overflow: 'hidden',
                  gridColumn:
                    image.type === 'wide'
                      ? '1 / -1'
                      : undefined,
                }}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  style={{
                    display: 'block',
                    width: '100%',
                    height:
                      image.type === 'portrait'
                        ? '480px'
                        : image.type === 'wide'
                          ? '450px'
                          : '350px',
                    objectFit: 'cover',
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            marginTop: '100px',
            paddingTop: '35px',
            borderTop: '1px solid #c9c5bb',
          }}
        >
          <Link
            href="/projects"
            style={{
              color: '#24231f',
              textDecoration: 'none',
              fontSize: '14px',
            }}
          >
            ← Explore all projects
          </Link>
        </div>
      </section>
    </main>
  );
}
