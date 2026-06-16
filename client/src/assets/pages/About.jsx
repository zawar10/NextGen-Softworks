export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gray-300 text-black py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-6">
            About NextGen Softworks
          </h1>

          <p className="text-white text-xl max-w-3xl mx-auto">
            We help businesses transform ideas into powerful digital
            experiences through innovative software development and modern
            technology solutions.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl font-bold mb-6">Who We Are</h2>

            <p className="text-gray-600 mb-6">
              NextGen Softworks is a technology company focused on delivering
              high-quality web applications, mobile apps, and enterprise
              software solutions.
            </p>

            <p className="text-gray-600">
              Our mission is to empower businesses with innovative technology,
              helping them grow, scale, and stay ahead in an increasingly
              digital world.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition">
            <h3 className="text-2xl font-bold mb-6">Our Values</h3>

            <ul className="space-y-4">
              <li> Innovation First</li>
              <li> Client-Focused Approach</li>
              <li> Fast & Reliable Delivery</li>
              <li> Secure & Scalable Solutions</li>
              <li> Continuous Improvement</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-5xl font-bold text-black">50+</h3>
              <p className="text-gray-600 mt-2">Projects Delivered</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-black">20+</h3>
              <p className="text-gray-600 mt-2">Happy Clients</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-black">5+</h3>
              <p className="text-gray-600 mt-2">Years Experience</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold text-black">24/7</h3>
              <p className="text-gray-600 mt-2">Support</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}