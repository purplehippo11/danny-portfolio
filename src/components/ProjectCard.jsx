function ProjectCard({ project }) {
  return (
    <div className="rounded-lg bg-white p-4 text-gray-900 shadow">
      {project.image && (
        <img
          src={`${import.meta.env.BASE_URL}${project.image}`}
          alt={`${project.title} screenshot`}
          className="w-full rounded"
        />
      )}
      <h3 className="mt-3 text-xl font-bold">{project.title}</h3>
      <p className="text-sm text-gray-600">{project.date}</p>
      <p className="text-gray-600">{project.description}</p>
      {(project.link || project.repo) && (
        <div className="mt-2 flex justify-center gap-4">
          {project.link && <a href={project.link} className="font-semibold text-blue-600">View project</a>}
          {project.repo && <a href={project.repo} className="font-semibold text-gray-600">Source code</a>}
        </div>
      )}
    </div>
  )
}

export default ProjectCard
