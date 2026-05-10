import React from 'react';
import { Link } from 'react-router-dom';

const Cancel = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-xl shadow-orange-100/50 px-10 py-12 max-w-md w-full text-center border border-gray-100">

        {/* Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-full shadow-lg mb-6">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>

        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Payment Cancelled</h1>
        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
          Your payment was not completed. No charges were made to your account.
          You can try again whenever you're ready.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            to="/"
            id="back-to-shop-cancel-btn"
            className="flex-1 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-semibold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cancel;
