import { Star } from "lucide-react";
import { doctorInfo } from "@/lib/doctorData";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Patient Testimonials
          </h2>
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="text-yellow-400 fill-current h-5 w-5" />
              ))}
            </div>
            <span className="text-2xl font-bold text-gray-900">{doctorInfo.rating}/5</span>
            <span className="text-gray-600">({doctorInfo.totalReviews}+ Reviews)</span>
          </div>
          <p className="text-xl text-gray-600">
            Real feedback from patients who experienced exceptional neurological care
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctorInfo.testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg card-hover">
              <div className="flex items-center mb-4">
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current h-4 w-4" />
                  ))}
                </div>
                <span className="ml-2 text-sm text-gray-600">Verified Patient</span>
              </div>
              <p className="text-gray-700 mb-4 italic">
                "{testimonial.text}"
              </p>
              <div className="text-sm text-gray-600">
                - {testimonial.patient}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
