'use client';
import React, { useState } from 'react';
import { Mail } from 'lucide-react';

interface NewsletterProps {
  title: string;
  description: string;
  buttonText: string;
}

const Newsletter = (props: NewsletterProps) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription logic
    console.log(`Subscribed with email: ${email}`);
  };

  const title = props.title || 'Join Our Community';
  const description = props.description || 'Subscribe to our newsletter for the latest updates and fitness tips.';
  const buttonText = props.buttonText || 'Subscribe';

  return (
    <div className="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto">
      <h2 className="text-4xl font-bold text-gray-900 mb-4">{title}</h2>
      <p className="text-gray-700 mb-6">{description}</p>
      <form onSubmit={handleSubmit} aria-label="Newsletter Subscription Form">
        <div className="flex items-center mb-4">
          <Mail className="w-6 h-6 text-primary mr-2" aria-hidden="true" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 border border-gray-300 rounded-lg p-2 mr-2"
            aria-label="Email Address"
          />
          <button type="submit" className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors">{buttonText}</button>
        </div>
      </form>
    </div>
  );
};

export default Newsletter;