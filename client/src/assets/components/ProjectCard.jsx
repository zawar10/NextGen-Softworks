function ProjectCard({
  title,
  category,
  description,
  image,
}) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      <div className="p-6">
        <span className="text-black text-sm font-semibold">
          {category}
        </span>

        <h3 className="text-2xl font-bold mt-2">
          {title}
        </h3>

        <p className="text-gray-600 mt-3">
          {description}
        </p>

        <button className="mt-4 text-black font-semibold hover:text-gray-800 transition">
          View Project →
        </button>
      </div>
    </div>
  );
}

export default ProjectCard;