import React from 'react';

const Footer = () => {
  return (
    <div className="bg-green-50 text-white pt-12">
      <div className="container mx-auto px-4 sm:px-6 md:px-50">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-black text-left">

          <div>
            <h3 className="text-xl font-semibold mb-4">Life Etc.</h3>
            <div className="space-y-2">
              <p>Shop</p>
              <p>Gift Card</p>
              <p>About</p>
              <p>Journal</p>
              <p>Contact</p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Support</h3>
            <div className="space-y-2">
              <p>FAQ</p>
              <p>Shipping & Returns</p>
              <p>Store Policy</p>
              <p>Payments</p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Contact</h3>
            <div className="space-y-2">
              <p>info@my-domain.com</p>
              <p>500 Terry Francine Street</p>
              <p>San Francisco, CA 94158</p>
              <p>Tel: 123-456-7890</p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Sign Up. Stay Stylish.</h3>

            <div className="space-y-4">
              <div>
                <p className="text-sm mb-1">Email *</p>
                <input
                  type="email"
                  className="w-full px-3 py-2 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:border-gray-400"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-start gap-2 text-md">
                <input type="checkbox" className="mt-1 scale-125" />
                <p>Yes, subscribe me to your newsletter. *</p>
              </div>

              <button className="w-full bg-white text-black py-2 rounded-md font-semibold hover:bg-gray-200 transition">
                Subscribe Now
              </button>
            </div>
          </div>

        </div>

      </div>

      <p className="text-center mt-10 text-sm text-black bg-white py-4 px-4 sm:px-6 md:px-50">
        © 2035 by Life Etc. Powered and secured by Wix
      </p>
    </div>
  );
};

export default Footer;
