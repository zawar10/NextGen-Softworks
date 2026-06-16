export default function Home() {
  const services = [
    {
      title: "Web Development",
      description:
        "Custom web applications built with modern technologies and best practices.",
    },
    {
      title: "Mobile Apps",
      description:
        "Cross-platform mobile applications for Android and iOS.",
    },
    {
      title: "UI/UX Design",
      description:
        "Beautiful and intuitive user experiences that drive engagement.",
    },
    {
      title: "Cloud Solutions",
      description:
        "Scalable cloud infrastructure and deployment solutions.",
    },
    {
      title: "API Integration",
      description:
        "Seamless integration with third-party services and platforms.",
    },
    {
      title: "Support & Maintenance",
      description:
        "Ongoing support to keep your systems secure and up to date.",
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-300 text-white min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-black text-5xl md:text-7xl font-bold mt-6 leading-tight">
                Build Software
                <span className="text-white"> That Scales</span>
              </h1>

              <p className=" text-black text-lg mt-6 max-w-xl">
                We create modern web applications, mobile apps, and custom
                software solutions that help businesses grow faster.
              </p>

              <div className="flex gap-4 mt-8 flex-wrap">
                <button className="bg-black text-white hover:bg-white hover:text-black px-6 py-3 rounded-lg font-semibold">
                  Get Started
                </button>

                <button className="border border-black hover:border-white px-6 py-3 rounded-lg font-semibold text-white hover:text-black">
                  Learn More
                </button>
              </div>
            </div>

            <div>
              <div className="bg-gray-500 border rounded-3xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-700 p-6 rounded-xl">
                    <h3 className="text-3xl font-bold text-white">50+</h3>
                    <p className="text-slate-300">Projects</p>
                  </div>

                  <div className="bg-gray-700 p-6 rounded-xl">
                    <h3 className="text-3xl font-bold text-white">24/7</h3>
                    <p className="text-slate-300">Support</p>
                  </div>

                  <div className="bg-gray-700 p-6 rounded-xl">
                    <h3 className="text-3xl font-bold text-white">99%</h3>
                    <p className="text-slate-300">Satisfaction</p>
                  </div>

                  <div className="bg-gray-700 p-6 rounded-xl">
                    <h3 className="text-3xl font-bold text-white">5+</h3>
                    <p className="text-slate-300">Years Experience</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold">Our Services</h2>
            <p className="text-gray-600 mt-4">
              Everything you need to build and scale your digital products.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition"
              >
                <h3 className="text-2xl font-semibold mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Why Choose NextGen Softworks?
              </h2>

              <p className="text-gray-600 text-lg mb-6">
                We combine technical expertise with creative problem-solving to
                deliver software solutions that help businesses succeed.
              </p>

              <ul className="space-y-4">
                <li>✓ Modern Technology Stack</li>
                <li>✓ Fast Development Cycles</li>
                <li>✓ Scalable Architecture</li>
                <li>✓ Dedicated Support Team</li>
              </ul>
            </div>

            <div className="bg-gray-600 rounded-3xl p-10 text-white">
              <h3 className="text-3xl font-bold mb-4">
                Let's Build Something Amazing
              </h3>

              <p className="mb-6">
                From startups to enterprise businesses, we help turn ideas into
                successful digital products.
              </p>

              <button className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-gray-300 text-white py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-black text-4xl font-bold">Get In Touch</h2>
            <p className="text-white text-2xl mt-4">
              Ready to start your next project?
            </p>
          </div>

          <form className="space-y-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-white text-black border border-slate-700 rounded-lg p-4"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-white text-black border border-slate-700 rounded-lg p-4"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full bg-white text-black border border-slate-700 rounded-lg p-4"
            />

            <button
              type="submit"
              className="bg-black text-white hover:bg-white hover:text-black px-8 py-4 rounded-lg font-semibold"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}