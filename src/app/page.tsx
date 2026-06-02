"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyNine from '@/components/sections/feature/featureCardTwentyNine/FeatureCardTwentyNine';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="mediumLargeSizeMediumTitles"
        background="circleGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Menu",
          id: "#menu-highlights",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Reviews",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      logoSrc="http://img.b2bpic.net/free-vector/hand-drawn-asian-food-youtube-thumbnail-template_23-2150020816.jpg"
      logoAlt="Ghien Banh Mi & Cafe logo"
      brandName="Ghien Banh Mi & Cafe"
      button={{
        text: "Order Online",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "radial-gradient",
      }}
      title="Taste the Authentic Flavors of Vietnam"
      description="Experience the rich culinary heritage of Vietnam with our artisanal Banh Mi sandwiches and freshly brewed coffee. Made with love, served with passion."
      tag="Award-Winning Banh Mi & Cafe"
      buttons={[
        {
          text: "Order Now",
          href: "#contact",
        },
        {
          text: "View Menu",
          href: "#full-menu",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/vietnamese-banh-mi-sandwich-wooden-tablevietnamese-banh-mi-sandwich-wooden-table_123827-31224.jpg",
          imageAlt: "Delicious banh mi sandwich",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-preparation-concept-still-life_23-2150354588.jpg",
          imageAlt: "Refreshing Vietnamese iced coffee",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/large-hot-dog-wood-cutting-board_1150-20162.jpg",
          imageAlt: "Large hot dog on wood cutting board",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/large-hot-dog-wood-cutting-board_1150-20161.jpg",
          imageAlt: "Large hot dog on wood cutting board",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-sandwich-paper-with-tomatoes-cucumber-slices_23-2148465155.jpg",
          imageAlt: "Top view of sandwich on paper with tomatoes and cucumber slices",
        },
      ]}
      mediaAnimation="slide-up"
      rating={5}
      ratingText="4.9/5 stars from 500+ reviews"
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Our Story: A Passion for Vietnamese Cuisine",
        },
      ]}
      buttons={[
        {
          text: "Learn More",
          href: "#",
        },
      ]}
      description="Ghien Banh Mi & Cafe started with a simple dream: to bring the authentic flavors of Vietnamese street food to our community. Our family recipes, passed down through generations, ensure every dish tells a story of tradition and taste. We use only the freshest ingredients to craft each banh mi and brew each cup of coffee, creating a true taste of Vietnam."
      imageSrc="http://img.b2bpic.net/free-photo/restaurant-room-with-guns-wall_140725-6307.jpg"
      imageAlt="Cozy cafe interior with Vietnamese theme"
    />
  </div>

  <div id="menu-highlights" data-section="menu-highlights">
      <FeatureCardTwentyNine
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Classic Banh Mi",
          description: "The original Vietnamese sandwich, featuring savory pork, pate, and fresh herbs in a crispy baguette.",
          imageSrc: "http://img.b2bpic.net/free-photo/mix-bread_1339-2291.jpg",
          imageAlt: "Classic pork banh mi sandwich",
          titleImageSrc: "http://img.b2bpic.net/free-photo/chicken-sandwich-with-lettuce_141793-16733.jpg",
          buttonText: "Order Now",
        },
        {
          title: "Vietnamese Iced Coffee",
          description: "Strong, rich coffee brewed with a traditional phin filter, mixed with sweet condensed milk.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-having-iced-coffee-break-outside_23-2149567205.jpg",
          imageAlt: "Rich Vietnamese drip coffee",
          titleImageSrc: "http://img.b2bpic.net/free-photo/glass-drink-near-pastry-raisins_23-2147869641.jpg",
          buttonText: "Order Now",
        },
        {
          title: "Fresh Spring Rolls",
          description: "Light and healthy rice paper rolls filled with shrimp, pork, vermicelli, and crisp vegetables.",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-spring-roll_1203-2855.jpg",
          imageAlt: "Fresh Vietnamese spring rolls",
          titleImageSrc: "http://img.b2bpic.net/free-photo/fresh-vegetable-noodle-spring-roll-diet-food-clean-food-salad_1339-5334.jpg",
          buttonText: "Order Now",
        },
      ]}
      title="Our Signature Offerings"
      description="Discover the beloved items that make Ghien Banh Mi & Cafe a local favorite."
    />
  </div>

  <div id="full-menu" data-section="full-menu">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "bbq-banhmi",
          brand: "Banh Mi",
          name: "BBQ Pork Banh Mi",
          price: "$9.50",
          rating: 5,
          reviewCount: "210",
          imageSrc: "http://img.b2bpic.net/free-photo/meat-doner-tomato-onion-greens-side-view_140725-9137.jpg",
          imageAlt: "BBQ Pork Banh Mi",
        },
        {
          id: "chicken-banhmi",
          brand: "Banh Mi",
          name: "Lemongrass Chicken Banh Mi",
          price: "$9.00",
          rating: 4.5,
          reviewCount: "180",
          imageSrc: "http://img.b2bpic.net/free-photo/vietnamese-banh-mi-sandwich-wooden-table_123827-31232.jpg",
          imageAlt: "Lemongrass Chicken Banh Mi",
        },
        {
          id: "pho-beef",
          brand: "Soup",
          name: "Traditional Beef Pho",
          price: "$12.00",
          rating: 5,
          reviewCount: "300",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-high-protein-soup-meal_23-2149098850.jpg",
          imageAlt: "Traditional Beef Pho",
        },
        {
          id: "noodle-salad",
          brand: "Salad",
          name: "Grilled Pork Noodle Salad",
          price: "$11.50",
          rating: 4.5,
          reviewCount: "150",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-vietnamese-dish-with-mint_23-2148381199.jpg",
          imageAlt: "Grilled Pork Noodle Salad",
        },
        {
          id: "bubble-tea",
          brand: "Drinks",
          name: "Mango Bubble Tea",
          price: "$6.00",
          rating: 4.8,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-bubble-tea-with-ice_23-2149870641.jpg",
          imageAlt: "Mango Bubble Tea",
        },
        {
          id: "fresh-juice",
          brand: "Drinks",
          name: "Fresh Orange Juice",
          price: "$5.50",
          rating: 4.7,
          reviewCount: "90",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-jar-filled-with-grapefruit-slices_23-2148498211.jpg",
          imageAlt: "Fresh Orange Juice",
        },
      ]}
      title="Explore Our Full Menu"
      description="From crispy banh mi to refreshing beverages, there's something for everyone at Ghien Banh Mi & Cafe."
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
          handle: "@sarah_foodie",
          testimonial: "The Classic Banh Mi here is absolutely incredible! Tastes just like what I had in Vietnam. A must-try!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-eating-seafood-dish-with-salmon_23-2150463267.jpg",
          imageAlt: "Sarah J.",
        },
        {
          id: "2",
          name: "Michael L.",
          handle: "@mike_eats",
          testimonial: "Their Vietnamese Iced Coffee is the perfect pick-me-up. Rich, strong, and perfectly sweet. I come here daily!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-man-restaurant-drinking-coffee_23-2148395383.jpg",
          imageAlt: "Michael L.",
        },
        {
          id: "3",
          name: "Emily R.",
          handle: "@emily_reviews",
          testimonial: "So impressed with the fresh spring rolls! Light, flavorful, and the peanut sauce is out of this world.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-eats-hot-dog-cafe-terrace_169016-48653.jpg",
          imageAlt: "Emily R.",
        },
        {
          id: "4",
          name: "David K.",
          handle: "@dk_ventures",
          testimonial: "Best pho in town, hands down. The broth is so aromatic and rich. It’s my go-to comfort food.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/middle-age-friends-night-having-dinner_23-2149190958.jpg",
          imageAlt: "David K.",
        },
        {
          id: "5",
          name: "Jessica T.",
          handle: "@jessica_travels",
          testimonial: "A charming cafe with fantastic food. Every dish is made with care and authenticity. Highly recommend!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-restoring-wooden-furniture_23-2150062526.jpg",
          imageAlt: "Jessica T.",
        },
      ]}
      showRating={true}
      title="What Our Customers Say"
      description="Hear from our happy customers about their delightful Ghien Banh Mi & Cafe experience."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "What are your most popular Banh Mi options?",
          content: "Our most popular Banh Mi options include the Classic Pork Banh Mi, BBQ Pork Banh Mi, and Lemongrass Chicken Banh Mi. Each offers a unique flavor profile loved by our customers.",
        },
        {
          id: "q2",
          title: "Do you offer vegetarian or vegan options?",
          content: "Yes, we have several vegetarian options, including a delicious Tofu Banh Mi and fresh Vegetable Spring Rolls. Please ask our staff about vegan modifications for certain dishes.",
        },
        {
          id: "q3",
          title: "Can I order online for pickup or delivery?",
          content: "Absolutely! You can place an order directly through our website for convenient pickup, or find us on major delivery platforms for delivery to your doorstep.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/man-woman-shopping-grocery-store_23-2149483183.jpg"
      imageAlt="Barista preparing coffee at Ghien Banh Mi & Cafe"
      mediaAnimation="slide-up"
      mediaPosition="right"
      title="Frequently Asked Questions"
      description="Find quick answers to common questions about our menu, ingredients, and services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "rotated-rays-animated",
      }}
      text="Visit Us or Order Online Today!"
      buttons={[
        {
          text: "Get Directions",
          href: "https://www.google.com/maps",
        },
        {
          text: "Call Us",
          href: "tel:+1234567890",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Menu",
          items: [
            {
              label: "Banh Mi",
              href: "#full-menu",
            },
            {
              label: "Pho",
              href: "#full-menu",
            },
            {
              label: "Coffee",
              href: "#full-menu",
            },
            {
              label: "Drinks",
              href: "#full-menu",
            },
          ],
        },
        {
          title: "About Us",
          items: [
            {
              label: "Our Story",
              href: "#about",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
        {
          title: "Contact",
          items: [
            {
              label: "Location",
              href: "#contact",
            },
            {
              label: "Order Online",
              href: "#contact",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Ghien Banh Mi & Cafe. All rights reserved."
      bottomRightText="Made with passion."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
