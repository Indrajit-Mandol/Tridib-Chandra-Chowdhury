import { Brain, Facebook, Twitter, Linkedin } from "lucide-react";
import { doctorInfo } from "@/lib/doctorData";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <Brain className="text-white text-lg" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{doctorInfo.name}</h3>
                <p className="text-sm text-gray-400">{doctorInfo.title}</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Expert neurological care with {doctorInfo.experience} of experience. Specialized in epilepsy, stroke, headache disorders, and movement disorders.
            </p>
            <div className="flex space-x-4">
              <Facebook className="text-2xl text-gray-400 hover:text-blue-600 cursor-pointer transition-colors" />
              <Twitter className="text-2xl text-gray-400 hover:text-blue-600 cursor-pointer transition-colors" />
              <Linkedin className="text-2xl text-gray-400 hover:text-blue-600 cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <button 
                onClick={() => scrollToSection('about')}
                className="block text-gray-400 hover:text-white transition-colors text-left"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="block text-gray-400 hover:text-white transition-colors text-left"
              >
                Services
              </button>
              <button 
                onClick={() => scrollToSection('testimonials')}
                className="block text-gray-400 hover:text-white transition-colors text-left"
              >
                Reviews
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="block text-gray-400 hover:text-white transition-colors text-left"
              >
                Contact
              </button>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Specialties</h4>
            <div className="space-y-2 text-sm">
              <div className="text-gray-400">Epilepsy Treatment</div>
              <div className="text-gray-400">Stroke Care</div>
              <div className="text-gray-400">Headache Disorders</div>
              <div className="text-gray-400">Movement Disorders</div>
              <div className="text-gray-400">Neuromuscular Conditions</div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 {doctorInfo.name}. All rights reserved. | Professional medical website designed for patient care.</p>
        </div>
      </div>
    </footer>
  );
}
