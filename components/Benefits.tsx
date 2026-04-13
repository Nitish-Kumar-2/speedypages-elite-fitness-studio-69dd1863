import React from 'react';
import { Users, Trophy, Heart } from 'lucide-react';

interface BenefitsProps {
  title?: string;
  benefits: Array<{icon: string; title: string; description: string}>;
}

const iconMap: Record<string, React.ElementType> = {
  'Users': Users,
  'Trophy': Trophy,
  'Heart': Heart
};

const Benefits = (props: BenefitsProps) => {
  const title = props.title || 'Discover the Benefits of Elite Fitness';
  const benefits = props.benefits || [];

  return (
    <section className="py-12 px-4 md:py-16">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-8">{title}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = iconMap[benefit.icon] || Trophy;
            return (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <IconComponent className="w-6 h-6 text-primary mb-4" aria-hidden="true" />
                <h3 className="text-xl font-semibold text-gray-800">{benefit.title}</h3>
                <p className="text-gray-600 mt-2">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;