import React from "react";

const NewsLetter = () => {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-2 mt-24 pb-14">
      <h1 className="md:text-4xl text-2xl font-semibold text-gray-800">
        Never Miss a Deal!
      </h1>
      <p className="md:text-lg text-gray-500 pb-8">
        Subscribe to get the latest offers, new arrivals, and exclusive discounts
      </p>

      <form className="flex items-center justify-between max-w-2xl w-full md:h-13 h-12 bg-gray-100 p-2 rounded-lg shadow-lg">
        <input
          className="border border-gray-100 rounded-md h-full border-r-0 outline-none w-full rounded-r-none px-3 text-gray-700 bg-white focus:ring-2 focus:ring-primary focus:border-primary"
          type="text"
          placeholder="Enter your email address"
          required
        />
        <button
          type="submit"
          className="md:px-12 px-8 h-full text-gray-100 bg-gradient-to-r from-green-500 to-emerald-600 hover:opacity-90 transition-all cursor-pointer rounded-md rounded-l-none font-medium"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
};

export default NewsLetter;
