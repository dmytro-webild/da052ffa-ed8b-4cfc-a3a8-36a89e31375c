"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Calendar, Clock, Moon } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="largeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="solid"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        { name: "Home", id: "hero" },
        { name: "Facilities", id: "features" },
        { name: "About", id: "about" },
        { name: "Pricing", id: "pricing" },
        { name: "Contact", id: "contact" },
      ]}
      brandName="Transformation Gym"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Transform Your Fitness Journey"
      description="Transformation Gym and Fitness Club, located in Paharia, Sarang Talab, is your dedicated space for professional strength, cardio, and wellness training."
      buttons={[{ text: "Get Started", href: "#contact" }]}
      imageSrc="http://img.b2bpic.net/free-photo/abstract-blur-gym-fitness-room-interior_74190-5886.jpg"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "cardio",          label: "Cardio",          title: "Cardio Zone",          items: ["High-quality treadmills", "Ellipticals", "Cycling machines"],
        },
        {
          id: "strength",          label: "Strength",          title: "Strength Training",          items: ["Free weights", "Squat racks", "Resistance machines"],
        },
        {
          id: "steam",          label: "Recovery",          title: "Steam Bath",          items: ["Post-workout steam therapy", "Relaxation area"],
        },
      ]}
      title="Premium Facilities"
      description="Comprehensive training environment tailored for your fitness success."
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="About Transformation Gym"
      description="Strategically located at Paharia, Sarang Talab, we combine world-class gym facilities with expert guidance to help you reach your peak performance. Experience a supportive community, clean environment, and top-tier equipment."
      metrics={[
        { value: "5 AM", title: "Open From" },
        { value: "10 PM", title: "Close At" },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/set-weights-dumbbells-mat-fitness-center-sport-fitness-health_613910-20198.jpg"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "standard",          tag: "Basic",          price: "₹800",          period: "/month",          description: "Daily access to essential gym equipment.",          button: { text: "Join Now", href: "#contact" },
          featuresTitle: "Included",          features: ["Strength Machines", "Cardio Equipment"],
        },
        {
          id: "elite",          tag: "Elite",          price: "₹1,200",          period: "/month",          description: "Total access with full amenities.",          button: { text: "Upgrade", href: "#contact" },
          featuresTitle: "Included",          features: ["All Equipment", "Steam Bath Facility", "Full Gym Access"],
        },
      ]}
      title="Membership Plans"
      description="Transparent pricing designed for your fitness goals."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        { id: "h1", value: "5 AM - 10 PM", title: "Operating Hours", description: "Available Mon-Sat.", icon: Clock },
        { id: "h2", value: "+91 82992 24969", title: "Contact Us", description: "Available for inquiries.", icon: Calendar },
        { id: "h3", value: "Paharia", title: "Our Location", description: "Sarang Talab, near Paharia.", icon: Moon },
      ]}
      title="Gym Essentials"
      description="All the information you need at a glance."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      tag="Contact Us"
      title="Start Your Transformation"
      description="Visit Transformation Gym at Paharia, Sarang Talab today. Call us at +91 82992 24969 to book a session."
      buttons={[{ text: "Call Us Now", href: "tel:+918299224969" }]}
      background={{ variant: "plain" }}
      useInvertedBackground={false}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Transformation Gym"
      leftLink={{ text: "Paharia, Sarang Talab", href: "#" }}
      rightLink={{ text: "+91 82992 24969", href: "tel:+918299224969" }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}