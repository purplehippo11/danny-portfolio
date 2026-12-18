function ProjectCard({ id, title, description, date, image, link }) {
  return (
    <article id={`project-${id}`} className="rounded-lg bg-white p-4 text-gray-900 shadow">
      <img src={image} alt={`${title} screenshot`} className="h-36 w-full rounded bg-gray-100 object-contain" />
      <h3 className="mt-3 text-xl font-bold">{title}</h3>
      {date && <p className="text-sm text-gray-600">{date}</p>}
      <p className="text-gray-600">{description}</p>
      {link && <a href={link} className="mt-2 inline-block font-semibold text-blue-600">View project</a>}
    </article>
  )
}

export default ProjectCard
