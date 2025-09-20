import React from 'react';
import { GraduationCap, Users, Award } from 'lucide-react';

interface HeroProps {
  onNavigate: (section: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section id="home" className="relative bg-gradient-to-br from-[#034f02] to-[#065804] text-white py-32">
      <div className="absolute inset-0 bg-black opacity-10"></div>
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up animate-delay-100">
            Welcome to Ethiopian Aviation University
          </h1>
          <p className="text-xl md:text-2xl mb-12 text-green-100 animate-fade-in-up animate-delay-200">
            Pioneer Of Aviation Excellence
          </p>
          <button
            onClick={() => onNavigate('registration')}
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg animate-fade-in-up animate-delay-300"
          >
            Register Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;