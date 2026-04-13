import React from 'react';
import * as Icons from 'lucide-react';

const socialLinks = [
  {
    // Hano dukoresha Icons.Github cyangwa Icons.GitHub niba imwe ibura
    icon: Icons.Github || Icons.GitHub || Icons.Globe, 
    url: "https://github.com/yourusername",
    label: "Github",
    hover: "hover:bg-purple-600",
  },
  {
    icon: Icons.Linkedin || Icons.Globe,
    url: "https://www.linkedin.com/in/shema-saxon-1799633b1/",
    label: "Linkedin",
    hover: "hover:bg-blue-600",
  },
  {
    icon: Icons.Twitter || Icons.Globe,
    url: "https://twitter.com/yourhandle",
    label: "Twitter",
    hover: "hover:bg-blue-400",
  },
];

const quickLinks = ["Home", "About", "Skills", "Projects", "Contact"];
const services = ["Full Stack Development", "React Applications", "Node.js APIs"];

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-3xl font-bold text-purple-400 mb-4">Social Media</h3>
            <div className="flex gap-4">
              {socialLinks.map((item, index) => {
                const IconComponent = item.icon;
                // Niba icon ibura, ntureke ngo urubuga rube umukara
                if (!IconComponent) return null;

                return (
                  <a
                    key={index}
                    href={item.url}
                    className={`w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center ${item.hover}`}
                  >
                    <IconComponent size={20} />
                  </a>
                );
              })}
            </div>
          </div>
          {/* Ibindi bice (Quick Links, etc.) */}
        </div>
      </div>
      <p>© {new Date().getFullYear()} Shema Saxon. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
