// Home.jsx
import React from "react";

const Home = () => {
  return (
    <div className="w-full">

      {/* About Section */}
<section className="py-20 px-6 bg-gray-100">
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
    {/* Image Side */}
    <div className="flex justify-center">
      <img
        src="https://i.pinimg.com/736x/2d/e4/23/2de423cc39aefa551fab1c1d8c958bda.jpg"
        alt="About Us"
        className="rounded-2xl shadow-lg"
      />
    </div>

    {/* Text Side */}
    <div className="text-center md:text-left">
      <h2 className="text-4xl font-bold mb-6 text-gray-800">About Us</h2>
      <p className="text-lg text-gray-700 leading-relaxed mb-6">
        My name is Pawan Kumar, and I am a passionate web developer with a knack for creating beautiful and functional websites. With a strong foundation in HTML, CSS, JavaScript, and React, I strive to deliver exceptional user experiences through clean and efficient code.
      </p>
      <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md transition">
        Learn More
      </button>
    </div>
  </div>
</section>


      {/* Services Section */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="p-6 bg-white rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-2">Web Development</h3>
            <p className="text-gray-600">
              Build modern, responsive, and scalable web applications tailored
              to your business needs.
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-2">UI/UX Design</h3>
            <p className="text-gray-600">
              Create intuitive and engaging designs that improve user
              experience.
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-2">Digital Marketing</h3>
            <p className="text-gray-600">
              Boost your online presence with data-driven marketing strategies.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-10">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="p-6 bg-white rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-2">Fast Performance</h3>
            <p className="text-gray-600">
              Optimized solutions that ensure speed and efficiency for your
              applications.
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-2">Secure Systems</h3>
            <p className="text-gray-600">
              We prioritize security to protect your data and applications from
              threats.
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
            <p className="text-gray-600">
              Our team is always available to help you with any issues or
              queries.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
