import React from "react";

function Contact() {
  return (
    <div className="pt-20 px-6 md:px-16 bg-gray-50 min-h-screen">

      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Contact Us
        </h1>
        <p className="text-gray-600 mt-3 text-lg">
          We'd love to hear from you! Get in touch with us anytime.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        <div>
          <img
            src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg"
            alt="contact"
            className="rounded-lg shadow-lg w-full object-cover"
          />
        </div>

        <div className="bg-white p-8 shadow-lg rounded-lg">
          <h2 className="text-3xl font-semibold text-gray-900 mb-6">
            Send Us a Message
          </h2>

          <form className="space-y-5">

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Message
              </label>
              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              ></textarea>
            </div>

            <button className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold shadow hover:bg-blue-700 transition">
              Send Message
            </button>
          </form>
        </div>

      </div>

      <div className="max-w-4xl mx-auto mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
        
        <div className="p-6 bg-white shadow-md rounded-lg text-center hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">📍 Address</h3>
          <p className="text-gray-700">123 Fashion Street, NYC, Gujrat</p>
        </div>

        <div className="p-6 bg-white shadow-md rounded-lg text-center hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">📞 Phone</h3>
          <p className="text-gray-700">0123456789</p>
        </div>

        <div className="p-6 bg-white shadow-md rounded-lg text-center hover:shadow-lg transition">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">📧 Email</h3>
          <p className="text-gray-700">xyz@example.com</p>
        </div>

      </div>

    </div>
  );
}

export default Contact;
