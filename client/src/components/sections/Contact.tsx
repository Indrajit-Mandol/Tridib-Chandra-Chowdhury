import { Hospital, Building, Clock, DollarSign, MapPin, Phone, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { doctorInfo } from "@/lib/doctorData";

const iconMap = {
  Hospital,
  Building
};

interface ContactProps {
  onBookAppointment: (location?: string) => void;
}

export default function Contact({ onBookAppointment }: ContactProps) {
  const handleCall = () => {
    window.open(`tel:${doctorInfo.contact.phone}`, '_self');
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Book Your Consultation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Multiple convenient locations across Kolkata with flexible scheduling options
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {doctorInfo.locations.map((location, index) => {
            const IconComponent = iconMap[location.icon as keyof typeof iconMap];
            
            return (
              <div key={index} className="bg-gray-50 p-6 rounded-xl card-hover">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                    <IconComponent className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{location.name}</h3>
                    <p className="text-sm text-gray-600">{location.type}</p>
                  </div>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-start space-x-3">
                    <MapPin className="text-blue-600 mt-1 h-4 w-4" />
                    <div className="text-sm text-gray-700 whitespace-pre-line">
                      {location.address}
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="text-blue-600 h-4 w-4" />
                    <div className="text-sm text-gray-700">{location.timing}</div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <DollarSign className="text-blue-600 h-4 w-4" />
                    <div className="text-sm text-gray-700">Consultation: ₹{location.fee}</div>
                  </div>
                </div>
                
                <Button 
                  onClick={() => onBookAppointment(location.name)}
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  Book at {location.name}
                </Button>
              </div>
            );
          })}
        </div>
        
        <div className="bg-blue-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Need Immediate Assistance?</h3>
          <p className="text-lg mb-6 opacity-90">
            Call directly or book online through our partner platforms
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handleCall}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <Phone className="mr-2 h-4 w-4" />
              {doctorInfo.contact.phone}
            </Button>
            <Button 
              onClick={() => onBookAppointment()}
              variant="outline"
              className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              <Calendar className="mr-2 h-4 w-4" />
              Online Booking
            </Button>
          </div>
          
          <div className="mt-6 pt-6 border-t border-blue-400">
            <p className="text-sm opacity-80">
              Also available on: {doctorInfo.contact.platforms.join(' • ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
