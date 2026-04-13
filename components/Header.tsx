import React from 'react';
import { Users, Coffee, Star } from 'lucide-react';

interface HeaderProps {
  logo: string;
  navigation: Array<{label: string; path: string}>;
}

const Header = (props: HeaderProps) => {
  const logo = props.logo || 'Elite Fitness Studio';
  const navigation = props.navigation || [];

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-primary" aria-label="Logo">{logo}</h1>
        <nav>
          <ul className="flex space-x-4">
            {navigation.map((item, index) => (
              <li key={index} className="hover:text-primary-dark">
                <a href={item.path} className="text-gray-700" aria-label={item.label}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;