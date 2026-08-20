"use client";

import { useState, useEffect } from "react";
import { 
  Menu, X, ChevronDown, Building, PenTool, Globe, Briefcase, FileCheck, ShieldAlert, Award,
  Phone, Mail 
} from "lucide-react";

export interface ServiceItem {
  name: string;
  href: string;
  desc: string;
  icon: React.ComponentType<any>;
}

export const servicesList: ServiceItem[] = [
  {
    name: "Structural Engineering",
    href: "#services-structural",
    desc: "Safe, efficient designs using advanced ETABS/STAAD analysis.",
    icon: Building,
  },
  {
    name: "Architecture",
    href: "#services-architecture",
    desc: "Premium, functional planning and 3D architectural elevations.",
    icon: PenTool,
  },
  {
    name: "Infrastructure Engineering",
    href: "#services-infrastructure",
    desc: "Bridges, roads, and utilities built for longevity.",
    icon: Globe,
  },
  {
    name: "Civil Engineering Consultancy",
    href: "#services-civil",
    desc: "Feasibility studies, soil reports, and site investigations.",
    icon: Briefcase,
  },
  {
    name: "Project Management Consultancy",
    href: "#services-pmc",
    desc: "End-to-end site quality monitoring and cost controls.",
    icon: Award,
  },
  {
    name: "Government Approvals",
    href: "#services-approvals",
    desc: "Building permissions, municipal sanctions, and approvals.",
    icon: FileCheck,
  },
  {
    name: "Structural Safety Services",
    href: "#services-safety",
    desc: "Stability audits, NDT testing, and retrofitting designs.",
    icon: ShieldAlert,
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About SEC", href: "#about" },
    { name: "Expertise", href: "#services", hasDropdown: true },
    { name: "Industries", href: "#industries" },
    { name: "Workflow", href: "#workflow" },
    { name: "Software", href: "#software" },
    { name: "Why SEC", href: "#why-sec" },
    { name: "Project Sectors", href: "#projects" },
    { name: "Company Values", href: "#values" },
    { name: "Contact", href: "#contact" },
  ];

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setServicesOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = scrolled ? 80 : 120; // adjust height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = targetElement.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col transition-all duration-300">
      
      {/* Top Navy Contact Bar (Mockup Style) */}
      <div className="bg-navy text-white text-[11px] font-sans py-2.5 px-4 sm:px-6 lg:px-8 border-b border-slate-800 flex justify-between items-center z-50">
        <div className="flex space-x-6">
          <a href="tel:+917989396656" className="flex items-center space-x-1.5 hover:text-orange transition-colors">
            <Phone className="w-3.5 h-3.5 text-orange" />
            <span>+91 79893 96656</span>
          </a>
          <a href="mailto:structuraledgeconstants@gmail.com" className="flex items-center space-x-1.5 hover:text-orange transition-colors">
            <Mail className="w-3.5 h-3.5 text-orange" />
            <span>structuraledgeconstants@gmail.com</span>
          </a>
        </div>
        <div className="hidden sm:block">
          <a 
            href="#contact" 
            onClick={(e) => handleScrollToSection(e, "#contact")} 
            className="px-3.5 py-1 rounded bg-orange hover:bg-orange/90 text-white font-semibold transition-colors uppercase tracking-wider text-[9px]"
          >
            Company Profile
          </a>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "glass shadow-md py-3 bg-white/95 border-b border-card-border"
            : "bg-white/90 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <a href="#home" onClick={(e) => handleScrollToSection(e, "#home")} className="flex items-center space-x-3 sm:space-x-4 group focus:outline-none">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 overflow-hidden rounded-lg bg-white shadow-md border border-slate-100 flex items-center justify-center shrink-0">
                <img
                  src="/logo.jpg"
                  alt="SEC Logo"
                  className="object-contain w-full h-full scale-[1.15]"
                />
              </div>
              <div className="flex flex-col justify-center">
                <div className="font-heading font-extrabold text-xl sm:text-2xl leading-tight tracking-wider text-navy flex items-center">
                  <span>STRUCTURAL</span>
                  <span className="text-orange ml-1.5">EDGE</span>
                </div>
                <span className="text-[10px] sm:text-[12px] tracking-[0.22em] font-sans font-semibold text-steel uppercase leading-none mt-1">
                  Consultants
                </span>
                <span className="text-[8px] sm:text-[9px] font-sans text-steel tracking-wider italic mt-1 leading-none">
                  The Edge of Engineering Excellence
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => {
                if (link.hasDropdown) {
                  return (
                    <div
                      key={link.name}
                      className="relative group"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      <a
                        href={link.href}
                        onClick={(e) => handleScrollToSection(e, link.href)}
                        className="flex items-center space-x-1 px-3 py-2 rounded-md font-sans text-sm font-semibold transition-colors hover:text-orange text-navy focus:outline-none"
                      >
                        <span>{link.name}</span>
                        <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                      </a>

                      {/* Mega Menu Dropdown */}
                      <div
                        className={`absolute left-1/2 -translate-x-1/2 top-full w-[600px] bg-white rounded-xl shadow-2xl border border-card-border p-6 grid grid-cols-2 gap-4 transition-all duration-200 origin-top ${
                          servicesOpen
                            ? "opacity-100 scale-100 visible"
                            : "opacity-0 scale-95 invisible pointer-events-none"
                        }`}
                      >
                        <div className="col-span-2 pb-2 border-b border-slate-100">
                          <p className="font-heading text-xs font-bold uppercase tracking-wider text-orange">
                            Engineering & Design Services
                          </p>
                        </div>
                        {servicesList.map((service) => {
                          const Icon = service.icon;
                          return (
                            <a
                              key={service.name}
                              href={service.href}
                              onClick={(e) => handleScrollToSection(e, service.href)}
                              className="flex items-start space-x-3 p-2 rounded-lg hover:bg-slate-50 transition-colors"
                            >
                              <div className="flex-shrink-0 p-2 rounded-md bg-orange/10 text-orange">
                                <Icon className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="font-heading text-xs font-bold text-navy">
                                  {service.name}
                                </h4>
                                <p className="text-[11px] text-steel mt-0.5 line-clamp-2">
                                  {service.desc}
                                </p>
                              </div>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  );
                }

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleScrollToSection(e, link.href)}
                    className="px-3 py-2 rounded-md font-sans text-sm font-semibold transition-colors hover:text-orange text-navy focus:outline-none"
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

            {/* Mobile Toggle */}
            <div className="lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md text-navy hover:bg-slate-100 focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-y-0 right-0 z-45 w-full sm:w-80 bg-white shadow-2xl border-l border-card-border p-6 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mt-28 flex flex-col space-y-4 overflow-y-auto pr-2 max-h-[calc(100vh-200px)]">
          {navLinks.map((link) => {
            if (link.hasDropdown) {
              return (
                <div key={link.name} className="flex flex-col space-y-2">
                  <span className="font-sans text-base font-bold text-navy px-3 py-2">
                    {link.name}
                  </span>
                  <div className="pl-4 border-l border-orange/30 flex flex-col space-y-2">
                    {servicesList.map((service) => (
                      <a
                        key={service.name}
                        href={service.href}
                        onClick={(e) => handleScrollToSection(e, service.href)}
                        className="px-3 py-1.5 font-sans text-sm text-steel hover:text-orange"
                      >
                        {service.name}
                      </a>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollToSection(e, link.href)}
                className="px-3 py-2 rounded-md font-sans text-base font-bold transition-colors hover:text-orange text-navy"
              >
                {link.name}
              </a>
            );
          })}
        </div>

        <div className="pt-6 border-t border-slate-100">
          <a
            href="#contact"
            onClick={(e) => handleScrollToSection(e, "#contact")}
            className="w-full inline-flex items-center justify-center px-4 py-3 rounded-lg bg-orange hover:bg-orange/90 text-white font-sans text-sm font-bold shadow-md transition-colors"
          >
            Contact Office
          </a>
        </div>
      </div>
      
    </header>
  );
}

