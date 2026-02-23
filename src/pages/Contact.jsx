import React, { useState } from "react";

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: "", type: "success" });
    }, 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    const userSubject = formData.get("user_subject");
    const originalMessage = formData.get("message");
    formData.set("message", `Subject: ${userSubject}\n\n${originalMessage}`);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        showToast("Message sent successfully!", "success");
        e.target.reset();
      } else {
        showToast("Failed to send message", "error");
      }
    } catch (error) {
      showToast("Something went wrong", "error");
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <div className="lg:min-h-screen bg-linear-to-br from-orange-50 via-white to-orange-100 relative ">

      {/* Toast */}
      {toast.show && (
        <div className="fixed top-6 right-6 z-50">
          <div
            className={`px-6 py-4 rounded-xl border backdrop-blur-xl shadow-lg
              ${
                toast.type === "success"
                  ? "bg-white/80 border-green-500 text-green-500"
                  : "bg-white/80 border-red-500 text-red-500"
              }`}
          >
            <p className="font-semibold">
              {toast.type === "success" ? "✅ Success" : "❌ Error"}
            </p>
            <p className="text-sm mt-1 text-gray-900">
              {toast.message}
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <section className="py-20 md:py-40 lg:py-20  text-center mt-4">
        <h1 className="text-3xl md:text-7xl font-bold mb-4 text-gray-800">
          Get in Touch
        </h1>
        <p className="text-lg md:text-3xl text-gray-900">
          We'd love to hear from you. Let's discuss your project!
        </p>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-4  pb-20 md:py-10 lg:py-10 md:py-14">
        <div className="bg-white/80 backdrop-blur-xl border border-gray-900 rounded-3xl p-6 md:p-12">

          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-gray-900">
            Send us a Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">

            <input
              type="hidden"
              name="access_key"
              value="fccc30c7-86bb-4fa7-bf57-dc9063e59f11"
            />
            <input type="hidden" name="from_name" value="Gahraaiyan Digital Website" />
            <input type="hidden" name="subject" value="New Contact Form Submission" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                name="name"
                placeholder="Your Name *"
                required
                className="w-full px-4 py-3 bg-white border border-gray-900 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email *"
                required
                className="w-full px-4 py-3 bg-white border border-gray-900 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="tel"
                name="phone"
                placeholder="Your Phone"
                required
                className="w-full px-4 py-3 bg-white border border-gray-900 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
              />
              <input
                type="text"
                name="user_subject"
                placeholder="Subject *"
                className="w-full px-4 py-3 bg-white border border-gray-900 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
              />
            </div>

            <textarea
              name="message"
              rows="6"
              placeholder="Your Message *"
              required
              className="w-full px-4 py-3 bg-white border border-gray-900 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-200 resize-none"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-linear-to-r from-[#f16319] via-[#be5e2d] to-[#2f4857]
                         text-white font-semibold px-6 py-4 rounded-lg
                         hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;