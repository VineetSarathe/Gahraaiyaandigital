import React from "react";

const Privacy = () => {
  return (
    <div className="bg-linear-to-br from-orange-50 via-white to-orange-100 min-h-screen">
      {/* Header */}
      <section className="py-24 md:py-32 text-center px-4">
        <h1 className="text-3xl md:text-6xl font-extrabold text-gray-800 mb-4">
          Privacy Policy
        </h1>
        <p className="max-w-3xl mx-auto text-gray-700 text-base md:text-lg leading-relaxed">
          Your privacy matters to us. This page simply explains how we handle
          your information when you connect with Gahraaiyan Digital.
        </p>
      </section>

      {/* Content */}
      <section className="max-w-5xl mx-auto px-4 pb-24 -mt-15">
        <div className="bg-white/80 backdrop-blur-xl border border-orange-500 rounded-3xl p-6 md:p-12 space-y-10">
          {/* Intro */}
          <p className="text-gray-800 leading-relaxed">
            At <strong>Gahraaiyan Digital</strong>, we truly value your trust.
            This Privacy Policy explains, in a clear and friendly way, how your
            information is handled when you visit{" "}
            <strong>https://gahraaiyandigital.com</strong> or reach out to us.
          </p>

          {/* 1 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              1. Information We Collect
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We only collect information that you voluntarily share with us
              through our contact form, such as:
            </p>
            <ul className="list-disc pl-6 mt-3 space-y-1 text-gray-700">
              <li>Your name</li>
              <li>Email address</li>
              <li>Phone number (optional)</li>
              <li>Your message or inquiry</li>
            </ul>
          </div>

          {/* 2 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              2. How We Use Your Information
            </h2>
            <p className="text-gray-700 leading-relaxed">
              The information you share with us is used only to respond to your
              inquiries and communicate with you about our services. We do not
              sell, rent, or share your personal details with third parties for
              marketing purposes.
            </p>
          </div>

          {/* 3 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              3. Contact Form & Web3Forms
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Our contact form is powered by <strong>Web3Forms</strong>, a secure
              third-party service that helps deliver your message to us via
              email. We do not store or misuse your information, and it is never
              shared for promotional or advertising use.
            </p>
          </div>

          {/* 4 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              4. Cookies & Website Analytics
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We do not use cookies for advertising or tracking you across the
              internet. Basic analytics may be used only to understand how our
              website performs and to improve your browsing experience.
            </p>
          </div>

          {/* 5 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              5. Data Security
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We take reasonable steps to keep your information safe and secure.
              While no online system can be 100% perfect, protecting your data
              is important to us.
            </p>
          </div>

          {/* 6 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              6. External Links
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Our website may include links to external websites or social media
              platforms. Please note that we are not responsible for the privacy
              practices of those third-party sites.
            </p>
          </div>

          {/* 7 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              7. Updates to This Policy
            </h2>
            <p className="text-gray-700 leading-relaxed">
              We may update this Privacy Policy occasionally to reflect changes
              in our practices. Any updates will be posted on this page.
            </p>
          </div>

          {/* 8 */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              8. Contact Us
            </h2>
            <p className="text-gray-700 leading-relaxed">
              If you ever have questions or concerns about this Privacy Policy,
              feel free to reach out to us:
            </p>
            <p className="mt-3 text-gray-800">
              <strong>Gahraaiyan Digital</strong>
              <br />
              Email:{" "}
              <a
                href="mailto:contact@gahraaiyan.com"
                className="text-orange-500 hover:underline"
              >
                contact@gahraaiyan.com
              </a>
              <br />
              Location: Bhopal, India
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;
