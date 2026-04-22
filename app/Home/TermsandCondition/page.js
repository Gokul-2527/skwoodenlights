import React from "react";

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-[#fafafa] py-6 px-2 md:px-4">
      <div className="max-w-6xl mx-auto bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden">
        {/* Header */}
        <div className="bg-[#3d130a] p-8 md:p-10 text-white">
          <h1 className="text-3xl font-light tracking-wide">
            Terms of Service
          </h1>
          <p className="text-yellow-500 mt-2 text-sm uppercase tracking-widest">
            SK Wooden Lights
          </p>
        </div>

        {/* Content */}
        <div className="p-4 md:p-10 space-y-10 text-gray-700">
          {/* Overview */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">Overview</h2>
            <p className="leading-relaxed">
              This website is owned and operated by <strong>SK Wooden Lights</strong>.
              By accessing this website, including all information, tools, and
              services available on it, you agree to comply with and be bound by
              the terms, conditions, policies, and notices stated here.
            </p>
            <p className="leading-relaxed">
              By visiting our website and/or purchasing products from us, you
              engage in our “Service” and agree to be governed by these Terms of
              Service (“Terms”), including any additional terms, conditions, or
              policies referenced herein.
            </p>
            <p className="leading-relaxed">
              Please review these Terms carefully. If you do not agree to all the
              terms and conditions, you may not access the website or use our
              services.
            </p>
          </section>

          {/* Store Terms */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">Store Terms</h2>
            <div className="space-y-2">
              <p>
                You confirm that you are at least the age of majority in your
                place of residence or have provided consent for minor dependents
                to use this website.
              </p>
              <p>
                You agree not to use our products or services for any unlawful or
                unauthorized purpose or violate any applicable laws.
              </p>
              <p className="font-medium text-red-600">
                Any violation of these Terms will result in immediate termination
                of services.
              </p>
            </div>
          </section>

          {/* Conditions in General */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">
              Conditions in General
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                We reserve the right to refuse service to anyone, at any time,
                for any reason.
              </li>
              <li>
                Content submitted (excluding payment data) may be transferred
                over various networks without encryption.
              </li>
              <li>
                Payment information is always encrypted during transmission.
              </li>
              <li>
                You may not reproduce, duplicate, sell, or exploit any part of
                the Service without written permission.
              </li>
            </ul>
          </section>

          {/* Information Integrity */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">
              Information Integrity
            </h2>
            <p className="leading-relaxed">
              We do not guarantee that the information provided on this website
              is accurate, complete, or current. The content is for general
              informational purposes only.
            </p>
          </section>

          {/* Changes to Services & Pricing */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">
              Changes to Services and Pricing
            </h2>
            <p>
              Prices for our products may change without prior notice.
            </p>
            <p>
              We reserve the right to modify, suspend, or discontinue the
              Service at any time without notice and shall not be liable for
              such changes.
            </p>
          </section>

          {/* Products & Services */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">
              Products and Services
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>
                Certain products may be available exclusively online and in
                limited quantities.
              </li>
              <li>
                Product images and colors may vary depending on device display.
              </li>
              <li>
                We reserve the right to limit or discontinue any product or
                service at our discretion.
              </li>
            </ul>
          </section>

          {/* Governing Law */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">
              Governing Law
            </h2>
            <p className="leading-relaxed">
              These Terms shall be governed by the laws of India, with exclusive
              jurisdiction in the courts of <strong>Palakkad, Kerala</strong>.
            </p>
          </section>

          {/* Changes to Terms */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-gray-900">
              Changes to Terms of Service
            </h2>
            <p>
              You may review the most current version of these Terms at any time
              on this page. Continued use of the website constitutes acceptance
              of any changes.
            </p>
          </section>

          {/* Contact */}
          <section className="border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              Last updated: January 2026
            </p>
            <div className="px-6 py-2 bg-[#a65f00] text-white text-sm rounded-full">
              support@sklights.com
            </div>
          </section>

          {/* Footer */}
          <div className="text-center pt-6">
            <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em]">
              © 2026 SK Wooden Lights. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
