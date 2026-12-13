
import Link from 'next/link';
import { featuredProjects } from '@/data/projects';
import Button from '@/components/ui/Button';

export default function FeaturedProjects() {
  return (
    <section className="projects-section section-padding">
      <div className="container">
        <div className="projects-header">
          <div>
            <span className="eyebrow">
              Selected works / 2023—2025
            </span>

            <h2 className="section-heading">
              Selected
              <br />
              projects.
            </h2>
          </div>

          <p className="studio-description">
            A collection of spaces shaped by context, material,
            and a quiet architectural language.
          </p>
        </div>

        <div className="project-grid">
          {featuredProjects.map((project, index) => (
            <article
              className="project-card"
              key={project.id}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="project-image-wrap"
                aria-label={`View ${project.title} project`}
              >
                <div
                  className="project-image"
                  role="img"
                  aria-label={project.title}
                  style={{
                    backgroundImage: `url("${project.coverImage}")`,
                  }}
                />
              </Link>

              <div className="project-card-info">
                <div>
                  <h3 className="project-card-title">
                    <Link href={`/projects/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>

                  <p className="project-card-meta">
                    {project.category} / {project.location} /{' '}
                    {project.year}
                  </p>
                </div>

                <span className="project-card-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-footer">
          <Button href="/projects">
            Explore all projects
          </Button>
        </div>
      </div>
    </section>
  );
}
