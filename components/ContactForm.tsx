'use client';
import React, { useState } from 'react';
import { Mail, Phone, Users } from 'lucide-react';

interface ContactFormProps {
  title: string;
  subtitle?: string;
}

const ContactForm = (props: ContactFormProps) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
  };

  return (
    <div className='max-w-6xl mx-auto py-12 px-4 md:py-16'>
      <h2 className='text-4xl font-bold text-gray-900'>{props.title}</h2>
      {props.subtitle && <p className='text-lg text-gray-600'>{props.subtitle}</p>}
      <form onSubmit={handleSubmit} className='bg-white rounded-lg shadow-md p-6 mt-6'>
        <div className='mb-4'>
          <label htmlFor='name' className='block text-gray-700'>
            <Users className='w-6 h-6 text-primary inline-block mr-2' />
            Name
          </label>
          <input type='text' id='name' value={name} onChange={(e) => setName(e.target.value)} required className='border border-gray-300 rounded-lg p-2 w-full' />
        </div>
        <div className='mb-4'>
          <label htmlFor='email' className='block text-gray-700'>
            <Mail className='w-6 h-6 text-primary inline-block mr-2' />
            Email
          </label>
          <input type='email' id='email' value={email} onChange={(e) => setEmail(e.target.value)} required className='border border-gray-300 rounded-lg p-2 w-full' />
        </div>
        <div className='mb-4'>
          <label htmlFor='message' className='block text-gray-700'>
            <Phone className='w-6 h-6 text-primary inline-block mr-2' />
            Message
          </label>
          <textarea id='message' value={message} onChange={(e) => setMessage(e.target.value)} required className='border border-gray-300 rounded-lg p-2 w-full h-32' />
        </div>
        <button type='submit' className='px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark'>Send Message</button>
      </form>
    </div>
  );
};

export default ContactForm;