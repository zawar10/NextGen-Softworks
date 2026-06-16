import ServiceCard from "../components/ServiceCard";

function Services() {
  const services = [
    {
      title: "Web Development",
      description:
        "Custom websites and web applications built with modern technologies.",
    },
    {
      title: "Mobile Apps",
      description:
        "Cross-platform mobile applications for Android and iOS.",
    },
    {
      title: "UI/UX Design",
      description:
        "User-focused interfaces designed for engagement and conversion.",
    },
    {
      title: "E-Commerce",
      description:
        "Online stores with secure payments and inventory management.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gray-300 text-black py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold">Our Services</h1>

          <p className="text-white mt-4 text-xl">
            Professional software solutions tailored to your business.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Services;