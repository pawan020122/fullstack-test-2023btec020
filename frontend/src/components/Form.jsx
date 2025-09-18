import { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';

function Form() {
const [formData, setFormData] = useState({
  name: "",
   email: "",
    message: "",
  });

const [status, setStatus] = useState("");

const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/messages/send", formData);
      setStatus(res.data.message);
      toast.success("Email sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus(" Failed to send email");
       toast.error("Failed to send email");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-300 p-6">
    <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
        Contact Us
      </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name} 
            onChange={handleChange}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <input
            type="email"
            name="email"
            placeholder="Receiver Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="5"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition duration-200"
          >
            Send Message
          </button>
        </form>
        {status && (
          <p className="mt-4 text-center text-gray-600 font-medium">{status}</p>
        )}
      </div>
    </div>
  );
}

export default Form;
