import AboutFeaturesSplit from '@/components/sections/about/AboutFeaturesSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSimple from '@/components/sections/faq/FaqSimple';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import FeaturesMediaCards from '@/components/sections/features/FeaturesMediaCards';
import HeroBillboardBrand from '@/components/sections/hero/HeroBillboardBrand';
import MetricsSimpleCards from '@/components/sections/metrics/MetricsSimpleCards';
import TestimonialMarqueeOverlayCards from '@/components/sections/testimonial/TestimonialMarqueeOverlayCards';
import { Apple, Milk, Wheat } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBillboardBrand
      brand="Freshness Guaranteed, Delivered to You."
      description="Sony KMB Market brings the finest exotic spices, fresh produce, and pantry staples directly to your doorstep in San Secondo Parmense."
      primaryButton={{
        text: "Shop Fresh Now",
        href: "#products",
      }}
      secondaryButton={{
        text: "View Deals",
        href: "#deals",
      }}
      imageSrc="https://images.pexels.com/photos/9070106/pexels-photo-9070106.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=9070106"
    />
    </SectionErrorBoundary>
  </div>

  <div id="categories" data-section="categories">
    <SectionErrorBoundary name="categories">
          <AboutFeaturesSplit
      tag="Shop by Category"
      title="Explore Our Fresh Aisles"
      description="Discover a huge variety of choices ranging from exotic spices to daily household essentials."
      items={[
        {
          icon: Apple,
          title: "Fruits & Vegetables",
          description: "Organic and conventional fresh produce daily.",
        },
        {
          icon: Milk,
          title: "Dairy & Eggs",
          description: "Fresh milk, eggs, and dairy products.",
        },
        {
          icon: Wheat,
          title: "Pantry & Grains",
          description: "Premium basmati rice and cooking staples.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/good-looking-woman-standing-front-vegetable-shelves-choosing-what-buy_342744-1117.jpg"
    />
    </SectionErrorBoundary>
  </div>

  <div id="deals" data-section="deals">
    <SectionErrorBoundary name="deals">
          <FeaturesMediaCards
      tag="Limited Time"
      title="Weekly Flash Deals"
      description="Grab these fresh savings before the clock runs out."
      items={[
        {
          title: "Fresh Organic Apples",
          description: "Buy 1 get 1 free today.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-green-apples-with-different-fruits-like-pear-peach-bucket-green-surface_141793-13859.jpg",
        },
        {
          title: "Basmati Rice Pack",
          description: "15% off large bags this week.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-indian-food-with-sari-frame_23-2148747666.jpg",
        },
        {
          title: "Coconut Milk",
          description: "Stock up and save 20%.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-selection-exotic-fruits-table_23-2148482330.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="products" data-section="products">
    <SectionErrorBoundary name="products">
          <FeaturesImageBento
      tag="Bestsellers"
      title="Daily Essentials"
      description="Our most loved products by local shoppers."
      items={[
        {
          title: "Fresh Broccoli",
          description: "Crunchy & nutrient-packed.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-green-broccoli-fresh-ripe-isolated-grey_140725-13470.jpg",
        },
        {
          title: "Exotic Spice Blends",
          description: "Authentic Indian flavor.",
          imageSrc: "http://img.b2bpic.net/free-photo/spices-shop-marrakech_268835-3976.jpg",
        },
        {
          title: "Farm Fresh Eggs",
          description: "Free-range and local.",
          imageSrc: "http://img.b2bpic.net/free-photo/basket-full-fresh-white-chicken-eggs-marble_114579-52366.jpg",
        },
        {
          title: "Artisanal Bread",
          description: "Baked fresh every morning.",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-bread-wheat-black-background_23-2148288110.jpg",
        },
        {
          title: "Seasonal Fruits",
          description: "Picked at peak ripeness.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-fresh-red-apples-ripe-mellow-fruits-dark-blue-desk-many-fruit-red-fresh-plant-color-tree_140725-99562.jpg",
        },
        {
          title: "Cooking Staples",
          description: "High-quality grains.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-rice-meal-uncooked-rice-with-spoon-notebook_140725-134554.jpg",
        },
        {
          title: "Dairy Essentials",
          description: "Essential pantry items.",
          imageSrc: "http://img.b2bpic.net/free-photo/bottom-view-fresh-vegetables-red-pepper-powder-small-bowl-wooden-spoon-oil-bottle-table-copy-place_140725-148130.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsSimpleCards
      tag="Trust"
      title="Serving Our Community"
      description="Trusted by hundreds of families in the Parma province."
      metrics={[
        {
          value: "100+",
          description: "Products Available",
        },
        {
          value: "5.0",
          description: "Customer Rating",
        },
        {
          value: "100%",
          description: "Freshness Guaranteed",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <FaqSimple
      tag="Sony KMB Market"
      title="About Us"
      description="We specialize in both everyday groceries and unique exotic cuisine, making us a local favorite for diverse shopping needs."
      items={[
        {
          question: "Do you deliver to my area?",
          answer: "Yes, we serve the San Secondo Parmense area and nearby regions.",
        },
        {
          question: "What are your opening hours?",
          answer: "We are open daily until 8:30 PM.",
        },
        {
          question: "Do you offer exotic cuisine items?",
          answer: "Absolutely! We carry a wide selection of Indian spices, Basmati rice, and coconut milk.",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialMarqueeOverlayCards
      tag="Reviews"
      title="What Our Customers Say"
      description="Community feedback about our selection and service."
      testimonials={[
        {
          name: "Shub Ram",
          role: "Shopper",
          company: "Local",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-supermarket-beautiful-young-woman-shopping-supermarket-buying-fresh-organic-vegetables_169016-1809.jpg",
        },
        {
          name: "Ombretta Corradi",
          role: "Local Guide",
          company: "Parma",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-zero-waste-shop-clerk_482257-91079.jpg",
        },
        {
          name: "Jonny Giacomelli",
          role: "Local Guide",
          company: "San Secondo",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-looking-his-new-shirt_23-2148303842.jpg",
        },
        {
          name: "Anonymous",
          role: "Customer",
          company: "Local",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/elderly-woman-shopping-customer-day_23-2151638463.jpg",
        },
        {
          name: "Happy Shopper",
          role: "Customer",
          company: "Parma",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-woman-working-zero-waste-supermarket-adding-pantry-staples-shelves-cheerful-merchant-restocks-local-grocery-store-with-organic-food-reusable-jars-close-up_482257-70907.jpg",
        },
      ]}
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Visit Us"
      text="Ready for some fresh grocery shopping? Visit our store at Via G. Matteotti, 49 or call us today at 351 261 7506."
      primaryButton={{
        text: "Get Directions",
        href: "#",
      }}
      secondaryButton={{
        text: "Call Now",
        href: "tel:3512617506",
      }}
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
