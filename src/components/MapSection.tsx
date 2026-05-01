import { motion } from "framer-motion";

export default function MapSection() {
  return (
    <section className="py-16 px-4 bg-white text-center">

      {/* TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="heading-font text-3xl text-blue-700 tracking-wide mb-8"
      >
        Visit KM Gurukulam
      </motion.h2>

      {/* CARD */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md mx-auto bg-[#f9fafb] rounded-2xl shadow-sm p-6"
      >

        {/* SCHOOL NAME */}
        <h3 className="heading-font text-xl text-gray-800 mb-2">
          KM Gurukulam
        </h3>

        {/* ADDRESS */}
        <p className="text-sm text-gray-600 mb-5 leading-loose">
          11, Rathna Nagar 1st St, <br />
          Ganapathy Colony, Royapettah, <br />
          Chennai, Tamil Nadu 600014
        </p>

        {/* MAP */}
        <div className="w-full h-56 rounded-xl overflow-hidden mb-5">
          <iframe
            src="https://www.google.com/maps?q=11,Rathna+Nagar+1st+St,Royapettah,Chennai&output=embed"
            width="100%"
            height="100%"
            loading="lazy"
          />
        </div>

        {/* BUTTON */}
        <a
          href="https://maps.app.goo.gl/yRSRgupns4rxDvY26"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-full text-sm font-medium tracking-wide hover:bg-blue-700 transition"
        >
          📍 Open in Maps
        </a>

      </motion.div>

      {/* WEBSITE CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mt-10 text-center"
      >

        <p className="heading-font text-xl text-gray-800 mb-2">
          Know more about KM Gurukulam
        </p>

        <p className="text-sm text-gray-500 mb-4">
          Explore our programs, activities and learning approach ✨
        </p>

        <a
          href="https://kmgurukulam.in/"   // 🔁 replace with KM Gurukulam website if available
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block border border-blue-600 text-blue-600 px-6 py-2 rounded-full text-sm font-medium tracking-wide hover:bg-blue-600 hover:text-white transition"
        >
          🌐 Visit Website
        </a>

      </motion.div>

    </section>
  );
}