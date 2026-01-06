import React from 'react';

const NewsLetter = () => {
  return (
    <div className="bg-white px-6 py-10 rounded-lg shadow-md w-full max-w-3xl mx-auto mt-16">
      <div className="flex flex-col items-center justify-center text-center space-y-4">
        <h1 className="md:text-4xl text-2xl font-semibold ">
          Never Miss a Deal!
        </h1>
        <p className="md:text-lg text-gray-600">
          Subscribe to get the latest offers, new arrivals, and exclusive discounts
        </p>

        <form className="flex flex-col sm:flex-row items-center w-full gap-4 mt-4">
          <input
            className="border border-primary rounded-md h-12 w-full px-4 outline-none text-gray-800 placeholder:text-gray-500"
            type="email"
            placeholder="Enter your email id"
            required
          />
          <button
            type="submit"
            className="bg-primary hover:bg-primary-dull text-lg text-white px-6 h-12 rounded-md transition-all w-full sm:w-auto"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
};

export default NewsLetter;

