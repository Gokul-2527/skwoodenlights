import React from "react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#fafafa] py-6 px-2 md:px-4">
      <div className="max-w-6xl mx-auto bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden">
        {/* Header */}
        <div className="bg-[#3d130a] p-8 md:p-10 text-white">
          <h1 className="text-3xl font-light tracking-wide">Privacy Policy</h1>
          <p className="text-slate-200 mt-2 text-sm uppercase tracking-widest">
            SK Wooden Lights
          </p>
        </div>

        {/* Content */}
        <div className="p-4 md:p-10 space-y-12 text-gray-700">
          {/* How We Use Your Information */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">
              How We Use Your Information
            </h2>
            <p className="leading-relaxed">
              When you make a purchase from <strong>SK Wooden Lights</strong>,
              we collect personal information such as your name, address, and
              email address to process and fulfill your order.
            </p>
            <p className="leading-relaxed">
              When you browse our store, we automatically receive certain
              technical information about your device, browser, and operating
              system. This helps us improve your overall shopping experience.
            </p>
          </section>

          {/* Email Communication */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Email Communication (If Applicable)
            </h2>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-5">
              <p className="leading-relaxed">
                With your consent, we may send you emails about our products,
                new launches, special offers, and important updates related to
                SK Wooden Lights.
              </p>
            </div>
          </section>

          {/* Consent */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">
              How Do You Give Consent?
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                When you provide personal information to complete a transaction,
                verify payment details, place an order, arrange delivery, or
                return a product, we consider this as your consent to collect
                and use that information for those specific purposes only.
              </li>
              <li>
                If we request your personal information for secondary purposes,
                such as marketing, we will either ask for your explicit consent
                or provide you with the option to decline.
              </li>
            </ul>
          </section>

          {/* Withdraw Consent */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">
              How Can You Withdraw Your Consent?
            </h2>
            <div className="p-6 bg-[#a65e006f] border-l-4 border-[#a65f00] rounded-r-lg">
              <p className="text-[#714001] leading-relaxed">
                If you change your mind after opting in, you may withdraw your
                consent for us to contact you or for the continued collection,
                use, or disclosure of your information at any time.
              </p>
            </div>
          </section>

          {/* Contact Information */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Contact Information
            </h2>
            <p className="leading-relaxed">
              To withdraw your consent or for any privacy-related concerns,
              please contact us at:
            </p>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 space-y-2 text-sm">
              <p className="font-medium text-gray-900">
                Email: support@sklights.com
              </p>
              <p>Kala Industries</p>
              <p>Udayagiri Colony</p>
              <p>Kanjikode (P.O)</p>
              <p>Palakkad (DT)</p>
              <p>Kerala, India</p>
            </div>
          </section>

          {/* Footer */}
          <div className="pt-8 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-500">
              © 2026 SK Wooden Lights. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
