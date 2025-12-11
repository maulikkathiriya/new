import React from "react";

function Aboute() {
  return (
    <div className="pt-20 px-6 md:px-16 bg-gray-50 min-h-screen">

      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          About Us
        </h1>
        <p className="text-gray-600 mt-3 text-lg">
          Learn more about our journey, mission, and what makes us unique.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* Image */}
        <div>
          <img
            src="https://tse4.mm.bing.net/th/id/OIP.gil24l2WWhLtXNP1TFBuDAAAAA?cb=ucfimg2&ucfimg=1&w=424&h=405&rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="Our Team"
            className="rounded-lg shadow-lg w-full object-cover"
          />
        </div>

        {/* Text Content */}
        <div>
          <h2 className="text-3xl font-semibold text-gray-900 mb-4">
            Who We Are
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem rem nostrum, unde, qui itaque nulla quisquam, maiores ducimus delectus dolorem ipsum necessitatibus quam ab magni alias mollitia tenetur nihil velit?
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            In antiquity, marketplaces and fairs were established to facilitate the exchange of goods and services. People would shop for goods at a regular market in nearby towns. However, the transient nature of stalls and stall-holders meant the consumers needed to make careful inspection of goods prior to purchase. In ancient Greece, the agora served as a marketplace where merchants kept stalls or shops to sell their goods
          </p>

          <h3 className="text-2xl font-semibold text-gray-800 mt-6 mb-3">
            Our Mission
          </h3>
          <p className="text-gray-700 leading-relaxed">
            Our mission is to bring premium quality products to customers at 
            affordable prices while maintaining exceptional service and fast delivery.
          </p>
        </div>

      </div>

      {/* Values Section */}
      <div className="max-w-5xl mx-auto mt-16">
        <h2 className="text-center text-3xl font-semibold text-gray-900 mb-10">
          Our Core Values
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Quality
            </h3>
            <p className="text-gray-700">
              We ensure every product meets high standards before reaching you.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Trust
            </h3>
            <p className="text-gray-700">
              Transparency and honesty are at the core of everything we do.
            </p>
          </div>

        
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Customer First
            </h3>
            <p className="text-gray-700">
              We focus on giving customers a seamless and enjoyable experience.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Aboute;
