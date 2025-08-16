import { FaLinkedin, FaInstagram, FaYoutube, FaBehance } from "react-icons/fa";

const brandData = {
  "siteName": "Delegme",
  "tagline": "Full-service digital creative agency.",
  "subcopy": "From concept to execution—we handle photography, videography, web development, content creation, branding, and everything digital your business needs.",
  "services": [
    "Photography & Videography",
    "Web Design & Development",
    "Content Writing & Strategy",
    "Brand Identity & Design",
    "Social Media Management",
    "Digital Marketing"
  ]
};

const socialLinks = [
  { href: "https://linkedin.com/company/delegme", icon: <FaLinkedin />, name: "LinkedIn" },
  { href: "https://instagram.com/delegme", icon: <FaInstagram />, name: "Instagram" },
  { href: "https://youtube.com/@delegme", icon: <FaYoutube />, name: "YouTube" },
  { href: "https://behance.net/delegme", icon: <FaBehance />, name: "Behance" },
];

const Footer = () => {
  return (
    <footer className="w-screen bg-black py-16 text-white">
      <div className="container mx-auto px-5 md:px-10">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <img 
              src="/Logo/Delegme-02-01 (1).webp" 
              alt="Delegme Logo" 
              className="mb-4 h-12 w-auto"
            />
            <h3 className="mb-2 font-zentry text-lg font-black uppercase">
              {brandData.siteName}
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              {brandData.tagline}
            </p>
            <p className="text-xs text-gray-500">
              {brandData.subcopy}
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 font-zentry text-sm font-black uppercase">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {brandData.services.slice(0, 6).map((service, index) => (
                <li key={index}>
                  <a href="#services" className="hover:text-white transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4 font-zentry text-sm font-black uppercase">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-white transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#careers" className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="mb-4 font-zentry text-sm font-black uppercase">
              Connect
            </h4>
            <div className="space-y-3">
              <p className="text-sm text-gray-400">
                <a href="mailto:hello@delegme.com" className="hover:text-white transition-colors">
                  hello@delegme.com
                </a>
              </p>
              <div className="flex gap-4">
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 transition-colors duration-300 hover:text-white"
                    aria-label={link.name}
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-8 md:flex-row">
          <p className="text-center text-sm text-gray-500 md:text-left">
            ©{new Date().getFullYear()} {brandData.siteName}. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
