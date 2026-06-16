import ProjectCard from "../components/ProjectCard";

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Web Application",
    description: "Modern online shopping experience.",
  },
  {
    title: "Food Delivery App",
    category: "Mobile App",
    description: "Cross-platform ordering solution.",
  },
  {
    title: "CRM Dashboard",
    category: "Enterprise Software",
    description: "Customer management platform.",
  },
];

function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gray-300 text-black py-24 text-center">
        <h1 className="text-5xl font-bold">Our Portfolio</h1>

        <p className="text-white mt-4 text-lg">
          Some of our recent projects and success stories.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              category={project.category}
              description={project.description}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Portfolio;