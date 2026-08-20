import ProjectCard from '@/components/ProjectCard';

export default function ProjectGrid({ projects, featured = false }) {
  return (
    <div className={`grid gap-6 ${featured ? 'lg:grid-cols-3' : 'md:grid-cols-2 xl:grid-cols-3'}`}>
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
