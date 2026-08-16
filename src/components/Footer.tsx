import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";



export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Why SEC", href: "#why-sec" },
    { name: "Leadership", href: "#leadership" },
  ];

  const servicesList = [
    { name: "Structural Engineering", href: "#services-structural" },
    { name: "Architecture & Planning", href: "#services-architecture" },
    { name: "Infrastructure Engineering", href: "#services-infrastructure" },
    { name: "Civil Consultancy", href: "#services-civil" },
    { name: "Project Management (PMC)", href: "#services-pmc" },
    { name: "Structural Safety Audits", href: "#services-safety" },
  ];

  return (
    <footer className="bg-navy text-white pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand Column */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-3 group">
              <div className="relative w-12 h-12 overflow-hidden rounded-md bg-white p-0.5 shadow-sm flex items-center justify-center">
                <img
                  src="/logo.jpg"
                  alt="SEC Logo"
                  className="object-contain w-full h-full"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg leading-tight tracking-wider text-white">
                  STRUCTURAL EDGE
                </span>
                <span className="text-[9px] tracking-[0.22em] font-sans font-semibold text-orange uppercase">
                  Consultants
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-300 max-w-xs leading-relaxed">
              Leading engineering design firm specializing in structural integrity, architectural planning, and end-to-end civil project consultancy.
            </p>

          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-orange">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group flex items-center text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-orange mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-orange">
              Our Services
            </h3>
            <ul className="space-y-2">
              {servicesList.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group flex items-center text-sm text-gray-300 hover:text-white transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-orange mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Details Column */}
          <div className="flex flex-col space-y-4">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-orange">
              Office Location
            </h3>
            <div className="rounded-lg overflow-hidden border border-slate-800 h-28 w-full relative">
              <iframe
                title="Office Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243647.34203774648!2d78.24322960613271!3d17.41229980072044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78068859702!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-orange flex-shrink-0 mt-0.5" />
                <span>Santosh Nagar, Hyderabad – 500059</span>
              </div>
              <div className="flex items-start space-x-2">
                <Phone className="w-4 h-4 text-orange flex-shrink-0 mt-0.5" />
                <div className="flex flex-col text-xs text-gray-300">
                  <a href="tel:+917989396656" className="hover:text-white">Office Contact: +91 79893 96656</a>
                  <a href="tel:+919010166416" className="hover:text-white mt-1">Founder (D. Vydik): +91 90101 66416</a>
                  <a href="tel:+918367489212" className="hover:text-white mt-1">Co-Founder (S. Irfan): +91 83674 89212</a>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-orange flex-shrink-0" />
                <a href="mailto:Vydik19@gmail.com" className="hover:text-white transition-colors">Vydik19@gmail.com</a>
              </div>
            </div>
          </div>
          
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} Structural Edge Consultants. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#home" className="hover:text-white transition-colors">Back to Top</a>
            <a href="#about" className="hover:text-white transition-colors">About SEC</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
