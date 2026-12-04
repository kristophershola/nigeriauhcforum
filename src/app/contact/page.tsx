"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Phone, Mail } from "lucide-react";
import { EyebrowTag } from "@/components/EyebrowTag";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { SVG_SHAPES } from "@/lib/shapes";
import { ROTATE_20S, SPRING_SNAPPY, SPRING_SLOW } from "@/lib/motion";

export default function ContactPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("General inquiry");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      router.push("/thank-you");
    }, 250);
  }

  return (
    <div className="w-full overflow-x-clip bg-uhc-canvas">
      {/* Contact Intro & Cards */}
      <section className="relative w-full bg-uhc-canvas pt-[140px] md:pt-[168px] pb-24 px-6 md:px-10">
        <div className="max-w-[1280px] mx-auto relative">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-14">
            <EyebrowTag label="GET IN TOUCH" variant="teal" />
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={SPRING_SNAPPY}
              className="type-h2 text-uhc-charcoal editorial-indent text-[36px] md:text-[48px] leading-[1.08] max-w-[580px] md:text-right"
            >
              Let’s Talk About How We Can Work Together.
            </motion.h1>
          </div>

          {/* Rotating 4-petal teal flower accent at top-right of form card */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={ROTATE_20S}
            aria-hidden="true"
            className="hidden lg:block absolute top-[118px] right-[-18px] z-20 w-[62px] h-[62px] text-uhc-teal pointer-events-none [&_svg]:w-full [&_svg]:h-full [&_path]:fill-current"
            dangerouslySetInnerHTML={{ __html: SVG_SHAPES.flowerFourPetal }}
          />

          {/* 2-Column Contact Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left White Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={SPRING_SLOW}
              className="lg:col-span-5 bg-uhc-white flex flex-col justify-between overflow-hidden"
            >
              <div className="p-7 md:p-9 pb-5">
                <h3 className="type-h3 text-uhc-charcoal text-[34px] mb-3">
                  We’re here to help
                </h3>
                <p className="text-[15px] leading-[1.45] text-uhc-slate max-w-[340px]">
                  Have a question about tickets, sponsorship, or event details?
                  Our team is ready to assist you.
                </p>
              </div>

              <div className="w-full aspect-[16/10] overflow-hidden">
                <img
                  src="/images/siQ8G5FPoy4T0Z6VqAUGHGHpOc.png"
                  alt="Team of women gathered around a laptop, smiling together in a bright studio"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-7 md:p-9 flex flex-col divide-y divide-uhc-periwinkle">
                <div className="pb-5 flex items-start gap-4">
                  <Phone
                    className="w-5 h-5 text-uhc-deep-indigo mt-1 shrink-0"
                    strokeWidth={1.75}
                  />
                  <div>
                    <a
                      href="tel:+12025550147"
                      className="type-eyebrow text-[15px] text-uhc-charcoal hover:text-uhc-teal transition-colors block"
                    >
                      +1 202 555 0147
                    </a>
                    <p className="text-[13px] text-uhc-slate mt-0.5">
                      Mon–Fri, 8:30am – 6:00pm GMT
                    </p>
                  </div>
                </div>

                <div className="pt-5 flex items-start gap-4">
                  <Mail
                    className="w-5 h-5 text-uhc-deep-indigo mt-1 shrink-0"
                    strokeWidth={1.75}
                  />
                  <div>
                    <a
                      href="mailto:hello@feminist.com"
                      className="type-eyebrow text-[15px] text-uhc-charcoal hover:text-uhc-teal transition-colors block"
                    >
                      HELLO@FEMINIST.COM
                    </a>
                    <p className="text-[13px] text-uhc-slate mt-0.5">
                      We reply within 12 hours on business days
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right White Form Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_SLOW, delay: 0.1 }}
              className="lg:col-span-7 bg-uhc-white p-7 md:p-11 flex flex-col justify-between"
            >
              <form onSubmit={handleSubmit} className="flex flex-col gap-7">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="type-recoleta-label text-[15px] text-uhc-charcoal block mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border-b border-uhc-periwinkle focus:border-uhc-cobalt py-3 text-[15px] text-uhc-charcoal placeholder:text-uhc-slate/70 bg-transparent focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="type-recoleta-label text-[15px] text-uhc-charcoal block mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border-b border-uhc-periwinkle focus:border-uhc-cobalt py-3 text-[15px] text-uhc-charcoal placeholder:text-uhc-slate/70 bg-transparent focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-reason"
                    className="type-recoleta-label text-[15px] text-uhc-charcoal block mb-2"
                  >
                    Reason For Contacting
                  </label>
                  <select
                    id="contact-reason"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full border-b border-uhc-periwinkle focus:border-uhc-cobalt py-3 text-[15px] text-uhc-charcoal bg-transparent focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="General inquiry">General inquiry</option>
                    <option value="Programs">Programs</option>
                    <option value="Partnership">Partnership</option>
                    <option value="Events">Events</option>
                    <option value="Press">Press</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="type-recoleta-label text-[15px] text-uhc-charcoal block mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="w-full border-b border-uhc-periwinkle focus:border-uhc-cobalt py-3 text-[15px] text-uhc-charcoal placeholder:text-uhc-slate/70 bg-transparent focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div className="pt-2 flex flex-col items-center gap-4">
                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={SPRING_SNAPPY}
                    className="bg-uhc-sunburst hover:bg-uhc-buttercream text-uhc-charcoal px-10 py-4 type-recoleta-label text-[16px] font-medium cursor-pointer transition-colors disabled:opacity-60"
                  >
                    {submitting ? "Sending..." : "Send Message"}
                  </motion.button>
                  <p className="text-[13px] text-uhc-slate text-center">
                    We use the details you share to respond to your enquiry.
                  </p>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <TestimonialsSection />
    </div>
  );
}
