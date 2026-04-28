"use client";

import { ThemeProvider } from "@/context/ThemeContext";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Toaster, toast } from "sonner";
import { useQuery } from "@tanstack/react-query";

import { LoadingScreen } from "@/components/LoadingScreen/LoadingScreen";
import { Navigation } from "@/components/Navigation/Navigation";
import { HeroSection } from "@/components/HeroSection/HeroSection";
import { StatsSection } from "@/components/StatsSection/StatsSection";
import { AboutSection } from "@/components/AboutSection/AboutSection";
import { ServicesSection } from "@/components/ServicesSection/ServicesSection";
import { ProductsSection } from "@/components/ProductsSection/ProductsSection";
import { WhyUsSection } from "@/components/WhyUsSection/WhyUsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection/TestimonialsSection";
import { CaseStudiesSection } from "@/components/CaseStudiesSection/CaseStudiesSection";
import { ContactSection } from "@/components/ContactSection/ContactSection";
import { Footer } from "@/components/Footer/Footer";
import { GlobalStyles } from "@/components/GlobalStyles/GlobalStyles";
import { ProductModal } from "@/components/ProductModal/ProductModal";
import { CaseStudyModal } from "@/components/CaseStudyModal/CaseStudyModal";

export default function PortfolioPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeNav, setActiveNav] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const testimonials = [
  {
    rating: 5,
    content: "Code Live delivered our hospital management system in under 4 weeks. Patient records, billing,pharmacy and restaurant are now fully digital. The offline mode alone saved us during outages.",
    client_name: "Dr. exemple 1",
    client_role: "Doctor",
    company: "Hopital Croix-du-Sud",
  },
  {
  rating: 5,
  content: "Managing patient records and stock manually was slowing us down a lot. Since Code Live built our system, appointments, prescriptions, and medicine inventory are all in one place. We save hours every week and patient care has improved significantly.",
  client_name: "Dr. exemple 2",
  client_role: "Clinic Director",
  company: "Exemple Clinic",
},
 {
  rating: 5,
  content: "Tracking member contributions and loans used to be very difficult with paper records. After Code Live developed our system, everything is automated and transparent. Members trust the process more, and reporting now takes minutes instead of days.",
  client_name: "Exemple 3",
  client_role: "Cooperative President",
  company: "Exemple Cooperative",
} ,
];

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveNav(id);
    }
  };

const onSubmitContact = async (data) => {
  try {
    const text = `🔔 *New Message from Website*\n\n👤 *Name:* ${data.firstName} ${data.lastName}\n📧 *Email:* ${data.email}\n🏢 *Organization:* ${data.organization || "Not provided"}\n💼 *Interested in:* ${data.interest}\n💬 *Message:*\n${data.message}`;

    const res = await fetch(`https://api.telegram.org/bot8781893296:AAHIuZwfh6kUe9E_7WINRyFsNJMo9L3Q0VA/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: "8560038002",
        text,
        parse_mode: "Markdown",
      }),
    });

    if (!res.ok) throw new Error("Submission failed");

    toast.success("Message sent! We'll get back to you soon.", {
      description: "Your request has been received by our team.",
    });
    reset();
  } catch (error) {
    console.error(error);
    toast.error("Something went wrong. Please try again later.");
  }
};

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <ThemeProvider>
<div className="bg-[#f4f6ff] dark:bg-[#07070f] text-[#0d0d1f] dark:text-white font-montserrat min-h-screen">
      <Toaster position="bottom-right" />
      <Navigation activeNav={activeNav} scrollTo={scrollTo} />
      <HeroSection scrollTo={scrollTo} />
      <StatsSection />
      <AboutSection />
      <ServicesSection />
      <ProductsSection onSelectProduct={setSelectedProduct} />
      <WhyUsSection />
      <TestimonialsSection testimonials={testimonials} />
      <CaseStudiesSection onSelectCaseStudy={setSelectedCaseStudy} />
      <ContactSection
        register={register}
        handleSubmit={handleSubmit}
        onSubmit={onSubmitContact}
        isSubmitting={isSubmitting}
      />
      <Footer scrollTo={scrollTo} />
      <GlobalStyles />

      {/* Modals */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {selectedCaseStudy && (
        <CaseStudyModal
          caseStudy={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
        />
      )}
    </div>
</ThemeProvider>
  );
}
