"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="mediumLarge"
        background="noise"
        cardStyle="inset"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Gallery",
          id: "gallery",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="New City Hair Line"
      button={{
        text: "Book Now",
        href: "#booking",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Upgrade Your Style at New City Hair Line"
      description="Professional Haircuts | Affordable Prices | Expert Barber"
      testimonials={[
        {
          name: "Arjun R.",
          handle: "Regular",
          testimonial: "The best fade in Rayagada. Highly recommend!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-young-man-white-suit-with-embroidery-sits-windowsill-before-bright-window_8353-8276.jpg?_wi=1",
          imageAlt: "stylish barber haircut background premium",
        },
        {
          name: "Vikram S.",
          handle: "Client",
          testimonial: "Professional grooming with great attention to detail.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/male-hairdresser-posing-salon_23-2150462487.jpg?_wi=1",
          imageAlt: "stylish barber haircut background premium",
        },
        {
          name: "Suresh M.",
          handle: "Loyal",
          testimonial: "Friendly atmosphere and skilled hands.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-coffee-shop-table-inside-barista-bar-generated-by-ai_188544-29280.jpg?_wi=1",
          imageAlt: "stylish barber haircut background premium",
        },
        {
          name: "Ravi K.",
          handle: "New Client",
          testimonial: "Finally found a barber who understands modern styles.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/poodle-posing-makeup-studio_23-2151987173.jpg?_wi=1",
          imageAlt: "stylish barber haircut background premium",
        },
        {
          name: "Anil P.",
          handle: "Regular",
          testimonial: "Quick, clean, and absolutely professional.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-optical-fiber-detail_23-2149182536.jpg?_wi=1",
          imageAlt: "stylish barber haircut background premium",
        },
      ]}
      buttons={[
        {
          text: "Book Now",
          href: "#booking",
        },
        {
          text: "Call Now",
          href: "tel:07205855722",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/handsome-young-man-white-suit-with-embroidery-sits-windowsill-before-bright-window_8353-8276.jpg?_wi=2"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-bearded-hipster-male-with-stylish-haircut-sits-chair-hairdresser-s-salon_613910-13412.jpg",
          alt: "Portrait of a bearded hipster male",
        },
        {
          src: "http://img.b2bpic.net/free-photo/stylish-bearded-male-with-tattooed-arms-dressed-shirt-posing-grey-background_613910-15701.jpg",
          alt: "Stylish bearded male with tattooed arms",
        },
        {
          src: "http://img.b2bpic.net/free-photo/developer-worried-by-conscious-artificial-intelligence-dooming-humanity-closeup_482257-93603.jpg",
          alt: "Developer worried by AI",
        },
        {
          src: "http://img.b2bpic.net/free-photo/fashionable-bearded-male-violet-sunglasses-dressed-purple-jacket_613910-2957.jpg",
          alt: "Fashionable bearded male in sunglasses",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-stylish-blond-bearded-male-dressed-suit-grey-background_613910-11879.jpg",
          alt: "Portrait of stylish blond bearded male",
        },
      ]}
      avatarText="Join 190+ happy customers"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="About New City Hair Line"
      description="We provide premium haircuts and grooming services with modern styles at affordable prices. Trusted by 190+ happy customers with 4.9 rating."
      bulletPoints={[
        {
          title: "Expert Barbers",
          description: "Highly trained professionals in modern techniques.",
        },
        {
          title: "Affordable Pricing",
          description: "Premium services that fit your budget.",
        },
        {
          title: "Modern Atmosphere",
          description: "Relax in our comfortable, stylish space.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/male-hairdresser-posing-salon_23-2150462487.jpg?_wi=2"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "Haircut",
          author: "Starting from ₹150",
          description: "Classic and trendy cuts for every style.",
          tags: [
            "Premium",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-coffee-shop-table-inside-barista-bar-generated-by-ai_188544-29280.jpg?_wi=2",
        },
        {
          id: "2",
          title: "Beard Styling",
          author: "Starting from ₹100",
          description: "Expert trimming and grooming.",
          tags: [
            "Style",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-optical-fiber-detail_23-2149182536.jpg?_wi=2",
        },
        {
          id: "3",
          title: "Hair Line Design",
          author: "Starting from ₹150",
          description: "Precise cuts and artistic lines.",
          tags: [
            "Artistic",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-getting-ready-giving-haircut-her-client_23-2148353413.jpg",
        },
        {
          id: "4",
          title: "Kids Haircut",
          author: "Starting from ₹100",
          description: "Friendly and quick cuts for kids.",
          tags: [
            "Kids",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/poodle-posing-makeup-studio_23-2151987173.jpg?_wi=2",
        },
        {
          id: "5",
          title: "Styling & Grooming",
          author: "Starting from ₹200",
          description: "Complete look transformation.",
          tags: [
            "Luxury",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/from-hands-shaving-neck_23-2147778916.jpg",
        },
        {
          id: "6",
          title: "Facial Cleanup",
          author: "Starting from ₹250",
          description: "Refreshing treatments.",
          tags: [
            "Care",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/barber-shop-interior_1163-2009.jpg",
        },
      ]}
      title="Our Services"
      description="Professional grooming tailored for you."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardOne
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Classic Fade",
          price: "Expert Style",
          imageSrc: "http://img.b2bpic.net/free-photo/hair-stylist-washing-his-client-s-hair_23-2148242822.jpg",
        },
        {
          id: "p2",
          name: "Beard Trim",
          price: "Precision Work",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hairstylist-cutting-hair_23-2148256942.jpg",
        },
        {
          id: "p3",
          name: "Interior Look",
          price: "Relaxing Space",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-barber-shop-chairs-close-up_23-2148353478.jpg",
        },
        {
          id: "p4",
          name: "Modern Cut",
          price: "Trendy Looks",
          imageSrc: "http://img.b2bpic.net/free-photo/from-view-trimmer-hairstyle_23-2148257011.jpg",
        },
        {
          id: "p5",
          name: "Line Design",
          price: "Sharp Styles",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-barber-finishing-haircut_23-2148298296.jpg",
        },
        {
          id: "p6",
          name: "Full Grooming",
          price: "Premium Feel",
          imageSrc: "http://img.b2bpic.net/free-photo/brown-vintage-leather-chair-stylish-barber-shop_627829-6180.jpg",
        },
      ]}
      title="Our Gallery"
      description="Check out our latest work and shop vibes."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          handle: "Regular",
          testimonial: "Professional haircut at reasonable price.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-man-getting-haircut_23-2150665412.jpg",
        },
        {
          id: "2",
          name: "Michael C.",
          handle: "Local",
          testimonial: "Nice place, friendly people.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/professional-women-stylish-suit-office-with-tablet-device_23-2150167805.jpg",
        },
        {
          id: "3",
          name: "Emily R.",
          handle: "Client",
          testimonial: "Best barber in Rayagada!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-stylish-bearded-male-with-tattoo-arm-dressed-flannel-shirt-holding-juice-while-getting-haircut_613910-5727.jpg",
        },
        {
          id: "4",
          name: "David K.",
          handle: "Stylist",
          testimonial: "Amazing precision and care.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/blond-man-happy-expression_1194-2900.jpg",
        },
        {
          id: "5",
          name: "James B.",
          handle: "Fan",
          testimonial: "Very premium feel at great value.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-hairy-guy_158595-156.jpg",
        },
      ]}
      showRating={true}
      title="What Our Customers Say"
      description="4.9/5 from 190+ happy customers."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Visit Us in Rayagada"
      description="New Colony, Rayagada, Odisha | 07205855722"
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Your Phone",
        },
      ]}
      buttonText="Call / WhatsApp"
      imageSrc="http://img.b2bpic.net/free-photo/front-view-baber-shop-chiar_23-2148506341.jpg"
    />
  </div>

  <div id="booking" data-section="booking">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Book Your Appointment"
      description="Select your service and preferred time."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Name",
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Phone Number",
        },
        {
          name: "service",
          type: "text",
          placeholder: "Service",
        },
        {
          name: "time",
          type: "text",
          placeholder: "Preferred Time Slot",
        },
      ]}
      buttonText="Confirm Booking"
      imageSrc="http://img.b2bpic.net/free-photo/professional-hairdresser-sitting-barber-chair-waiting-customer_613910-3902.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="New City Hair Line"
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Services",
              href: "#services",
            },
            {
              label: "Booking",
              href: "#booking",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "WhatsApp",
              href: "https://wa.me/917205855722",
            },
            {
              label: "Phone",
              href: "tel:07205855722",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
