"use client"
import { motion, AnimatePresence } from "framer-motion"

export default function Page({
    params,
}: {
    params: { person: string };
}) {
    const { person } = params
    return (<div>
        <AnimatePresence>
        {!false && (
          <motion.section
            className="fixed inset-0 z-50 flex flex-col items-center justify-center text-center bg-cover bg-center"
            style={{ backgroundImage: "url('/tutu.webp')" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }} 
          >
            {/* Konten utama */}
            <div
              className="relative z-10 space-y-4 sm:space-y-6 text-white px-4"
              data-aos="fade-up"
            >
              {/* Salam pembuka */}
              <p className="text-base sm:text-lg">Dear,</p>
              <h2 className="text-xl sm:text-2xl font-bold">{person}</h2>
              <p className="text-xs sm:text-sm">You Are Invited!</p>

              {/* Nama mempelai */}
              <h1 className="text-accent text-3xl sm:text-4xl md:text-5xl font-playfair">
                San &amp; Giang
              </h1>

              {/* Tombol buka undangan */}
              <button
        
                className="mt-4 sm:mt-6 bg-white text-black px-5 sm:px-6 py-2 sm:py-3 rounded-lg shadow hover:bg-gray-200 transition flex items-center justify-center gap-2 leading-none"
              >
                {/* <FaEnvelope className="text-lg" /> */}
                <span className="inline-block">Open Invitation</span>
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>)
}