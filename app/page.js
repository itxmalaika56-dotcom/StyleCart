import AnnouncementBar from "../components/AnnouncementBar";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Products from "../components/Products";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import NewArrivals from "../components/NewArrivals";
import BestSellers from "../components/BestSellers";
import SpecialOffers from "../components/SpecialOffers";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";

export default function Home() {
  return (
    <main>
      <AnnouncementBar />
      <Navbar />
      <Hero />
      <Categories />
      <NewArrivals />
      <Products />
      <BestSellers />
      <SpecialOffers />
      <Testimonials />
      <Newsletter />
      <Contact />
      <Footer />
      
    </main>
  );
}