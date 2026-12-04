"use client";

import React from "react";
import { motion } from "motion/react";
import { SPRING_SNAPPY } from "@/lib/motion";

const SECTIONS = [
  {
    id: "privacy-01",
    nav: "01 About This Policy",
    title: "01. About This Policy",
    body: "This page explains how [Organization name] handles personal information through this website. Replace the bracketed details and sample wording with a policy that reflects your organization’s actual activities.",
  },
  {
    id: "privacy-02",
    nav: "02 Information You Share",
    title: "02. Information You Share",
    body: "When you contact us, apply for a program or register for an event, you may provide your name, email address, organization and message. Specify any additional information collected by your forms or services here.",
  },
  {
    id: "privacy-03",
    nav: "03 How Information Is Used",
    title: "03. How Information Is Used",
    body: "Describe the purposes for which information is used, such as responding to enquiries, managing applications or registrations, and providing requested services. Add the applicable legal bases where required.",
  },
  {
    id: "privacy-04",
    nav: "04 Website Tools And Cookies",
    title: "04. Website Tools And Cookies",
    body: "List the hosting, analytics, embedded content and cookie tools used on the website. Explain what they collect and how visitors can manage their preferences. Remove this sample text once the actual tools are documented.",
  },
  {
    id: "privacy-05",
    nav: "05 Sharing And Service Providers",
    title: "05. Sharing And Service Providers",
    body: "Identify the service providers that process information for your organization and describe why it is shared. Include any relevant international transfers and safeguards.",
  },
  {
    id: "privacy-06",
    nav: "06 Retention And Security",
    title: "06. Retention And Security",
    body: "State how long each category of information is kept, or the criteria used to decide. Describe appropriate security practices without promising that any system is completely secure.",
  },
  {
    id: "privacy-07",
    nav: "07 Your Choices And Requests",
    title: "07. Your Choices And Requests",
    body: "Explain the choices and rights available under the laws that apply to your organization. Include how a visitor can make a request, withdraw consent where relevant, or contact the appropriate regulator.",
  },
  {
    id: "privacy-08",
    nav: "08 Contact And Updates",
    title: "08. Contact And Updates",
    body: "For privacy enquiries, contact [Privacy contact email]. Organization: [Legal name and address]. Last updated: [Date]. Explain how changes to this policy will be communicated.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full overflow-x-clip">
      {/* Header */}
      <section className="w-full bg-uhc-white pt-[140px] md:pt-[168px] pb-16 px-6 md:px-10">
        <div className="max-w-[1200px] mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING_SNAPPY}
            className="type-h2 text-uhc-charcoal text-[40px] md:text-[52px] mb-4"
          >
            Privacy Policy
          </motion.h1>
          <p className="type-body text-uhc-slate mb-6">
            How personal information is handled on this website.
          </p>
          <div className="inline-block bg-uhc-deep-indigo text-uhc-canvas px-5 py-3 text-[13px] font-medium uppercase tracking-[0.04em]">
            Template policy • Replace with your organization’s approved privacy
            notice before publishing.
          </div>
        </div>
      </section>

      {/* Content + Sticky Anchor Index */}
      <section className="w-full bg-uhc-canvas py-20 px-6 md:px-10">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky On This Page Nav */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[100px]">
            <h4 className="type-h4 text-uhc-charcoal text-[22px] mb-5">
              On This Page
            </h4>
            <nav aria-label="Privacy policy sections">
              <ul className="flex flex-col gap-3">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="text-[15px] text-uhc-slate hover:text-uhc-deep-indigo transition-colors"
                    >
                      {s.nav}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Policy Sections */}
          <div className="lg:col-span-8 flex flex-col">
            {SECTIONS.map((s, idx) => (
              <article
                key={s.id}
                id={s.id}
                className={`scroll-mt-[110px] py-8 ${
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
        </div>
      </section>
    </div>
  );
}
