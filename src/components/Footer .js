import React from "react";

const Footer = () => {
  return (
    <footer className="max-w-6xl mx-auto text-xs bg-gray-100 text-[#6e6e73] mt-6 ">
      <div className=" px-4 py-4">
        <p>
          ◊Instant cashback is available with the purchase of an{" "}
          <span className="underline cursor-pointer">eligible product</span>{" "}
          with qualifying American Express, Axis Bank and ICICI Bank cards only.
          Minimum transaction value of ₹10001 applies.
          <span className="underline cursor-pointer"> Click here</span> to see
          instant cashback amounts and eligible devices. Instant cashback is
          available for up to two orders per rolling 90-day period with an
          eligible card. Card eligibility is subject to terms and conditions
          between you and your card issuer. Total transaction value is
          calculated after any trade-in credit or eligible discount is applied.
          Any subsequent order adjustment(s) or cancellation(s) may result in
          instant cashback being recalculated, and any refund may be adjusted to
          account for instant cashback clawback; this may result in no refund
          being made to you. Offer may be revised or withdrawn at any time
          without any prior notice.
          <span className="underline cursor-pointer">
            {" "}
            Additional terms apply.
          </span>{" "}
          Instant cashback is not available to business customers and cannot be
          combined with Apple Store for Education or Corporate Employee Purchase
          Plan pricing. Multiple separate orders cannot be combined for instant
          cashback.
        </p>

        <p>
          ‡No Cost EMI is available with the purchase of an{" "}
          <span className="underline cursor-pointer">eligible product </span>
          made using qualifying cards on 3- or 6-month tenures from most leading
          card issuers. Monthly pricing is rounded to the nearest rupee. Exact
          pricing will be provided by your card issuer, subject to your card
          issuer’s terms and conditions. Minimum order spend applies as per your
          card issuer’s threshold. No Cost EMI is not available to business
          customers and cannot be combined with Apple Store for Education or
          Corporate Employee Purchase Plan pricing. Card eligibility is subject
          to terms and conditions between you and your card issuer. Offer may be
          revised or withdrawn at any time without any prior notice.
          <span className="underline cursor-pointer"> Terms apply.</span>
        </p>
        <p>
          1. Testing conducted by Apple in July 2025 using AirPods Pro 3 paired
          with iPhone 16 with pre-release AirPods firmware and iOS 26. Noise
          reduction was tested in accordance with IEC 60268-24. Comparison made
          against the best-selling wireless in-ear headphones commercially
          available at the time of testing. Performance depends on device
          settings, environment and many other factors.
        </p>
        <p>A subscription is required for Apple TV+.</p>
        <p>
          Features are subject to change. Some features, applications and
          services may not be available in all regions or all languages.
        </p>
        <div className="border-t border-gray-300 mt-4"></div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-10  md:grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
        <div>
          <h3 className="text-black font-medium mb-3">Shop and Learn</h3>
          <div className="border-t border-gray-300 md:hidden"></div>
          <ul className="space-y-2 hidden md:block">
            <li>Store</li>
            <li>Mac</li>
            <li>iPad</li>
            <li>iPhone</li>
            <li>Watch</li>
            <li>AirPods</li>
            <li>TV & Home</li>
            <li>AirTag</li>
            <li>Accessories</li>
            <li>Gift Cards</li>
          </ul>
          <h3 className="text-black font-medium mb-3 md:mt-5">Apple Wallet</h3>
          <div className="border-t border-gray-300 md:hidden "></div>
          <ul className="space-y-2 hidden md:block">
            <li>Wallet</li>
          </ul>
        </div>
        <div>
          <h3 className="text-black font-medium mb-3">Account</h3>
          <div className="border-t border-gray-300 md:hidden"></div>
          <ul className="space-y-2 hidden md:block">
            <li>Manage Your Apple Account</li>
            <li>Apple Store Account</li>
            <li>iCloud.com</li>
          </ul>
          <h3 className="text-black font-medium mb-3 md:mt-5">Entertainment</h3>
          <div className="border-t border-gray-300 md:hidden"></div>
          <ul className="space-y-2 hidden md:block">
            <li>Apple One</li>
            <li>Apple TV+</li>
            <li>Apple Music</li>
            <li>Apple Arcade</li>
            <li>Apple Podcasts</li>
            <li>Apple Books</li>
            <li>App Store</li>
          </ul>
        </div>
        <div>
          <h3 className="text-black font-medium mb-3">Apple Store</h3>
          <div className="border-t border-gray-300 md:hidden"></div>
          <ul className="space-y-2 hidden md:block">
            <li>Find a Store</li>
            <li>Genius Bar</li>
            <li>Today at Apple</li>
            <li>Group Reservations</li>
            <li>Apple Camp</li>
            <li>Apple Trade In</li>
            <li>Ways to Buy</li>
            <li>Recycling Programme</li>
            <li>Order Status</li>
            <li>Shopping Help</li>
          </ul>
        </div>
        <div>
          <h3 className="text-black font-medium mb-3">For Business</h3>
          <div className="border-t border-gray-300 md:hidden"></div>
          <ul className="space-y-2 hidden md:block">
            <li>Apple and Business</li>
            <li>Shop for Business</li>
          </ul>
          <h3 className="text-black font-medium mb-3 md:mt-5">For Education</h3>
          <div className="border-t border-gray-300 md:hidden"></div>
          <ul className="space-y-2 hidden md:block">
            <li>Apple and Education</li>
            <li>Shop for Education</li>
            <li>Shop for University</li>
          </ul>
          <h3 className="text-black font-medium mb-3 md:mt-5">For Healthcare</h3>
          <div className="border-t border-gray-300 md:hidden"></div>
          <ul className="space-y-2 hidden md:block">
            <li>Apple and Healthcare</li>
          </ul>
          <h3 className="text-black font-medium mb-3 md:mt-5 ">For Government</h3>
          <div className="border-t border-gray-300 md:hidden"></div>
          <ul className="space-y-2 hidden md:block">
            <li>Apple and Government</li>
          </ul>
        </div>
        <div>
          <h3 className="text-black font-medium mb-3">Apple Values</h3>
          <div className="border-t border-gray-300 md:hidden"></div>
          <ul className="space-y-2 hidden md:block">
            <li>Accessibility</li>
            <li>Education</li>
            <li>Environment</li>
            <li>Privacy</li>
            <li>Supply Chain Innovation</li>
          </ul>
          <h3 className="text-black font-medium mb-3 md:mt-5 ">About Apple</h3>
          <div className="border-t border-gray-300 md:hidden"></div>
          <ul className="space-y-2 hidden md:block">
            <li>Newsroom</li>
            <li>Apple Leadership</li>
            <li>Career Opportunities</li>
            <li>Investors</li>
            <li>Ethics & Compliance</li>
            <li>Events</li>
            <li>Contact Apple</li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6 space-y-4">
        <p>
          More ways to shop:{" "}
          <span className="text-blue-500 underline cursor-pointer">
            Find an Apple Store
          </span>{" "}
          or
          <span className="text-blue-500 underline cursor-pointer">
            {" "}
            other retailer
          </span>{" "}
          near you. Or call
          <span className="text-blue-500 underline cursor-pointer">
            {" "}
            000800 040 1966
          </span>
        </p>
        <div className="border-t border-gray-300"></div>
        <div className="flex justify-around">
          <p>Copyright © 2025 Apple Inc. All rights reserved.</p>
          <ul className="flex space-x-3">
            <li className="hover:underline cursor-pointer">Privacy Policy |</li>
            <li className="hover:underline cursor-pointer">Terms of Use |</li>
            <li className="hover:underline cursor-pointer">Sales Policy |</li>
            <li className="hover:underline cursor-pointer">Legal |</li>
            <li className="hover:underline cursor-pointer">Site Map |</li>
          </ul>
          <p className="hidden md:block">India</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
