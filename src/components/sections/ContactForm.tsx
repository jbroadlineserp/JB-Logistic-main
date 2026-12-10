import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { useState, type ReactNode } from "react";
import { SplitText } from "@/components/motion/SplitText";
import { EASE } from "@/lib/motion";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

function Field({ label, name, type = "text", required, children }: { label: string; name: string; type?: string; required?: boolean; children?: ReactNode }) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const active = focused || value.length > 0;
  const isTextarea = type === "textarea";
  return (
    <label className="relative block">
      <span
        className={`pointer-events-none absolute left-0 origin-left transition-all duration-300 ${active ? "top-0 text-[10px] uppercase tracking-[0.22em] text-[var(--gold)]" : "top-6 text-[13.5px] text-[var(--ink)]/55"
          }`}
      >
        {label}
      </span>
      {isTextarea ? (
        <textarea
          name={name}
          required={required}
          rows={3}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="block w-full resize-none border-0 border-b border-[var(--line)] bg-transparent pb-2 pt-7 text-[14.5px] text-[var(--ink)] outline-none transition-colors focus:border-[var(--gold)]"
        />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="block w-full border-0 border-b border-[var(--line)] bg-transparent pb-2 pt-7 text-[14.5px] text-[var(--ink)] outline-none transition-colors focus:border-[var(--gold)]"
        />
      )}
      <span
        className={`absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[var(--gold)] transition-transform duration-500 ${focused ? "scale-x-100" : ""}`}
      />
      {children}
    </label>
  );
}

export function ContactSection() {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("loading");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const enquiryData = {
      fullName: (formData.get("name") as string) || "",
      phone: (formData.get("phone") as string) || "",
      email: (formData.get("email") as string) || "",
      company: (formData.get("company") as string) || "",
      message: (formData.get("message") as string) || "",
      createdAt: new Date().toISOString(),
      status: "new",
      source: "JB Roadlines Website Contact Form",
    };

    try {
      try {
        await addDoc(collection(db, "enquiries"), {
          ...enquiryData,
          createdAtTimestamp: serverTimestamp(),
        });
        console.log("Successfully saved enquiry to Firebase collection 'enquiries'");
      } catch (firestoreError) {
        console.warn("Firestore Web SDK write warning, attempting Firestore REST API fallback:", firestoreError);
        const restEndpoint = "https://firestore.googleapis.com/v1/projects/jb-roadlines/databases/(default)/documents/enquiries";
        const restRes = await fetch(restEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fields: {
              fullName: { stringValue: enquiryData.fullName },
              phone: { stringValue: enquiryData.phone },
              email: { stringValue: enquiryData.email },
              company: { stringValue: enquiryData.company },
              message: { stringValue: enquiryData.message },
              createdAt: { stringValue: enquiryData.createdAt },
              status: { stringValue: "new" },
              source: { stringValue: enquiryData.source },
            },
          }),
        });
        if (!restRes.ok) {
          throw firestoreError;
        }
      }

      setState("done");
      // Reset form fields
      form.reset();
      // Force trigger native state reset in fields
      const inputs = form.querySelectorAll("input, textarea");
      inputs.forEach((input: any) => {
        const event = new Event("input", { bubbles: true });
        input.dispatchEvent(event);
      });
      setTimeout(() => setState("idle"), 3000);
    } catch (err: any) {
      console.error("Submission error:", err);
      setState("idle");
      alert("Failed to send message. Please check your connection and try again.");
    }
  };

  return (
    <section className="relative px-6 py-28 lg:px-10">
      <div className="mx-auto max-w-[1280px] text-center">
        <div className="eyebrow">Get in touch</div>
        <SplitText
          as="h2"
          text="Let's plan your next shipment."
          highlight="shipment."
          className="mx-auto mt-5 max-w-[22ch] font-display text-[36px] leading-[1.05] tracking-tight text-[var(--ink)] md:text-[56px]"
        />
      </div>

      <div className="mx-auto mt-14 grid max-w-[1180px] overflow-hidden rounded-3xl border border-[var(--line)] bg-white/70 backdrop-blur lg:grid-cols-12">
        {/* Left dark panel */}
        <div className="relative overflow-hidden bg-[#0A0F1A] p-8 text-[var(--ivory)]/90 md:p-12 lg:col-span-5">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full opacity-40"
            style={{ background: "radial-gradient(circle, var(--gold), transparent 70%)", filter: "blur(60px)" }}
          />
          <h3 className="relative font-display text-[22px] leading-tight md:text-[26px]">Speak with our operations desk.</h3>
          <p className="relative mt-3 max-w-[34ch] text-[13.5px] text-[var(--ivory)]/65">
            We respond within one business hour for enterprise enquiries.
          </p>

          <div className="relative mt-10 space-y-5">
            {[
              { icon: Phone, label: "Phone", value: "+91 99245 87232" },
              { icon: Mail, label: "Email", value: "jbroadlineserp@gmail.com" },
              { icon: MapPin, label: "Office", value: "Near JB Pavalion & Cafe Bhavnagar Taleja highway, budhel, 366002" },
            ].map((c) => (
              <div key={c.label} className="flex items-start gap-4">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/[0.06] text-[var(--gold)]">
                  <c.icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-[var(--ivory)]/45">{c.label}</div>
                  <div className="mt-1 text-[14px] text-[var(--ivory)]/90">{c.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Map */}
          <div className="relative mt-10 overflow-hidden rounded-2xl border border-white/10 aspect-[16/9] w-full">
            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3707.574762141639!2d72.1500494!3d21.6803933!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395f5900566601f7%3A0x2d14c0bd5b2a4e03!2sJB%20Pavilion%20%26%20Cafe!5e0!3m2!1sen!2sin!4v1783788998345!5m2!1sen!2sin" 
            width="600" 
            height="450"
             loading="lazy" 
             referrerPolicy="strict-origin-when-cross-origin"></iframe>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={submit} className="p-8 md:p-12 lg:col-span-7">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Field label="Full name" name="name" required />
            </div>
            <Field label="Phone" name="phone" type="tel" />
            <Field label="Email" name="email" type="email" required />
            <div className="sm:col-span-2">
              <Field label="Company" name="company" />
            </div>
            <div className="sm:col-span-2">
              <Field label="Message" name="message" type="textarea" />
            </div>
          </div>
          <div className="mt-10">
            <motion.button
              type="submit"
              disabled={state !== "idle"}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex h-12 items-center gap-2 overflow-hidden rounded-full bg-[var(--gold)] px-7 text-sm font-medium text-[var(--ink)]"
            >
              <AnimatePresence mode="wait">
                {state === "idle" && (
                  <motion.span key="idle" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} transition={{ duration: 0.3, ease: EASE }} className="flex items-center gap-2">
                    Send enquiry
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </motion.span>
                )}
                {state === "loading" && (
                  <motion.span key="loading" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="flex items-center gap-2">
                    Sending
                    <span className="relative ml-1 h-1 w-12 overflow-hidden rounded-full bg-black/15">
                      <motion.span className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-[var(--ink)]" initial={{ x: "-100%" }} animate={{ x: "300%" }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} />
                    </span>
                  </motion.span>
                )}
                {state === "done" && (
                  <motion.span key="done" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="flex items-center gap-2">
                    Received
                    <Check className="h-4 w-4" strokeWidth={2.5} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </form>
      </div>
    </section>
  );
}
