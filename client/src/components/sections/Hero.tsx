import { CalendarPlus, Phone, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { doctorInfo } from "@/lib/doctorData";

interface HeroProps {
  onBookAppointment: () => void;
}

export default function Hero({ onBookAppointment }: HeroProps) {
  const handleCall = () => {
    window.open(`tel:${doctorInfo.contact.phone}`, '_self');
  };

  return (
    <section className="pt-16 pb-20 hero-gradient relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[600px]">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Expert Neurological Care with 
                <span className="text-blue-600"> {doctorInfo.experience}</span> 
                of Experience
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                {doctorInfo.name}, DM Neurology - Specialized treatment for epilepsy, stroke, headache disorders, and movement disorders with compassionate, personalized care.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={onBookAppointment}
                className="bg-green-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg"
                size="lg"
              >
                <CalendarPlus className="mr-2 h-5 w-5" />
                Book Appointment
              </Button>
              <Button 
                onClick={handleCall}
                variant="outline"
                className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-600 hover:text-white transition-all"
                size="lg"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call Now
              </Button>
            </div>
            
            <div className="flex items-center space-x-6 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{doctorInfo.experience}</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{doctorInfo.rating}★</div>
                <div className="text-sm text-gray-600">Patient Rating</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{doctorInfo.totalReviews}+</div>
                <div className="text-sm text-gray-600">Reviews</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Professional medical consultation" 
              className="rounded-2xl shadow-2xl w-full h-auto" 
            />
            
            <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-lg">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center pulse-slow">
                  <CheckCircle className="text-white text-lg" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">Available Today</div>
                  <div className="text-xs text-gray-600">Multiple locations</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
