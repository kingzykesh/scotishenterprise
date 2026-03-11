"use client";

import { motion } from "framer-motion";
import LinkButton from "@/components/LinkButton";

import {
  Mail,
  Phone,
  Globe
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">

      <div className="max-w-md mx-auto w-full text-center">

      

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-2"
        >
          Scotish<span className="text-yellow-400"> Enterprise</span>
        </motion.h1>

        <p className="text-gray-400 mb-10">
         Building Enterprises. Delivering Excellence.
        </p>

        <div className="space-y-4">

          <LinkButton
            icon={Mail}
            text="Email Us"
            link="mailto:scotishenterprise@gmail.com"
          />

          <LinkButton
            icon={Phone}
            text="Call Us"
            link="tel:+2349115154797"
          />

          <LinkButton
            icon={Globe}
            text="Web Management Portal"
            link="https://uacpdms.ezirimkingdom.com.ng/"
          />

        </div>

        <p className="text-gray-500 text-sm mt-10">
          © 2026 ScotishEnterprise. All rights reserved.
        </p>

      </div>

    </main>
  );
}