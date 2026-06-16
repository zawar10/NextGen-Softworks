import { useState } from "react";
import API from "../services/api";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const submit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/contact", form);
      alert("Message sent!");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (err) {
      alert("Failed to send message");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gray-300 text-black py-24 text-center">
        <h1 className="text-5xl font-bold">Contact Us</h1>
      </section>

      <section className="max-w-4xl mx-auto py-20 px-6">
        <form
          onSubmit={submit}
          className="bg-white p-8 rounded-2xl shadow-lg space-y-5"
        >
          <input
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            placeholder="Name"
            className="w-full border p-4 rounded-lg"
          />

          <input
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            placeholder="Email"
            className="w-full border p-4 rounded-lg"
          />

          <textarea
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
            placeholder="Message"
            rows={6}
            className="w-full border p-4 rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-black text-white py-4 rounded-lg hover:bg-gray-500 font-semibold transition"
          >
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}

export default Contact;