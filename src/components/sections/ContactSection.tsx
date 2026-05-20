"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Twitter,
  Facebook,
  Youtube,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeIn } from "@/components/ui/FadeIn";
import { NAV_LINKS } from "@/lib/constants";

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1200));
    setLoading(false);
    setSuccess(true);
  };

  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="bg-charcoal py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Get In Touch"
            title="Start Your Transformation Today"
            subtitle="Have questions? Ready to join? Reach out and our team will get back to you within 24 hours."
            dark
            className="mb-14 lg:mb-16"
          />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
            {/* Form (3/5) */}
            <FadeIn direction="left" className="lg:col-span-3">
              <div className="glass-card rounded-2xl p-8">
                {success ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-forest/30 flex items-center justify-center mb-5">
                      <CheckCircle className="w-8 h-8 text-[#7dffb8]" />
                    </div>
                    <h3 className="font-display font-bold text-white text-2xl mb-2">
                      Message Received!
                    </h3>
                    <p className="text-white/55 text-sm max-w-xs">
                      Thank you for reaching out. A Prism team member will
                      contact you within 24 hours.
                    </p>
                    <Button
                      className="mt-7"
                      variant="outline"
                      onClick={() => {
                        setSuccess(false);
                        setForm({ name: "", email: "", phone: "", message: "" });
                      }}
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <Label className="text-white/70 text-xs font-semibold tracking-wide uppercase">
                          Full Name
                        </Label>
                        <Input
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Alex Johnson"
                          required
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-white/70 text-xs font-semibold tracking-wide uppercase">
                          Email Address
                        </Label>
                        <Input
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="alex@example.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-white/70 text-xs font-semibold tracking-wide uppercase">
                        Phone Number
                      </Label>
                      <Input
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label className="text-white/70 text-xs font-semibold tracking-wide uppercase">
                        Your Message
                      </Label>
                      <Textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your fitness goals or any questions you have..."
                        className="min-h-[130px]"
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full group"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </FadeIn>

            {/* Info (2/5) */}
            <FadeIn direction="right" delay={0.2} className="lg:col-span-2">
              <div className="space-y-6">
                {/* Map placeholder */}
                <div className="rounded-2xl overflow-hidden border border-white/10 h-52 bg-forest/10 flex flex-col items-center justify-center gap-3 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-forest/20 to-sage/10" />
                  <div className="relative z-10 flex flex-col items-center gap-2 text-center px-6">
                    <div className="w-12 h-12 rounded-full bg-forest/40 flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-[#7dffb8]" />
                    </div>
                    <p className="font-display font-semibold text-white text-lg">
                      Find Us
                    </p>
                    <p className="text-white/50 text-sm">
                      123 Prism Way, Downtown District
                    </p>
                    <a
                      href="#"
                      className="text-[#7dffb8] text-xs font-semibold hover:underline mt-1"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>

                {/* Contact info */}
                <div className="glass-card rounded-2xl p-6 space-y-4">
                  <h4 className="font-display font-semibold text-white text-lg mb-4">
                    Contact Info
                  </h4>
                  {[
                    { Icon: Phone, label: "+1 (555) 987-6543" },
                    { Icon: Mail, label: "hello@prismfitness.com" },
                    { Icon: MapPin, label: "Mon–Sun: 5:00 AM – 11:00 PM" },
                  ].map(({ Icon, label }) => (
                    <div key={label} className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-forest/30 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-[#7dffb8]" />
                      </div>
                      <span className="text-white/65 text-sm">{label}</span>
                    </div>
                  ))}
                </div>

                {/* Social */}
                <div className="glass-card rounded-2xl p-6">
                  <h4 className="font-display font-semibold text-white text-base mb-4">
                    Follow Along
                  </h4>
                  <div className="flex gap-3">
                    {[
                      { Icon: Instagram, label: "Instagram", color: "hover:text-[#E1306C]" },
                      { Icon: Twitter, label: "Twitter", color: "hover:text-[#1DA1F2]" },
                      { Icon: Facebook, label: "Facebook", color: "hover:text-[#1877F2]" },
                      { Icon: Youtube, label: "YouTube", color: "hover:text-[#FF0000]" },
                    ].map(({ Icon, label, color }) => (
                      <a
                        key={label}
                        href="#"
                        aria-label={label}
                        className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 ${color} hover:border-white/20 hover:bg-white/10 transition-all duration-200`}
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a0f0c] border-t border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-forest flex items-center justify-center">
                <span className="text-white font-display font-black text-xs">P</span>
              </div>
              <span className="font-display font-black text-lg text-white">PRISM</span>
              <span className="text-white/25 text-xs font-medium tracking-[0.12em] uppercase ml-1">
                FITNESS CLUB
              </span>
            </div>

            {/* Nav links */}
            <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white/35 hover:text-white/70 text-xs font-medium transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Copyright */}
            <p className="text-white/25 text-xs text-center md:text-right">
              © {new Date().getFullYear()} Prism Fitness Club. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
