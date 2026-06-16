function ServiceCard({ title, description }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
      <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-6">
        <span className="text-blue-600 text-2xl">⚡</span>
      </div>

      <h3 className="text-2xl font-bold mb-4">
        {title}
      </h3>

      <p className="text-gray-600 mb-6">
        {description}
      </p>

      <button className="text-blue-600 font-semibold hover:text-blue-700">
        Learn More →
      </button>
    </div>
  );
}

export default ServiceCard;