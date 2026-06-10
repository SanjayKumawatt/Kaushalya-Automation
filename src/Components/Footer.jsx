import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, ArrowRight } from 'lucide-react';

import logo from "../assets/logo.png"


const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-8 border-t border-slate-900 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Brand & Mission Block (Takes up more space for startup honesty text) */}
          <div className="md:col-span-12 lg:col-span-5 space-y-6">
            <Link to="/" className="flex items-center gap-2 group inline-flex">
              <img src={logo} className='h-10' alt="" />
              <span className="font-bold text-xl text-white tracking-tight">
                Kaushalya <span className="text-[#00c868] font-semibold">Automation</span>
              </span>
            </Link>
            
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              We are an early-stage technology startup actively engineering cloud-based workflow engines. Our focus is strictly on replacing internal coordination chaos with structured, deterministic state-routing architecture.
            </p>

            <div className="pt-2">
              <Link 
                to="/pilot" 
                className="inline-flex items-center gap-2 text-sm font-medium text-[#00c868] hover:text-white transition-colors"
              >
                Apply for Pilot Access <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Platform Links */}
          <div className="md:col-span-4 lg:col-span-2 space-y-6">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Platform</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/features" className="text-slate-400 hover:text-white transition-colors">Capabilities</Link>
              </li>
              <li>
                <Link to="/company" className="text-slate-400 hover:text-white transition-colors">The Company</Link>
              </li>
              <li>
                <Link to="/pilot" className="text-slate-400 hover:text-white transition-colors">Pilot Program</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details Block (Audit Critical) */}
          <div className="md:col-span-8 lg:col-span-5 space-y-6">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Reach Us</h4>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#008746] flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <span className="block text-slate-200 font-medium mb-1">Direct Technical Support:</span>
                  <a href="mailto:contact@kaushalyaitautomation.in" className="text-slate-400 hover:text-[#00c868] transition-colors">
                    contact@kaushalyaitautomation.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#008746] flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <span className="block text-slate-200 font-medium mb-1">Registered Base:</span>
                  <p className="text-slate-400 leading-relaxed max-w-xs">
                    225/1, Ekta Vihar, Nigam Road, Haripur, Selaqui, Dehradun, Uttarakhand, India, 248011.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Mandatory Legal & Audit Section */}
        <div className="pt-8 border-t border-slate-800/60 flex flex-col md:flex-row justify-center items-center gap-4">
          <div className="text-xs text-slate-500 space-y-1 text-center md:text-left">
            <p className="font-mono text-slate-400 uppercase tracking-wider">
              KAUSHALYA AUTOMATION AND ENGINEERING PRIVATE LIMITED
            </p>
            <p>
              &copy; {currentYear} • Domain: <span className="text-slate-400">kaushalyaitautomation.in</span>
            </p>
          </div>
          
        </div>

      </div>
    </footer>
  );
};

export default Footer;