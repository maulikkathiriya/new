import React from "react";

function Blog() {
  return (
    <div className="pt-20 px-6 md:px-16 bg-gray-50 min-h-screen">

      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">  Latest Blog Posts </h1>
        <p className="text-gray-600 mt-3 text-lg">  Explore trending topics, tips, and insights. </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition duration-300">
          <img
            src="https://images.pexels.com/photos/3962285/pexels-photo-3962285.jpeg"
            alt="blog"
            className="w-full h-56 object-cover" />
          <div className="p-5">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Top Trending Fashion for 2025
            </h2>
            <p className="text-gray-700 mb-4">
              Discover what’s making waves in the fashion world this year.
            </p>
            <button className="text-blue-600 hover:text-blue-800 font-semibold">
              a Read More →
            </button>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition duration-300">
          <img
            src="https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg"
            alt="blog"
            className="w-full h-56 object-cover"
          />
          <div className="p-5">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              How to Choose the Best Shoes
            </h2>
            <p className="text-gray-700 mb-4">
              Comfort, quality, and style — here’s everything you should know.
            </p>
            <button className="text-blue-600 hover:text-blue-800 font-semibold">
              a Read More →
            </button>
          </div>
        </div>

        {/* Blog Card 3 */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition duration-300">
          <img
            src="https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg"
            alt="blog"
            className="w-full h-56 object-cover"
          />
          <div className="p-5">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Best Lifestyle Tips for a Healthy Mind
            </h2>
            <p className="text-gray-700 mb-4">
              Improve your daily routine with simple and effective habits.
            </p>
            <button className="text-blue-600 hover:text-blue-800 font-semibold">
              a Read More →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Blog;
