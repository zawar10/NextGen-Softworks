import { useState } from "react";
import API from "../services/api";

function Booking() {
  const [form, setForm] = useState({
    name: "",
    date: "",
  });

  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await API.post("/booking", form);

      alert("Consultation booked successfully!");

      setForm({
        name: "",
        date: "",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to book consultation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gray-300 text-black py-24">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h1 className="text-5xl font-bold">
            Book a Consultation
          </h1>

          <p className="text-white mt-4 text-lg">
            Schedule a meeting with our team to discuss your project.
          </p>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-6 py-20">
        <form
          onSubmit={submit}
          className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
        >
          <div>
            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <input
              type="text"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
              placeholder="Enter your name"
              className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Preferred Date
            </label>

            <input
              type="date"
              value={form.date}
              onChange={(e) =>
                setForm({
                  ...form,
                  date: e.target.value,
                })
              }
              className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black hover:bg-gray-500 disabled:bg-gray-400 text-white py-4 rounded-lg font-semibold transition"
          >
            {loading ? "Booking..." : "Book Consultation"}
          </button>
        </form>
      </section>
    </div>
  );
}

export default Booking;