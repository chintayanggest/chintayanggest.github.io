import { projects } from '@/data/projects';

export default function Projects() {
  return (
    <section id="projects" className="py-16 px-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-8">Projects</h2>

      {projects.length === 0 ? (
        <p className="text-gray-500">
          Projects coming soon — currently building.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <div key={i} className="border rounded-lg p-6 hover:shadow-md transition">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-3">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-3">
                {project.tags.map((tag, j) => (
                  <span key={j} className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-4 text-sm">
                {project.demoUrl && <a href={project.demoUrl} className="underline">Live Demo</a>}
                {project.repoUrl && <a href={project.repoUrl} className="underline">GitHub</a>}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}