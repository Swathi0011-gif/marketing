"use client";

import { motion } from "framer-motion";
import { ArrowRight, BarChart2, Globe, PenTool } from "lucide-react";
import { Button } from "@/components/ui/button";

// Animations
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

export default function Home() {
  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative px-4 py-20 md:py-32 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
        <div className="container mx-auto text-center max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Scale Your Business with{" "}
            <span className="text-primary">Data-Driven</span> Marketing
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg text-muted-foreground sm:text-xl max-w-2xl mx-auto"
          >
            We help ambitious brands grow through strategic SEO, targeted social media campaigns, and high-impact content.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <Button size="lg" className="rounded-full text-lg h-12 px-8">
              Start Growing Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full text-lg h-12 px-8">
              View Our Work
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="container mx-auto px-4" id="services">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Our Expertise</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to your unique business goals.
          </p>
        </div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-3"
        >
          {[
            {
              title: "SEO Optimization",
              description: "Rank higher and drive organic traffic with our proven SEO strategies.",
              icon: BarChart2,
            },
            {
              title: "Social Media",
              description: "Engage your audience and build brand loyalty across all platforms.",
              icon: Globe,
            },
            {
              title: "Content Marketing",
              description: "Create compelling content that converts visitors into loyal customers.",
              icon: PenTool,
            },
          ].map((service, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="group p-8 rounded-2xl border bg-card hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <service.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Social Proof / Stats */}
      <section className="bg-muted/50 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Clients Served", value: "200+" },
              { label: "Revenue Generated", value: "$50M+" },
              { label: "Team Members", value: "35+" },
              { label: "Years Experience", value: "10+" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">What Our Clients Say</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "Sarah J.", role: "CEO, TechStart", text: "Lumina transformed our online presence. Our leads have doubled in just 3 months!" },
            { name: "Michael B.", role: "Marketing Director, GrowthCo", text: "The team is professional, creative, and data-driven. Highly recommended." },
            { name: "Emily R.", role: "Founder, StyleHub", text: "Their content strategy is top-notch. We've seen incredible engagement on our blog." }
          ].map((t, i) => (
            <div key={i} className="p-6 rounded-xl bg-card border shadow-sm">
              <p className="mb-4 text-muted-foreground italic">"{t.text}"</p>
              <div className="font-semibold">{t.name}</div>
              <div className="text-sm text-muted-foreground">{t.role}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 mb-20" id="contact">
        <div className="relative rounded-3xl bg-primary px-6 py-20 text-center text-primary-foreground overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80')] opacity-10 bg-cover bg-center" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">Ready to Elevate Your Brand?</h2>
            <p className="text-lg text-primary-foreground/90 mb-10">
              Join hundreds of successful businesses who have partnered with us. Let's build your success story together.
            </p>
            <Button size="lg" variant="secondary" className="h-14 px-8 text-lg rounded-full">
              Get Your Free Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
