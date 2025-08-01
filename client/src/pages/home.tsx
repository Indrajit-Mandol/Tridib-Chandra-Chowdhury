import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import FloatingMedicalElements from "@/components/three/FloatingMedicalElements";
import BookingModal from "@/components/BookingModal";

export default function Home() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<string | undefined>();

  const handleBookAppointment = (location?: string) => {
    setSelectedLocation(location);
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
    setSelectedLocation(undefined);
  };

  return (
    <div className="min-h-screen bg-white">
      <FloatingMedicalElements />
      <Navigation onBookAppointment={handleBookAppointment} />
      <Hero onBookAppointment={handleBookAppointment} />
      <About />
      <Services />
      <Testimonials />
      <Contact onBookAppointment={handleBookAppointment} />
      <Footer />
      
      <BookingModal 
        isOpen={isBookingModalOpen}
        onClose={handleCloseBookingModal}
        selectedLocation={selectedLocation}
      />
    </div>
  );
}
