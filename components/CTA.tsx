import React from 'react';
import { Coffee, Users, Star } from 'lucide-react';

interface CTAProps {
  title: string;
  description: string;
  primaryButton: string;
  secondaryButton?: string;
}

const CTA = (props: CTAProps) => {
  const title = props.title || 'Join Us Today!';
  const description = props.description || 'Experience the best fitness solutions tailored just for you.';
  const primaryButton = props.primaryButton || 'Get Started';
  const secondaryButton = props.secondaryButton || 'Learn More';

  return (
    <div className="bg-gradient-to-br from-green-500 to-green-700 text-white py-12 px-4 md:py-16">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">{title}</h2>
        <p className="text-lg mb-6">{description}</p>
        <div className="flex justify-center space-x-4">
          <button className="px-6 py-3 bg-white text-green-700 rounded-lg hover:bg-gray-200 transition-colors">{primaryButton}</button>
          <button className="px-6 py-3 bg-transparent border border-white text-white rounded-lg hover:bg-white hover:text-green-700 transition-colors">{secondaryButton}</button>
        </div>
      </div>
    </div>
  );
};

export default CTA;