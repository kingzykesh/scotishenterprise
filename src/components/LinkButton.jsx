"use client";

import { motion } from "framer-motion";

export default function LinkButton({ icon: Icon, text, link }) {
  return (
    <motion.a
      href={link}
      target="_blank"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center justify-center gap-3 w-full
      bg-white/5 backdrop-blur-md
      border border-white/10
      rounded-xl
      py-4
      text-lg font-medium
      transition-all duration-300
      hover:bg-yellow-400
      hover:text-black
      hover:border-yellow-400
      hover:shadow-[0_0_20px_rgba(250,204,21,0.6)]"
    >
      <Icon size={22} />
      {text}
    </motion.a>
  );
}