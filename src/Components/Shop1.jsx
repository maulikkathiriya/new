import React, { useContext } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { CartContext } from "./CartProvider";

function Shop1() {
  const { addToCart } = useContext(CartContext);

  const products = [
    { id: 1, name: "Men’s Sneakers", price: "$250.00", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff" },
    { id: 2, name: "Smart Watch", price: "$563.25", img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f" },
    { id: 3, name: "Headphones", price: "$896.95", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30" },
    { id: 4, name: "Converse Shoes", price: "$200.01", img: "https://converse.static.n7.io/media/catalog/product/1/0/10025962-a29-1.jpg" },
    { id: 5, name: "Converse Shoes", price: "$100.58", img: "https://tse2.mm.bing.net/th/id/OIP.6q8-1d6rvodTvwiWw4LewgHaHa?cb=ucfimg2&ucfimg=1&w=1000&h=1000&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 6, name: "Headphones", price: "$120.9", img: "https://m.media-amazon.com/images/I/61WFLydWqpL._SL1500_.jpg" },
    { id: 7, name: "Samsung launches Galaxy", price: "$150.77", img: "https://cdn.neowin.com/news/images/uploaded/2024/07/1720628215_samsung_galaxy_buds3_pro.jpg" },
    { id: 8, name: "22K Yellow Gold Bracelet", price: "$500.23", img: "https://i.etsystatic.com/12697690/r/il/a18c58/3369545749/il_fullxfull.3369545749_j5p2.jpg" },
  ];

  return (
    <div className="w-full py-10">
      <div className="flex justify-center items-center space-x-10 text-lg font-semibold text-gray-700 mb-6">
        <a className="hover:text-blue-600 transition duration-200 cursor-pointer">NEW ARRIVALS</a>
        <a className="hover:text-blue-600 transition duration-200 cursor-pointer">FEATURED PRODUCT</a>
        <a className="hover:text-blue-600 transition duration-200 cursor-pointer">SALE ITEM</a>
      </div>

      <div className="border-b border-gray-300 w-3/4 mx-auto"></div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-10 px-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg shadow hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 p-4"
          >
            <img
              src={product.img}
              alt={product.name}
              className="object-cover w-full h-64 rounded-md"
            />
            <div className="mt-4">
              <p className="text-lg font-semibold text-gray-800">{product.name}</p>
              <p className="text-blue-600 font-bold mt-1 text-xl">{product.price}</p>
            </div>
            <button
              onClick={() => addToCart(product)}
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition flex items-center justify-center space-x-2"
            >
              <FaShoppingCart />
              <span>Add to Cart</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shop1;
