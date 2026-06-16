import { useState } from "react";
import API from "../services/api";

function QuoteRequest() {
  const [form, setForm] = useState({
    name: "",
    service: "",
  });

  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await API.post("/quote", form);

      alert("Quote request submitted successfully!");

      setForm({
        name: "",
        service: "",
      });
    } catch (error) {
      console.error(error);
      alert("Failed to submit quote request.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gray-300 text-black py-24">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h1 className="text-5xl font-bold">
            Request a Quote
          </h1>

          <p className="text-white mt-4 text-lg">
            Tell us about your project and we'll provide a custom estimate.
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-20">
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
              Service Needed
            </label>

            <select
              value={form.service}
              onChange={(e) =>
                setForm({
                  ...form,
                  service: e.target.value,
                })
              }
              className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select a Service</option>
              <option value="Web Development">
                Web Development
              </option>
              <option value="Mobile Apps">
                Mobile Apps
              </option>
              <option value="UI/UX Design">
                UI/UX Design
              </option>
              <option value="E-Commerce">
                E-Commerce
              </option>
              <option value="Custom Software">
                Custom Software
              </option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black hover:bg-gray-500 disabled:bg-gray-400 text-white py-4 rounded-lg font-semibold transition"
          >
            {loading ? "Submitting..." : "Request Quote"}
          </button>
        </form>
      </section>
    </div>
  );
}

export default QuoteRequest;