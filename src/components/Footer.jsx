import { useState } from "react";

export default function Footer() {
  const [showLinks, setShowLinks] = useState(false);

  const socialLinks = [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/amitdubey-86bb5429b/" },
    { name: "GitHub", url: "https://github.com/amitdubey1305" },
    { name: "Email", url: "https:amitdubey@gmail.com" },
  ];

  return (
    <footer className="py-6 text-center text-gray-500 bg-gray-100">
      <div className="mb-4">© 2025 Amit Dubey. All rights reserved.</div>

      <button
        onClick={() => setShowLinks(!showLinks)}
        className="px-4 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
      >
        
        Contact Us
        
      </button>
 
      {showLinks && (
        <div className="mt-4 flex justify-center gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:text-indigo-800 font-medium transition"
            >
              {link.name}
            </a>
          ))}
          
        </div>
        
      )}
    </footer>
  );
}
