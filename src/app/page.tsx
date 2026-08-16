"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { 
  ArrowRight, Award, Shield, Timer, Landmark, Settings, HardHat, Compass, Users, 
  CheckCircle2, Globe, ShieldCheck, Heart, Eye, Target, 
  FileCheck, MapPin, Phone, Mail, MessageSquare, Download, Send, AlertCircle,
  Building, PenTool, Briefcase, ShieldAlert, Sparkles, Activity, GraduationCap,
  Layers, Package, Wrench, Zap, HelpCircle, Check
} from "lucide-react";
import Preloader from "@/components/Preloader";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import BlueprintAnimation from "@/components/BlueprintAnimation";

// Utility Component: Animated Counter Number
function CounterNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      if (start === end) return;

      const duration = 2000; // ms
      const incrementTime = Math.max(Math.floor(duration / end), 10);
      const timer = setInterval(() => {
        start += Math.ceil(end / 100);
        if (start >= end) {
          clearInterval(timer);
          setCount(end);
        } else {
          setCount(start);
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-heading font-bold text-3xl md:text-4xl text-orange">
      {count}
      {suffix}
    </span>
  );
}

export default function Home() {
  const [hoveredValue, setHoveredValue] = useState<number>(0);
  const [activeWorkflow, setActiveWorkflow] = useState<number>(0);

  const stats = [
    { label: "M.Tech structural Experts", value: 5, suffix: "+", icon: HardHat },
    { label: "Projects Designed", value: 150, suffix: "+", icon: Building },
    { label: "Years Combined Experience", value: 12, suffix: "+", icon: Timer },
    { label: "IS Compliance Checkpoints", value: 45, suffix: "+", icon: CheckCircle2 },
    { label: "Client Satisfaction", value: 99, suffix: "%", icon: Award },
  ];

  const services = [
    {
      id: "services-structural",
      name: "Structural Engineering",
      icon: Building,
      desc: "Safe, efficient, and economical structural designs for high-rise buildings, residential complexes, and industrial warehouses using state-of-the-art finite element analysis.",
      deliverables: [
        "3D Finite Element Analysis & Modeling",
        "Foundation & Sub-structure Design",
        "Seismic & Wind Load Resistant Designs",
        "Detailed Good-for-Construction (GFC) Drawings"
      ]
    },
    {
      id: "services-infrastructure",
      name: "Infrastructure Engineering",
      icon: Globe,
      desc: "Robust infrastructure designs ensuring longevity, efficient traffic flow, and structural safety across public and private infrastructure sectors.",
      deliverables: [
        "Hydrological & Drainage Modeling",
        "Bridges, Culverts & Flyover Planning",
        "Roadway Geometry & Layout Designing",
        "Subgrade & Soil Reinforcement Engineering"
      ]
    },
    {
      id: "services-architecture",
      name: "Architecture",
      icon: PenTool,
      desc: "Modern, functional, and aesthetically-pleasing architectural blueprints and 3D visualization that conform to modern zoning codes and municipal regulations.",
      deliverables: [
        "Concept Floor Plans & Master Layouts",
        "3D High-Fidelity Exterior Elevations",
        "Space Optimization & Zoning Compliance",
        "GHMC/HMDA Municipal Sanction Drawings"
      ]
    },
    {
      id: "services-civil",
      name: "Civil Engineering Consultancy",
      icon: Briefcase,
      desc: "Techno-economic feasibility audits, precise quantity calculations, and detailed project costing reports to streamline project bidding and execution.",
      deliverables: [
        "Techno-Economic Feasibility Audits",
        "Detailed Project Reports (DPR)",
        "Bill of Quantities (BOQ) & Estimations",
        "Soil Investigation Analysis & Reports"
      ]
    },
    {
      id: "services-pmc",
      name: "Project Management Consultancy",
      icon: Award,
      desc: "End-to-end site supervision, materials testing, and quality control systems to ensure delivery strictly within budget limits and project schedules.",
      deliverables: [
        "Comprehensive Site Quality Monitoring",
        "Material Strength & Mix Ratios Inspection",
        "Project Scheduling & Cost Control Systems",
        "Contractor Bill Verification & Approvals"
      ]
    },
    {
      id: "services-approvals",
      name: "Government Approvals",
      icon: FileCheck,
      desc: "Fast-tracked administrative approvals, municipal permissions, and NOC documents required for commencement and completion certificates.",
      deliverables: [
        "GHMC & HMDA Permission Filing",
        "Municipal Building Stability Certifications",
        "Fire & Environmental NOC Coordination",
        "Occupancy Certificate (OC) Documentation"
      ]
    },
    {
      id: "services-safety",
      name: "Structural Safety Services",
      icon: ShieldAlert,
      desc: "Visual distress mapping, Non-Destructive Testing (NDT), and structural strengthening design layouts for distressed or aging concrete and steel setups.",
      deliverables: [
        "Visual Structural Defect & Crack Mapping",
        "Rebar Scan & Concrete Core NDT Analysis",
        "Carbon-Fiber Wrapping Retrofit Schemes",
        "Authorized Structural Stability Certificates"
      ]
    },
  ];

  const industries = [
    { name: "Residential", icon: Building, desc: "High-rise apartments, gated communities, and housing schemes requiring optimized structural frames." },
    { name: "Commercial", icon: Briefcase, desc: "Malls, retail spaces, office blocks, and corporate parks prioritizing open-plan spatial layouts." },
    { name: "Industrial", icon: Settings, desc: "Heavy fabrication shops, process plants, and factories designed to handle crane loads and machinery vibrations." },
    { name: "Healthcare", icon: Activity, desc: "Hospitals, medical labs, and diagnostic centers requiring heavy machinery floor stability." },
    { name: "Educational", icon: GraduationCap, desc: "Schools, university campuses, auditoriums, and labs emphasizing high occupancy safety." },
    { name: "Government", icon: Landmark, desc: "Municipal buildings, civic infrastructure, and public parks designed to local building codes." },
    { name: "Infrastructure", icon: Layers, desc: "Highways, flyovers, drainage systems, and bridges bridging city sectors." },
    { name: "Hospitality", icon: MapPin, desc: "Hotels, resorts, and convention spaces blending architectural aesthetics with structural spans." },
    { name: "Luxury Homes", icon: Sparkles, desc: "Custom villas, farmhouses, and penthouses matching high-end architectural elevations." },
    { name: "Warehouses", icon: Package, desc: "Pre-Engineered Buildings (PEB) and logistics parks optimized for maximum storage volume." },
  ];

  const softwareList = [
    { name: "ETABS", type: "Analysis & Design", desc: "Building system analysis." },
    { name: "STAAD.Pro", type: "General Structural", desc: "Industrial frames design." },
    { name: "SAFE", type: "Foundations & Slabs", desc: "Mat & raft slab stability." },
    { name: "AutoCAD", type: "2D Drafting", desc: "General layout detailing." },
    { name: "Revit", type: "BIM Modeling", desc: "3D structural coordination." },
    { name: "Tekla", type: "Steel Detailing", desc: "Fabrication wireframes & shapes." },
    { name: "SAP2000", type: "Complex Geometries", desc: "Static and dynamic stress analysis." },
    { name: "CSI Bridge", type: "Bridge Modeling", desc: "Bridge structure load-bearing test." },
    { name: "Civil 3D", type: "Civil Infrastructure", desc: "Roadway design & grading layout." },
    { name: "MS Project", type: "Project Planning", desc: "Timeline tracking & GANTT charts." },
    { name: "Primavera", type: "Enterprise Scheduling", desc: "Resource allocation & path analysis." },
  ];

  const workflowSteps = [
    { num: "01", name: "Concept", desc: "Understanding design vision, architectural layouts, and site requirements." },
    { num: "02", name: "Planning", desc: "Defining structural schemes, framing concepts, and material specifications." },
    { num: "03", name: "Analysis", desc: "Load estimation (Dead, Live, Wind, Seismic) and 3D Finite Element Modeling." },
    { num: "04", name: "Design", desc: "Sizing columns, beams, slabs, and foundations as per IS Code specifications." },
    { num: "05", name: "Documentation", desc: "Drafting detailed Good-for-Construction (GFC) engineering drawings." },
    { num: "06", name: "Approvals", desc: "Liaising with municipal bodies (GHMC/HMDA) for stability certifications." },
    { num: "07", name: "Construction Support", desc: "Periodic site inspection, concrete mix audits, and structural clarification." },
    { num: "08", name: "Project Completion", desc: "Issuing structural stability certificates and final close-out documents." },
  ];

  const reasons = [
    { title: "Experienced Engineers", desc: "Our team consists of post-graduate structural engineers with structural design expertise." },
    { title: "Economical Designs", desc: "We optimize reinforcement ratios and steel section sizes to reduce project costs by up to 15%." },
    { title: "Modern Software", desc: "We use advanced analytical tools to run high-fidelity simulations of complex load scenarios." },
    { title: "IS Code Compliance", desc: "Strict compliance with Indian Standard codes (IS 456, IS 800, IS 1893, IS 875) for all structures." },
    { title: "Transparent Communication", desc: "Clear deliverables, regular reports, and open coordination with builders and architects." },
    { title: "Fast Delivery", desc: "Accelerated project delivery schedules without compromising on detail or accuracy." },
    { title: "End-to-End Consultancy", desc: "From initial concept planning to municipal approvals and final site execution sign-off." },
    { title: "Client-Focused Solutions", desc: "Tailoring our designs to suit specific functional, architectural, and financial needs." },
    { title: "Commitment to Quality", desc: "Multiple internal design verification and drawing check checkpoints before site release." },
    { title: "Sustainable Engineering", desc: "Integrating green building principles and resource-efficient materials into our layouts." },
  ];

  const projectSectors = [
    { title: "Commercial Hub", img: "/projects/shalimar-3.jpg", tag: "Mixed-Use Complex" },
    { title: "Luxury Apartments", img: "/projects/shalimar-1.jpg", tag: "Residential High-Rise" },
    { title: "Front Facade", img: "/projects/shalimar-2.jpg", tag: "Architectural Detailing" },
    { title: "Premium Residential Villa", img: "/projects/house-1.jpg", tag: "Custom Residential" },
    { title: "Modern Glass Complex", img: "/projects/building-1.jpg", tag: "Commercial Office" },
    { title: "Warehouses", img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80", tag: "Pre-Engineered Steel (PEB)" },
    { title: "Site Inspection", img: "/projects/site-inspection.jpg", tag: "On-site Reinforcement Check" },
  ];

  const values = [
    { title: "Integrity", desc: "Honesty, fairness, and ethical clarity in all calculations, cost estimations, and professional dealings." },
    { title: "Innovation", desc: "Pioneering new engineering solutions, structural configurations, and applying advanced analytical tools." },
    { title: "Excellence", desc: "Achieving high standards of design quality, detailing accuracy, and client service." },
    { title: "Precision", desc: "Zero-tolerance for errors. Every dimension, reinforcement bar, and connection modeled with mathematical accuracy." },
    { title: "Safety", desc: "The highest priority. Over-engineering structural stability, conforming strictly to national and international safety regulations." },
    { title: "Professionalism", desc: "Reliable delivery schedules, organized drawings release, and collaborative consultancy." },
    { title: "Accountability", desc: "Taking full ownership of our structural designs, calculations, and site coordination." },
    { title: "Sustainability", desc: "Designing raw-material optimized structures to reduce concrete/steel waste and carbon footprints." },
  ];

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 100;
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
    <div className="bg-white min-h-screen">
      <Preloader />
      
      {/* 1. HERO SECTION */}
      <section id="home" className="relative min-h-[90vh] flex items-center pt-28 pb-16 overflow-hidden bg-white">
        <div className="absolute inset-0 blueprint-bg opacity-40 pointer-events-none" />
        <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />
        
        {/* Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center space-x-2 bg-orange/10 text-orange px-3 py-1 rounded-full text-xs font-heading font-semibold uppercase tracking-wider w-fit"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Structural Edge Consultants</span>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-navy leading-tight tracking-tight uppercase"
              >
                Engineering Solutions <br />
                <span className="text-orange">Built on Precision</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="font-sans text-base sm:text-lg text-darkgray/80 leading-relaxed max-w-2xl"
              >
                Delivering innovative structural engineering, architecture, infrastructure planning, and project consultancy with a commitment to safety, quality, and sustainability.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="flex flex-wrap gap-4 pt-4"
              >
                <a
                  href="#services"
                  onClick={(e) => handleScrollToSection(e, "#services")}
                  className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-lg bg-orange hover:bg-orange/95 text-white font-sans text-sm font-semibold shadow-lg transition-all transform active:scale-95"
                >
                  <span>Explore Our Expertise</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#about"
                  onClick={(e) => handleScrollToSection(e, "#about")}
                  className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-lg bg-white border border-navy/20 hover:border-orange text-navy hover:text-orange font-sans text-sm font-semibold shadow-sm transition-all"
                >
                  <span>View Company Profile</span>
                </a>
              </motion.div>
            </div>
            
            {/* Right Graphics */}
            <div className="lg:col-span-5 relative block h-[350px] sm:h-[400px] lg:h-[500px] mt-10 lg:mt-0 w-full">
              {/* Outer floating blueprint line frame */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="absolute inset-0 bg-lightgray rounded-3xl overflow-hidden border border-card-border shadow-xl p-3 sm:p-4 flex flex-col justify-between"
              >
                <div className="absolute inset-0 blueprint-bg opacity-30" />
                
                {/* Visual architectural layout illustration */}
                <div className="relative w-full h-[220px] sm:h-[260px] lg:h-[320px] rounded-xl overflow-hidden bg-slate-100 flex items-center justify-center shadow-inner">
                  <Image
                    src="/live-construction.png"
                    alt="Active skyscraper construction in developing city"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />
                </div>
                
                <div className="bg-white p-3 lg:p-4 rounded-xl border border-card-border relative z-10 flex justify-between items-center">
                  <div>
                    <span className="text-[9px] lg:text-[10px] font-heading font-semibold text-orange uppercase tracking-wider block">Structural Matrix Layout</span>
                    <span className="text-[10px] lg:text-xs text-navy font-bold">STABILITY CODE REGISTRY</span>
                  </div>
                  <Building className="w-6 h-6 lg:w-8 lg:h-8 text-navy opacity-80" />
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Stats Counter Bar */}
      <section className="relative z-20 -mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-card-border shadow-xl rounded-2xl p-6 md:p-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 divide-y md:divide-y-0 md:divide-x divide-navy/10 text-center items-center">
            {stats.map((stat, idx) => {
              const StatIcon = stat.icon;
              return (
                <div key={idx} className="flex flex-col items-center justify-center space-y-2 p-2 pt-6 md:pt-2 first:pt-2">
                  <div className="p-2 rounded-full bg-navy/5 text-navy">
                    <StatIcon className="w-5 h-5 text-navy" />
                  </div>
                  <div className="flex flex-col">
                    <CounterNumber value={stat.value} suffix={stat.suffix} />
                    <span className="font-sans text-[11px] font-bold text-steel mt-1 uppercase tracking-wider leading-tight">
                      {stat.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. ABOUT STRUCTURAL EDGE CONSULTANTS */}
      <section id="about" className="py-24 bg-white scroll-mt-20 relative">
        <div className="absolute inset-0 blueprint-bg opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left text Column */}
            <div className="lg:col-span-7 flex flex-col space-y-6">
              <span className="font-heading text-xs font-bold uppercase tracking-widest text-orange flex items-center">
                <span className="h-0.5 w-6 bg-orange mr-2"></span> SECTION 02
              </span>
              
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-navy leading-tight">
                About Structural Edge Consultants
              </h2>
              
              <p className="font-sans text-base text-darkgray leading-relaxed">
                <strong>Structural Edge Consultants (SEC)</strong> is a premier engineering design firm based in Hyderabad, specializing in structural safety, architectural planning, and project engineering. We translate complex architectural concepts into buildable, cost-effective, and safe structures matching Indian and international building codes.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                <div className="p-5 rounded-2xl bg-lightgray border border-card-border">
                  <div className="w-8 h-8 rounded-full bg-navy/5 text-orange flex items-center justify-center mb-3">
                    <Target className="w-4 h-4" />
                  </div>
                  <h4 className="font-heading font-bold text-sm text-navy mb-1.5">Our Vision</h4>
                  <p className="text-xs text-steel leading-relaxed">
                    To be the leading engineering consultancy known for precision, architectural integration, and optimized structural layouts.
                  </p>
                </div>
                
                <div className="p-5 rounded-2xl bg-lightgray border border-card-border">
                  <div className="w-8 h-8 rounded-full bg-navy/5 text-orange flex items-center justify-center mb-3">
                    <Compass className="w-4 h-4" />
                  </div>
                  <h4 className="font-heading font-bold text-sm text-navy mb-1.5">Our Mission</h4>
                  <p className="text-xs text-steel leading-relaxed">
                    To design safe, sustainable, and highly economical structural frameworks by utilizing modern analytical software.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-orange/20 bg-orange/5 mt-2">
                <div className="flex items-start space-x-3">
                  <ShieldCheck className="w-5 h-5 text-orange flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-heading font-bold text-sm text-navy">Our Commitment</h4>
                    <p className="text-xs text-darkgray/80 mt-1 leading-relaxed">
                      We ensure that every drawing, structural computation, and foundation layout matches the rigorous parameters of reliability and project site safety.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Image Column */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -bottom-4 -left-4 w-full h-full bg-orange rounded-2xl -z-10" />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 dot-grid opacity-30 -z-10" />
              
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-card-border bg-lightgray">
                <Image
                  src="/about-meeting.jpg"
                  alt="Engineers reviewing blueprints on desk"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. OUR EXPERTISE */}
      <section id="services" className="py-24 bg-lightgray border-y border-card-border scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-orange">
              OUR EXPERTISE
            </span>
            <h2 className="font-heading font-extrabold text-3xl text-navy mt-2 leading-tight">
              Engineering & Design Services
            </h2>
            <div className="w-12 h-1 bg-orange mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const ServiceIcon = service.icon;
              return (
                <div 
                  key={service.id} 
                  id={service.id} 
                  className="bg-white p-6 rounded-2xl border border-card-border hover:border-orange/30 hover:shadow-lg transition-all duration-300 flex flex-col justify-between scroll-mt-28"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-navy text-white flex items-center justify-center mb-6 shadow-md border-2 border-white">
                      <ServiceIcon className="w-5.5 h-5.5 text-orange" />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-navy mb-3">
                      {service.name}
                    </h3>
                    <p className="font-sans text-xs text-steel leading-relaxed mb-6">
                      {service.desc}
                    </p>
                    
                    {/* Key Deliverables Bullet Points */}
                    <div className="border-t border-slate-100 pt-4 mb-6">
                      <span className="text-[10px] font-heading font-bold text-navy uppercase tracking-wider block mb-2">Key Deliverables:</span>
                      <ul className="space-y-1.5">
                        {service.deliverables.map((item, idx) => (
                          <li key={idx} className="flex items-start space-x-2 text-[11px] text-darkgray/95">
                            <Check className="w-3.5 h-3.5 text-orange flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <a
                    href="#contact"
                    onClick={(e) => handleScrollToSection(e, "#contact")}
                    className="inline-flex items-center space-x-1.5 font-heading text-xs font-bold text-orange hover:underline group w-fit"
                  >
                    <span>Request Engineering Brief</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. INDUSTRIES WE SERVE */}
      <section id="industries" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-orange">
              SECTORS
            </span>
            <h2 className="font-heading font-extrabold text-3xl text-navy mt-2">
              Industries We Serve
            </h2>
            <p className="text-sm text-steel mt-3">
              Providing customized structural designs across ten specialized industries.
            </p>
            <div className="w-12 h-1 bg-orange mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {industries.map((ind, idx) => {
              const IndIcon = ind.icon;
              return (
                <div 
                  key={idx}
                  className="bg-lightgray p-5 rounded-2xl border border-card-border hover:border-orange/20 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-9 h-9 rounded-lg bg-navy/5 text-orange flex items-center justify-center">
                      <IndIcon className="w-5 h-5" />
                    </div>
                    <h4 className="font-heading font-bold text-sm text-navy">{ind.name}</h4>
                    <p className="text-[11px] text-steel leading-relaxed">{ind.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 5. SOFTWARE EXPERTISE */}
      <section id="software" className="py-24 bg-lightgray border-y border-card-border scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-heading text-xs font-bold uppercase tracking-wider text-orange">
              TECHNOLOGY STACK
            </span>
            <h2 className="font-heading font-extrabold text-3xl text-navy mt-2">
              Software Expertise
            </h2>
            <p className="font-sans text-sm text-steel mt-3">
              We compile mathematical finite element models simulating load paths, structural shear, and seismic deflection.
            </p>
            <div className="w-12 h-1 bg-orange mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {softwareList.map((sw, idx) => (
              <div 
                key={idx}
                className="bg-white p-5 rounded-2xl border border-card-border hover:border-orange/45 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-2 py-0.5 rounded bg-orange/10 text-orange text-[9px] font-bold uppercase tracking-wider mb-3">
                    {sw.type}
                  </span>
                  <h3 className="font-heading font-bold text-base text-navy mb-1.5">
                    {sw.name}
                  </h3>
                  <p className="font-sans text-[11px] text-steel leading-relaxed">
                    {sw.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. ENGINEERING WORKFLOW */}
      <section id="workflow" className="py-24 bg-white scroll-mt-20 overflow-hidden relative">
        <div className="absolute inset-0 blueprint-bg opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-orange">
              METHODOLOGY
            </span>
            <h2 className="font-heading font-extrabold text-3xl text-navy mt-2">
              Our Engineering Workflow
            </h2>
            <p className="text-sm text-steel mt-3">
              A structured, step-by-step roadmap delivering quality-assured engineering coordinates.
            </p>
            <div className="w-12 h-1 bg-orange mx-auto mt-4" />
          </div>

          {/* Interactive Steps display */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex flex-col space-y-2">
                {workflowSteps.map((step, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveWorkflow(idx)}
                    className={`text-left p-4 rounded-xl border transition-all duration-200 flex items-center space-x-4 ${
                      activeWorkflow === idx 
                        ? "bg-navy text-white border-navy shadow-md" 
                        : "bg-lightgray text-navy border-card-border hover:bg-white"
                    }`}
                  >
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center font-heading font-bold text-xs ${
                      activeWorkflow === idx ? "bg-orange text-white" : "bg-navy/10 text-navy"
                    }`}>
                      {step.num}
                    </span>
                    <div>
                      <h4 className="font-heading font-bold text-sm leading-none">{step.name}</h4>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Workflow Step Detailed View */}
            <div className="lg:col-span-7">
              <div className="p-8 rounded-3xl bg-lightgray border border-card-border h-full flex flex-col justify-between min-h-[300px] relative overflow-hidden">
                <div className="absolute right-0 bottom-0 text-[180px] font-heading font-extrabold text-navy/5 leading-none select-none pointer-events-none">
                  {workflowSteps[activeWorkflow].num}
                </div>
                
                <div className="space-y-4 relative z-10">
                  <span className="text-[10px] font-heading font-bold text-orange uppercase tracking-wider">Active Stage Details</span>
                  <h3 className="font-heading font-extrabold text-2xl text-navy">
                    {workflowSteps[activeWorkflow].name}
                  </h3>
                  <p className="font-sans text-sm text-darkgray leading-relaxed max-w-lg">
                    {workflowSteps[activeWorkflow].desc}
                  </p>
                </div>
                
                <div className="pt-8 border-t border-navy/10 mt-8 flex items-center justify-between text-xs text-steel">
                  <span>Process Quality Check: SEC Systems</span>
                  <CheckCircle2 className="w-5 h-5 text-orange" />
                </div>
              </div>
            </div>
          </div>

          {/* Blueprint Scroll animation spotlight */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-20">
            <div className="lg:col-span-5 space-y-6">
              <span className="font-heading text-xs font-bold uppercase tracking-wider text-orange">
                Precision Drawing Simulation
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-navy leading-tight">
                Blueprint to Solid Structure
              </h2>
              <p className="font-sans text-sm text-steel leading-relaxed">
                We construct analytical finite element meshes to trace bending distributions, foundation axial transfers, and loading offsets.
              </p>
              <p className="font-sans text-sm text-steel leading-relaxed">
                Scroll horizontally or vertically to watch our outline coordinate skeleton transform into solid, verified engineering geometry.
              </p>
            </div>
            <div className="lg:col-span-7">
              <BlueprintAnimation />
            </div>
          </div>

        </div>
      </section>

      {/* 7. WHY CHOOSE SEC */}
      <section id="why-sec" className="py-24 bg-lightgray border-y border-card-border scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-orange">
              ADVANTAGES
            </span>
            <h2 className="font-heading font-extrabold text-3xl text-navy mt-2">
              Why Choose SEC
            </h2>
            <p className="text-sm text-steel mt-3">
              Our engineering systems are centered around structural safety, material optimization, and reliable delivery.
            </p>
            <div className="w-12 h-1 bg-orange mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {reasons.map((r, idx) => (
              <div 
                key={idx}
                className="bg-white p-6 rounded-2xl border border-card-border hover:shadow-md transition-all duration-300"
              >
                <div className="w-8 h-8 rounded-lg bg-navy/5 text-orange flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h4 className="font-heading font-bold text-sm text-navy mb-2">{r.title}</h4>
                <p className="text-[11px] text-steel leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 8. PROJECT SECTORS */}
      <section id="projects" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-heading text-xs font-bold uppercase tracking-wider text-orange">
              SHOWCASE
            </span>
            <h2 className="font-heading font-extrabold text-3xl text-navy mt-2">
              Project Sectors
            </h2>
            <p className="font-sans text-sm text-steel mt-3">
              Explore the sectors where Structural Edge Consultants delivers mathematical precision.
            </p>
            <div className="w-12 h-1 bg-orange mx-auto mt-4" />
          </div>

          {/* Retrofitting slider spotlight */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 bg-lightgray p-8 rounded-3xl border border-card-border">
            <div className="lg:col-span-5 space-y-5">
              <span className="font-heading text-xs font-bold uppercase tracking-wider text-orange">
                Spotlight: Retrofitting Scheme
              </span>
              <h3 className="font-heading font-extrabold text-2xl text-navy">
                Banjara Hills Office Retrofitting
              </h3>
              <p className="font-sans text-xs text-steel leading-relaxed">
                This commercial complex experienced structural spalling. SEC mapped active cracks, analyzed mat foundations, and designed carbon-fiber composite wrap retrofitting systems to restore safety indices.
              </p>
            </div>
            <div className="lg:col-span-7">
              <BeforeAfterSlider 
                beforeImage="/damaged_pillar_before.png" 
                afterImage="/retrofitted_pillar_after.png" 
              />
            </div>
          </div>

          {/* Grid of 14 Visual Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {projectSectors.map((sector, idx) => (
              <div 
                key={idx}
                className="group relative h-64 rounded-2xl overflow-hidden border border-card-border shadow-sm flex flex-col justify-end p-5 transition-all duration-300"
              >
                {/* Background Image */}
                <div className="absolute inset-0 w-full h-full z-0">
                  <Image
                    src={sector.img}
                    alt={sector.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-w-7xl) 100vw, 300px"
                  />
                  {/* Subtle Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent opacity-85 group-hover:opacity-90 transition-opacity" />
                </div>

                {/* Orange Corner Accent line */}
                <div className="absolute top-0 right-0 w-0 h-0 border-t-[12px] border-t-orange border-l-[12px] border-l-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Content */}
                <div className="relative z-10 space-y-1 text-white">
                  <span className="text-[9px] font-heading font-bold text-orange uppercase tracking-wider">
                    {sector.tag}
                  </span>
                  <h4 className="font-heading font-bold text-base leading-tight">
                    {sector.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. COMPANY VALUES */}
      <section id="values" className="py-24 bg-lightgray border-y border-card-border scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-orange">
              PRINCIPLES
            </span>
            <h2 className="font-heading font-extrabold text-3xl text-navy mt-2">
              Company Values
            </h2>
            <p className="text-sm text-steel mt-3">
              Hover over the outer circular nodes to explore the core pillars of Structural Edge Consultants.
            </p>
            <div className="w-12 h-1 bg-orange mx-auto mt-4" />
          </div>

          {/* Interactive Circular Infographic */}
          <div className="flex flex-col items-center justify-center">
            <div className="relative w-full max-w-[460px] aspect-square flex items-center justify-center my-6">
              
              {/* Infographic Central Circle Display */}
              <div className="w-[190px] h-[190px] rounded-full bg-white border-2 border-orange/20 shadow-xl flex flex-col justify-center items-center text-center p-5 z-20 relative">
                <div className="absolute inset-0 blueprint-bg opacity-10 rounded-full" />
                <span className="text-[8px] font-heading font-bold text-orange uppercase tracking-wider mb-1">SEC Pillars</span>
                <h4 className="font-heading font-bold text-base text-navy leading-tight">
                  {values[hoveredValue].title}
                </h4>
                <p className="text-[10px] text-steel mt-1.5 leading-relaxed">
                  {values[hoveredValue].desc}
                </p>
              </div>

              {/* Connecting Circle Track */}
              <div className="absolute w-[360px] h-[360px] border border-navy/5 rounded-full pointer-events-none z-0" />

              {/* Outer Value Nodes */}
              {values.map((val, idx) => {
                const angle = (idx * 360) / 8;
                const radian = (angle * Math.PI) / 180;
                const radius = 40; // percentage
                const x = 50 + radius * Math.cos(radian);
                const y = 50 + radius * Math.sin(radian);

                return (
                  <button
                    key={idx}
                    onMouseEnter={() => setHoveredValue(idx)}
                    onClick={() => setHoveredValue(idx)}
                    style={{ left: `${x}%`, top: `${y}%` }}
                    className={`absolute w-12 h-12 rounded-full flex items-center justify-center shadow-lg border font-heading font-bold text-[10px] transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 z-10 hover:scale-110 ${
                      hoveredValue === idx
                        ? "bg-orange text-white border-orange"
                        : "bg-white text-navy border-card-border hover:border-orange"
                    }`}
                  >
                    {val.title.slice(0, 4)}..
                  </button>
                );
              })}

            </div>
          </div>

        </div>
      </section>

      {/* 10. FINAL COMMITMENT */}
      <section id="commitment" className="relative py-28 overflow-hidden bg-navy text-white">
        {/* Backdrop visual layout */}
        <div className="absolute inset-0 w-full h-full z-0 opacity-25">
          <Image
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
            alt="Structural background"
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 blueprint-bg opacity-30 z-1" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-transparent z-1" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl space-y-6">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-orange flex items-center">
              <span className="h-0.5 w-6 bg-orange mr-2"></span> OUR PRINCIPLE COMMITMENT
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl leading-tight">
              Our Commitment
            </h2>
            <p className="font-heading font-semibold text-lg sm:text-2xl text-orange leading-relaxed italic">
              "Every drawing, calculation, and design reflects our commitment to precision, safety, innovation, and engineering excellence."
            </p>
            <div className="pt-4 flex items-center space-x-3 text-sm text-white/70">
              <ShieldCheck className="w-5 h-5 text-orange" />
              <span>IS Code Registered & Stabilized Configurations</span>
            </div>
          </div>
        </div>
      </section>

      {/* 11. CONTACT */}
      <section id="contact" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Contact Details Card */}
            <div className="lg:col-span-5 p-8 rounded-3xl bg-navy text-white flex flex-col justify-between shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 blueprint-bg opacity-10 pointer-events-none" />
              
              <div className="space-y-8 relative z-10">
                <div className="space-y-3">
                  <span className="font-heading text-xs font-bold uppercase tracking-wider text-orange">
                    COORDINATES
                  </span>
                  <h3 className="font-heading font-bold text-2xl">
                    Contact Our Office
                  </h3>
                  <p className="text-xs text-white/70 leading-relaxed">
                    Directly coordinate structural design plans or stability audits with our primary consultants.
                  </p>
                </div>

                <div className="space-y-4 text-xs text-white/80">
                  <div className="flex items-start space-x-3.5">
                    <MapPin className="w-5 h-5 text-orange flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-heading font-bold text-white uppercase tracking-wider">Office Address</h4>
                      <p className="mt-1 leading-relaxed text-white/70">Santosh Nagar, Hyderabad – 500059</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <Phone className="w-5 h-5 text-orange flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-heading font-bold text-white uppercase tracking-wider">Direct Lines</h4>
                      <p className="mt-1 text-white/70">
                        <span className="font-semibold text-white">Office Contact:</span> <a href="tel:+917989396656" className="hover:text-orange transition-colors">+91 79893 96656</a>
                      </p>
                      <p className="mt-1 text-white/70">
                        <span className="font-semibold text-white">Founder (Devarakonda Vydik):</span> <a href="tel:+919010166416" className="hover:text-orange transition-colors">+91 90101 66416</a>
                      </p>
                      <p className="mt-1 text-white/70">
                        <span className="font-semibold text-white">Co-Founder (Shaik Irfan):</span> <a href="tel:+918367489212" className="hover:text-orange transition-colors">+91 83674 89212</a>
                      </p>
                      <p className="mt-1 text-white/70">
                        <span className="font-semibold text-white">Co-Founder (Er. Mohd Jamal Uddin):</span> <a href="tel:+919154896656" className="hover:text-orange transition-colors">+91 91548 96656</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5">
                    <Mail className="w-5 h-5 text-orange flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-heading font-bold text-white uppercase tracking-wider">Email Coordinates</h4>
                      <p className="mt-1 text-white/70">
                        <a href="mailto:Vydik19@gmail.com" className="hover:text-orange transition-colors">Vydik19@gmail.com</a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Link Shortcuts */}
              <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3 relative z-10">
                <a
                  href={`https://wa.me/+919010166416?text=${encodeURIComponent("Hello Structural Edge Consultants, I'd like to inquire about an engineering design.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center px-4 py-3 rounded-xl bg-orange hover:bg-orange/90 text-white font-sans text-xs font-bold shadow-md transition-colors"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href="tel:+919010166416"
                  className="flex-1 inline-flex items-center justify-center px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-sans text-xs font-bold transition-colors border border-white/10"
                >
                  <Phone className="w-4 h-4 mr-2 text-orange" />
                  <span>Call Primary Line</span>
                </a>
              </div>
            </div>

            {/* Right Side: Founders Profiles */}
            <div className="lg:col-span-7 p-8 rounded-3xl bg-lightgray border border-card-border flex flex-col space-y-6 shadow-sm relative overflow-hidden">
              <div className="absolute inset-0 blueprint-bg opacity-10 pointer-events-none" />
              
              <div className="relative z-10">
                <h3 className="font-heading font-bold text-xl text-navy">
                  Founders & Core Team
                </h3>
                <p className="text-xs text-steel mt-1">
                  Our leadership brings extensive hands-on field experience to ensure smooth and expert project execution.
                </p>
              </div>
              
              <div className="relative z-10 flex flex-col space-y-4">
                {[
                  {
                    name: "Devarakonda Vydik",
                    role: "Founder",
                    desc: "Provides extensive hands-on field experience and deep technical expertise capable of handling operations smoothly.",
                    phone: "+91 90101 66416",
                    email: "Vydik19@gmail.com",
                    img: "/vydik.png"
                  },
                  {
                    name: "Shaik Irfan",
                    role: "Co-Founder",
                    qualifications: "M.Tech Structures",
                    desc: "Provides extensive hands-on field experience and deep technical expertise capable of handling operations smoothly.",
                    phone: "+91 83674 89212",
                    email: null,
                    img: "/shaik-irfan.jpg"
                  },
                  {
                    name: "Er. Mohd Jamal Uddin",
                    role: "Co-Founder",
                    qualifications: "Structural Engineer and Project Manager",
                    desc: "Provides extensive hands-on field experience and deep technical expertise capable of handling operations smoothly.",
                    phone: "+91 91548 96656",
                    email: null,
                    img: "/mohd-jamal-uddin.jpg"
                  }
                ].map((profile, idx) => (
                  <div key={idx} className="bg-white rounded-2xl border border-card-border flex flex-col sm:flex-row overflow-hidden shadow-sm hover:shadow-md hover:border-orange/30 transition-all duration-300">
                    <div className="w-full sm:w-56 h-72 sm:h-auto flex-shrink-0 bg-navy/5 relative">
                      {profile.img ? (
                        <Image src={profile.img} alt={profile.name} fill sizes="(max-width: 640px) 100vw, 300px" className="object-cover object-top" />
                      ) : (
                        <div className="absolute inset-0 bg-slate-100 flex items-center justify-center text-steel/30">
                          <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 p-6 sm:p-8 text-center sm:text-left flex flex-col justify-center">
                      <h4 className="font-heading font-extrabold text-xl text-navy mb-1">{profile.name}</h4>
                      <span className="text-[11px] font-bold text-orange uppercase tracking-widest block mb-4">
                        {profile.role} {profile.qualifications ? `(${profile.qualifications})` : ""}
                      </span>
                      <p className="text-sm text-steel leading-relaxed mb-6 max-w-lg">
                        {profile.desc}
                      </p>
                      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-xs font-semibold text-navy/80">
                        {profile.phone && (
                          <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="flex items-center hover:text-orange transition-colors">
                            <div className="w-8 h-8 rounded-full bg-orange/10 flex items-center justify-center mr-2.5">
                              <Phone className="w-4 h-4 text-orange" />
                            </div>
                            {profile.phone}
                          </a>
                        )}
                        {profile.email && (
                          <a href={`mailto:${profile.email}`} className="flex items-center hover:text-orange transition-colors">
                            <div className="w-8 h-8 rounded-full bg-orange/10 flex items-center justify-center mr-2.5">
                              <Mail className="w-4 h-4 text-orange" />
                            </div>
                            {profile.email}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Embedded Map Section */}
      <section className="h-[380px] w-full border-t border-card-border relative">
        <iframe
          title="SEC Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243647.34203774648!2d78.24322960613271!3d17.41229980072044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78068859702!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
          className="absolute inset-0 w-full h-full border-0"
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

    </div>
  );
}
