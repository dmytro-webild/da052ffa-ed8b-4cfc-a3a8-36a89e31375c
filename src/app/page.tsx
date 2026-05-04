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
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Facilities",
          id: "features",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Transformation Gym"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Unleash Your Full Potential"
      description="Join Transformation Gym and Fitness Club in Paharia for state-of-the-art facilities, professional guidance, and a community that pushes you further."
      buttons={[
        {
          text: "Join Now",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/abstract-blur-gym-fitness-room-interior_74190-5886.jpg"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/handsome-man-does-fitness-with-dumbbells-home-guy-keeps-fit-quarantine_549566-112.jpg",
          alt: "Member 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-young-curly-darkskinned-man-longsleeved-tshirt-smiles-gently-sits-yoga-mat-near-sea-cool-guy-holds-wireless-headphones_197531-28685.jpg",
          alt: "Member 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happily-smiling-young-handsome-sporty-man-wearing-headband-wristbands-stretching-out-hand-towards-camera-showing-thumb-up-isolated-white_141793-77359.jpg",
          alt: "Member 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/fit-man-practicing-yoga_23-2151745708.jpg",
          alt: "Member 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-fitness-woman-running_171337-9022.jpg",
          alt: "Member 5",
        },
      ]}
      avatarText="Join our growing fitness community"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          label: "Cardio",
          title: "Endurance Training",
          items: [
            "Modern treadmills",
            "Ellipticals",
            "Stationary bikes",
          ],
        },
        {
          id: "2",
          label: "Strength",
          title: "Muscle Building",
          items: [
            "Free weights",
            "Squat racks",
            "Strength machines",
          ],
        },
        {
          id: "3",
          label: "Recovery",
          title: "Steam Bath",
          items: [
            "Post-workout relaxation",
            "Steam sauna",
            "Wellness amenities",
          ],
        },
      ]}
      title="World Class Facilities"
      description="Everything you need to reach your peak performance."
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Located in Paharia"
      description="Conveniently located near Sarang Talab, Transformation Gym is your premier destination for fitness in the region."
      metrics={[
        {
          value: "12+",
          title: "Hours Daily",
        },
        {
          value: "24/7",
          title: "Passion",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/set-weights-dumbbells-mat-fitness-center-sport-fitness-health_613910-20198.jpg"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "monthly",
          tag: "Popular",
          price: "₹800",
          period: "/month",
          description: "Standard access to gym facilities.",
          button: {
            text: "Get Started",
            href: "#contact",
          },
          featuresTitle: "Included",
          features: [
            "Gym Access",
            "Strength Equipments",
            "Cardio Area",
          ],
        },
        {
          id: "premium",
          tag: "Elite",
          price: "₹1,200",
          period: "/month",
          description: "Full access including luxury amenities.",
          button: {
            text: "Upgrade",
            href: "#contact",
          },
          featuresTitle: "Included",
          features: [
            "Full Gym Access",
            "Steam Bath",
            "All Amenities",
          ],
        },
      ]}
      title="Simple Pricing"
      description="Flexible plans designed to fit your goals."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "5 AM",
          title: "Opening Time",
          description: "Start your morning right.",
          icon: Clock,
        },
        {
          id: "m2",
          value: "10 PM",
          title: "Closing Time",
          description: "Evening training available.",
          icon: Moon,
        },
        {
          id: "m3",
          value: "Mon-Sat",
          title: "Operational",
          description: "Excluding Sundays.",
          icon: Calendar,
        },
      ]}
      title="Gym Operating Hours"
      description="Commitment to your health throughout the week."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="Transformation Gym changed my life. The facilities in Paharia are excellent and the team is so supportive."
      rating={5}
      author="Rahul Singh"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/smiling-young-handsome-sporty-man-wearing-headband-wristbands-with-open-arms-isolated-white-space_141793-44920.jpg",
          alt: "Member",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-sweaty-fitness-woman-smiling-leaning-knees-looking-satisfied-after-workout-athlete-running-track-with-pleased-face-white-background_176420-47086.jpg",
          alt: "Member",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-man-holding-smartphone_23-2149049766.jpg",
          alt: "Member",
        },
        {
          src: "http://img.b2bpic.net/free-photo/glamorous-woman-showing-thumb-up-black-blouse-looking-joyful_176474-40214.jpg",
          alt: "Member",
        },
        {
          src: "http://img.b2bpic.net/free-photo/side-view-man-holding-elastic-band_23-2149596393.jpg",
          alt: "Member",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "What are your timings?",
          content: "We are open from 5 AM to 10 PM, Monday through Saturday.",
        },
        {
          id: "q2",
          title: "What facilities do you have?",
          content: "We offer Cardio, Strength training machines, and a relaxing Steam Bath.",
        },
        {
          id: "q3",
          title: "How can I contact you?",
          content: "You can reach us at +91 82992 24969.",
        },
      ]}
      mediaAnimation="slide-up"
      title="Common Questions"
      description="Learn more about our gym policies."
      faqsAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/close-up-couple-doing-crossfit-workout_23-2149080511.jpg"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Contact Us"
      title="Start Your Transformation"
      description="Ready to get fit? Visit us today or give us a call to learn more."
      buttons={[
        {
          text: "Call Now: +91 82992 24969",
          href: "tel:+918299224969",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Transformation Gym & Fitness"
      leftLink={{
        text: "Paharia, Sarang Talab",
        href: "#",
      }}
      rightLink={{
        text: "Call Us: 82992 24969",
        href: "tel:+918299224969",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
