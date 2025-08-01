import { Stethoscope, Activity, Pill, Microscope, Heart, Brain, Shield, Zap } from "lucide-react";

export default function FloatingMedicalElements() {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Large floating icons with reduced opacity */}
      <div className="absolute top-20 left-10 text-5xl text-blue-600/10 medical-icon-float">
        <Stethoscope />
      </div>
      <div className="absolute top-40 right-20 text-4xl text-blue-600/10 medical-icon-float">
        <Activity />
      </div>
      <div className="absolute top-60 left-1/3 text-3xl text-blue-600/10 medical-icon-float">
        <Brain />
      </div>
      <div className="absolute bottom-40 left-20 text-4xl text-blue-600/10 medical-icon-float">
        <Pill />
      </div>
      <div className="absolute bottom-20 right-10 text-5xl text-blue-600/10 medical-icon-float">
        <Microscope />
      </div>
      <div className="absolute bottom-60 right-1/3 text-3xl text-blue-600/10 medical-icon-float">
        <Heart />
      </div>
      <div className="absolute top-1/2 left-5 text-3xl text-blue-600/10 medical-icon-float">
        <Shield />
      </div>
      <div className="absolute top-1/3 right-5 text-4xl text-blue-600/10 medical-icon-float">
        <Zap />
      </div>
      
      {/* Subtle background gradient circles */}
      <div className="absolute top-10 right-1/4 w-32 h-32 bg-blue-100/30 rounded-full blur-xl medical-icon-float"></div>
      <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-green-100/20 rounded-full blur-xl medical-icon-float"></div>
      <div className="absolute top-1/2 right-20 w-24 h-24 bg-blue-200/20 rounded-full blur-xl medical-icon-float"></div>
    </div>
  );
}
