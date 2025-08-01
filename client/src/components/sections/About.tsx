import { GraduationCap, Award, Trophy } from "lucide-react";
import { doctorInfo } from "@/lib/doctorData";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Meet {doctorInfo.name}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Renowned neurologist with extensive expertise in treating complex neurological conditions
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-gray-900">Qualifications & Experience</h3>
              <div className="space-y-3">
                {doctorInfo.qualifications.map((qualification, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <GraduationCap className="text-blue-600 h-5 w-5" />
                    <span className="text-gray-700">{qualification}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-gray-900">Professional Memberships</h3>
              <div className="grid grid-cols-2 gap-3">
                {doctorInfo.memberships.map((membership, index) => (
                  <div key={index} className="bg-white p-3 rounded-lg shadow-sm">
                    <div className="text-sm font-medium text-gray-900">{membership.name}</div>
                    <div className="text-xs text-gray-600">{membership.fullName}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Awards & Recognition</h3>
              </div>
              
              <div className="space-y-4">
                {doctorInfo.awards.slice(0, 2).map((award, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Trophy className="text-yellow-500 mt-1 h-5 w-5" />
                    <div>
                      <div className="font-medium text-gray-900">{award}</div>
                      {index === 1 && (
                        <div className="text-sm text-gray-600">Research excellence in stroke and movement disorders</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="border-t pt-4">
                <div className="text-sm text-gray-600 text-center">
                  {doctorInfo.awards[2]}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
