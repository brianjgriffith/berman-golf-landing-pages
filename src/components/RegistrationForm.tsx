"use client";

import Script from "next/script";
import { Workshop } from "@/config/workshops";

interface RegistrationFormProps {
  workshops: Workshop[];
  /** Evergreen mode (config/evergreen.ts): "watch now" instead of a live date. */
  evergreen?: boolean;
}

export default function RegistrationForm({ workshops, evergreen = false }: RegistrationFormProps) {

  return (
    <section id="register" className="py-20 bg-gradient-to-br from-[#0f4c81] via-[#1565c0] to-[#1e88e5]">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            {evergreen ? "Watch The Free Class Now" : "Reserve Your Free Spot"}
          </h2>
          <p className="text-white/80 text-lg">
            {evergreen
              ? "Tell us where to send it, and the class opens on the next page"
              : "Limited spots available — register now"}
          </p>
        </div>

        <div className={`grid gap-8 ${workshops.length > 1 ? "md:grid-cols-2" : "max-w-2xl mx-auto"}`}>
          {workshops.map((workshop, index) => (
            <div key={index} id={`register-${index}`} className="scroll-mt-24">
              <div className="bg-white rounded-2xl p-8 md:p-10 shadow-xl h-full">
                {/* Form Header */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                    {evergreen ? "Free Class · Watch Today" : workshop.date}
                  </h3>
                  <p className="text-gray-600 mb-3">
                    {evergreen ? (
                      <>About an hour · <strong>bring a club</strong></>
                    ) : (
                      <>at <strong>{workshop.time}</strong></>
                    )}
                  </p>
                </div>

                {/* GHL Embedded Form (or a holding panel until the form exists) */}
                {!workshop.form.formId ? (
                  <div className="w-full rounded-xl bg-gray-50 border-2 border-dashed border-gray-300 p-8 text-center">
                    <p className="text-xl font-bold text-gray-900 mb-2">
                      {evergreen ? "The class is being uploaded" : "Registration opens shortly"}
                    </p>
                    <p className="text-gray-600">
                      Check back in a little while, or email{" "}
                      <a href="mailto:distance@bermangolf.com" className="font-semibold text-[#F26B4E] hover:underline">
                        distance@bermangolf.com
                      </a>{" "}
                      {evergreen ? "and we'll send you the link." : "and we'll save you a seat."}
                    </p>
                  </div>
                ) : (
                <div className="w-full min-h-[638px]">
                  <iframe
                    src={workshop.form.src}
                    style={{ width: "100%", height: "638px", border: "none", borderRadius: "3px" }}
                    id={workshop.form.id}
                    data-layout='{"id":"INLINE"}'
                    data-trigger-type="alwaysShow"
                    data-trigger-value=""
                    data-activation-type="alwaysActivated"
                    data-activation-value=""
                    data-deactivation-type="neverDeactivate"
                    data-deactivation-value=""
                    data-form-name={workshop.form.formName}
                    data-height="638"
                    data-layout-iframe-id={workshop.form.id}
                    data-form-id={workshop.form.formId}
                    title={workshop.form.formName}
                  />
                </div>
                )}

                {/* Trust Badges */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Secure Registration</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>Instant Confirmation</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                      <span>{evergreen ? "Watch Right Away" : "Replay Sent to Email"}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Script src="https://link.physiofunnels.com/js/form_embed.js" strategy="lazyOnload" />
    </section>
  );
}
