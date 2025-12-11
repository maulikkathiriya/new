import React from 'react'

function Section() {
  return (
    <div className="pt-16">
      <section>
        <div className="relative overflow-hidden h-screen w-full ">
          <img
            src="https://www.brainvire.com/wp/wp-content/uploads/2015/02/CS_background_Shopper-Stop.jpg"
            alt="background img"
            className="object-cover w-full h-full "
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-start px-10">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Shop the Latest Product
            </h1>
            <p className="text-white text-lg md:text-xl max-w-xl mb-6">
              Discover premium collections with exclusive offers made just for you.
            </p>
            <button className="bg-blue-600 text-white px-6 py-3 text-lg rounded shadow hover:bg-blue-700 transition">
              <a href="/shop">Start Shopping</a>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Section
