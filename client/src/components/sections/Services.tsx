import { Brain, Activity, Zap, Eye, Dna, Move, Shield, Target } from "lucide-react";
import { doctorInfo } from "@/lib/doctorData";

const iconMap = {
  Brain,
  Activity, 
  Zap,
  Eye,
  Dna,
  Move,
  Shield,
  Target
};

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Neurological Specialties
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive care for a wide range of neurological conditions with advanced treatment approaches
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctorInfo.specialties.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap];
            
            return (
              <div key={index} className="bg-gray-50 p-6 rounded-xl card-hover">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <IconComponent className="text-white text-xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="text-blue-600 font-medium cursor-pointer hover:text-blue-700 transition-colors">
                  Learn More →
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
