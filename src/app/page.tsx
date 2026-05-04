"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import { Calendar, Clock, MapPin, Dumbbell } from "lucide-react";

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
            title="Transform Your Body, Elevate Your Life"
            description="Transformation Gym and Fitness Club in Paharia, Sarang Talab. Experience professional cardio, strength training, and premium recovery facilities."
            buttons={[{ text: "Join Today", href: "#contact" }]}
            imageSrc="https://img.b2bpic.net/free-photo/gym-interior-with-equipment_1150-13498.jpg"
          />
        </div>

        <div id="features" data-section="features">
          <FeatureCardTwelve
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
            features={[
              {
                id: "cardio", label: "Cardio", title: "Cardio Zone", items: ["High-performance treadmills", "Elliptical trainers", "Stationary bikes"]
              },
              {
                id: "strength", label: "Strength", title: "Strength Training", items: ["Professional free weights", "Squat racks", "Advanced resistance machines"]
              },
              {
                id: "steam", label: "Wellness", title: "Steam Bath", items: ["Invigorating steam sessions", "Muscle recovery", "Relaxing environment"]
              },
            ]}
            title="Our Facilities"
            description="Top-tier equipment designed to help you reach your maximum potential."
          />
        </div>

        <div id="about" data-section="about">
          <MetricSplitMediaAbout
            useInvertedBackground={false}
            title="Your Transformation Starts Here"
            description="Conveniently located in Paharia, Sarang Talab, we are committed to providing a clean, motivational, and professional fitness environment for everyone."
            metrics={[
              { value: "5 AM - 10 PM", title: "Mon - Sat Operations" },
              { value: "Expert", title: "Fitness Support" },
            ]}
            imageSrc="https://img.b2bpic.net/free-photo/determined-fitness-man-lifting-heavy-weights-gym_23-2148784860.jpg"
          />
        </div>

        <div id="pricing" data-section="pricing">
          <PricingCardFive
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
            plans={[
              {
                id: "monthly-basic", tag: "Standard", price: "₹800", period: "/mo", description: "Perfect for those focused on core fitness.", 
                button: { text: "Sign Up", href: "#contact" },
                featuresTitle: "Included", features: ["Cardio Zone Access", "Strength Training Floor"]
              },
              {
                id: "monthly-premium", tag: "Premium", price: "₹1,200", period: "/mo", description: "Complete access for peak transformation.", 
                button: { text: "Sign Up", href: "#contact" },
                featuresTitle: "Included", features: ["Everything in Standard", "Steam Bath Facility", "Full Gym Privileges"]
              },
            ]}
            title="Membership Plans"
            description="Affordable and transparent pricing for your fitness journey."
          />
        </div>

        <div id="metrics" data-section="metrics">
          <MetricCardOne
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="bento-grid"
            useInvertedBackground={false}
            metrics={[
              { id: "time", value: "5 AM - 10 PM", title: "Operating Hours", description: "Monday - Saturday", icon: Clock },
              { id: "loc", value: "Paharia, Sarang Talab", title: "Location", description: "Visit our club", icon: MapPin },
              { id: "contact", value: "82992 24969", title: "Call Us", description: "For memberships and queries", icon: Dumbbell },
            ]}
            title="Club Information"
            description="Everything you need to visit us conveniently."
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactCTA
            tag="Get In Touch"
            title="Start Your Transformation"
            description="Ready to begin? Visit our facility in Paharia or call us to learn more about our memberships."
            buttons={[{ text: "Call 82992 24969", href: "tel:+918299224969" }]}
            background={{ variant: "plain" }}
            useInvertedBackground={false}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterLogoReveal
            logoText="Transformation Gym"
            leftLink={{ text: "Paharia, Sarang Talab", href: "#" }}
            rightLink={{ text: "82992 24969", href: "tel:+918299224969" }}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}