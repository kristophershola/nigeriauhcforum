"use client";

import React from "react";
import { motion } from "motion/react";
import { SPRING_SNAPPY } from "@/lib/motion";

const SECTIONS = [
  {
    title: "01. Using This Website",
    body: "These terms apply to the website operated by [Organization name]. Replace this sample wording with terms appropriate to your services and jurisdiction. By using the website, visitors should be able to understand the conditions that apply.",
  },
  {
    title: "02. Programs And Events",
    body: "Information on programs and events is provided to help visitors explore available opportunities. Add the specific eligibility, application, registration, attendance and cancellation conditions that apply to your organization.",
  },
  {
    title: "03. Payments And Contributions",
    body: "If you accept payments or donations, describe the payment process, fees, refund rules and any restrictions. Remove this section if the website does not accept payments or contributions.",
  },
  {
    title: "04. Content And Intellectual Property",
    body: "Identify who owns or licenses the website’s content and explain permitted use. Include any restrictions on reproducing photographs, logos, written material or other protected content.",
  },
  {
    title: "05. Responsible Use And External Links",
    body: "Describe acceptable use of the website. Explain the role of links to third-party websites and any services operated independently of your organization.",
  },
  {
    title: "06. Availability And Responsibility",
    body: "Explain how website availability, information accuracy and responsibility are addressed under applicable law. Have any exclusions or limitations reviewed for your organization before using them.",
  },
  {
    title: "07. Applicable Law And Contact",
    body: "Governing law: [Jurisdiction]. Organization: [Legal name and address]. Contact: [Contact email]. Last updated: [Date]. Add the appropriate process for questions, complaints and disputes.",
  },
];

export default function TermsAndConditionsPage() {
  return (
    <div className="w-full overflow-x-clip">
      {/* Header */}
      <section className="w-full bg-uhc-white pt-[140px] md:pt-[168px] pb-16 px-6 md:px-10">
        <div className="max-w-[1000px] mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING_SNAPPY}
            className="type-h2 text-uhc-charcoal text-[40px] md:text-[52px] mb-4"
          >
            Terms &amp; Conditions
          </motion.h1>
          <p className="type-body text-uhc-slate mb-6">
            The conditions for using this website and its services.
          </p>
          <div className="inline-block bg-uhc-deep-indigo text-uhc-canvas px-5 py-3 text-[13px] font-medium uppercase tracking-[0.04em]">
            Template terms • Replace with terms approved for your organization
            before publishing.
          </div>
        </div>
      </section>

      {/* Sections */}
      <section className="w-full bg-uhc-canvas py-20 px-6 md:px-10">
        <div className="max-w-[1000px] mx-auto flex flex-col">
          {SECTIONS.map((s, idx) => (
            <article
              key={s.title}
              className={`py-8 ${
                idx !== 0
                  ? "border-t-2 border-dotted border-uhc-periwinkle"
                  : "pt-0"
              }`}
            >
              <h2 className="type-h4 text-uhc-charcoal text-[24px] mb-3">
                {s.title}
              </h2>
              <p className="type-body text-uhc-slate text-[16px] leading-[1.6]">
                {s.body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
