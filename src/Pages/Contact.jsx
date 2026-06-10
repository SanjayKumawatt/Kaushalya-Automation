import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, Mail, MapPin, Clock, Building, 
  ShieldCheck, Target, Terminal, CheckCircle
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    workEmail: '',
    phoneNumber: '',
    jobTitle: '',
    organization: '',
    teamSize: '',
    bottleneck: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulating a network request for the beta submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="bg-[#fcfdfc] text-slate-900 font-sans pt-20">
      
      {/* =========================================
          SECTION 1: HERO (Contact Focus)
          ========================================= */}
      <section className="relative min-h-[60vh] flex items-center py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-900 bg-slate-950 text-white overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-20 grayscale contrast-125"
          style={{ backgroundImage: "url('https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80')" }}
        ></div>
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950 via-slate-900/90 to-[#011f0f]/80"></div>

        <div className="max-w-7xl mx-auto w-full relative z-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl space-y-6"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#00c868] bg-emerald-950/60 border border-emerald-900/40 px-3 py-1.5 rounded-sm">
              Pilot Program Intake
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              Let's discuss your <span className="text-[#00c868]">operational workflows.</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              We are actively looking for process-heavy organizations to stress-test our early-stage architecture. Speak directly with the engineers building the logic engine.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          SECTION 2: IMPORTANT PRE-NOTES (3 Grids)
          ========================================= */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
            className="text-center max-w-3xl mx-auto mb-16 space-y-4"
          >
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Before you submit your inquiry...
            </h2>
            <p className="text-lg text-slate-600">
              Please review these three important details regarding our current operational capacity.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-slate-50 p-8 rounded-xl border border-gray-200">
              <ShieldCheck className="w-10 h-10 text-[#008746] mb-5" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Controlled Access</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We are currently onboarding a very limited number of pilot users to ensure our database and routing systems remain highly stable during early architectural testing phases.
              </p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-slate-50 p-8 rounded-xl border border-gray-200">
              <Target className="w-10 h-10 text-[#008746] mb-5" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Strict Focus</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We are engineering solutions specifically for recurring business workflows and process automation. If you are in another industry seeking generic CRM tools, our platform will not fit your needs.
              </p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-slate-50 p-8 rounded-xl border border-gray-200">
              <Terminal className="w-10 h-10 text-[#008746] mb-5" />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Direct Engineering Access</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                We value your time. When you reach out, your inquiry goes directly to our core development team to discuss technical implementations and workflow logic, not a sales representative.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 3: CONTACT FORM & VISIBLE INFO 
          ========================================= */}
      <section className="py-24 bg-slate-50 border-b border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#008746]/5 transform skew-x-12 translate-x-32 hidden lg:block"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden flex flex-col lg:flex-row">
            
            {/* Left Column: Mandatory Contact Information */}
            <div className="lg:w-2/5 bg-slate-950 text-white p-10 sm:p-14 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white mb-8">Direct Contact Information</h3>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <Building className="w-6 h-6 text-[#00c868] mt-1" />
                    <div>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-1">Company</span>
                      <p className="text-slate-300 font-medium">KAUSHALYA AUTOMATION AND ENGINEERING PRIVATE LIMITED</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-[#00c868] mt-1" />
                    <div>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-1">Registered Address</span>
                      <p className="text-slate-300 font-medium leading-relaxed">
                        225/1, Ekta Vihar, Nigam Road, Haripur,<br/>
                        Selaqui, Dehradun, Uttarakhand,<br/>
                        India, 248011.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-[#00c868] mt-1" />
                    <div>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-1">Email Connection</span>
                      <a href="mailto:contact@kaushalyaitautomation.in" className="text-[#00c868] hover:text-white transition-colors font-medium text-lg">
                        contact@kaushalyaitautomation.in
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-16 bg-slate-900 p-6 rounded border border-slate-800">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="w-5 h-5 text-[#00c868]" />
                  <span className="font-bold text-white">Response Time Guarantee</span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  We are currently in active development, but we ensure a response to all technical and pilot access inquiries within one working day.
                </p>
              </div>
            </div>

            {/* Right Column: Dynamic Form / Success State */}
            <div className="lg:w-3/5 p-10 sm:p-14">
              <AnimatePresence mode="wait">
                
                {/* STATE: Form Submitted Successfully */}
                {isSubmitted ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12"
                  >
                    <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center border border-emerald-100">
                      <CheckCircle className="w-10 h-10 text-[#008746]" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">Technical Inquiry Logged</h3>
                      <p className="text-slate-600 max-w-md mx-auto leading-relaxed">
                        Your request has been securely routed to our core development team. We will review your process bottleneck and respond within one working day.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  
                  /* STATE: Input Form */
                  <motion.div 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-8"
                  >
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">Submit Technical Inquiry</h3>
                      <p className="text-slate-600">Fill out the parameters below to initiate a review of your workflows.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Full Name */}
                        <div className="space-y-2">
                          <label htmlFor="fullName" className="block text-sm font-bold text-slate-900">
                            Full Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            required
                            placeholder="Enter your full name"
                            value={formData.fullName}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#008746] focus:border-transparent outline-none transition-all text-slate-900"
                          />
                        </div>

                        {/* Work Email */}
                        <div className="space-y-2">
                          <label htmlFor="workEmail" className="block text-sm font-bold text-slate-900">
                            Work Email <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            id="workEmail"
                            name="workEmail"
                            required
                            placeholder="Enter your professional email"
                            value={formData.workEmail}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#008746] focus:border-transparent outline-none transition-all text-slate-900"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Phone Number (New) */}
                        <div className="space-y-2">
                          <label htmlFor="phoneNumber" className="block text-sm font-bold text-slate-900">
                            Phone Number <span className="text-slate-400 font-normal ml-1">(Optional)</span>
                          </label>
                          <input
                            type="tel"
                            id="phoneNumber"
                            name="phoneNumber"
                            placeholder="Enter your contact number"
                            value={formData.phoneNumber}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#008746] focus:border-transparent outline-none transition-all text-slate-900"
                          />
                        </div>

                        {/* Job Title (New) */}
                        <div className="space-y-2">
                          <label htmlFor="jobTitle" className="block text-sm font-bold text-slate-900">
                            Job Title / Role <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="jobTitle"
                            name="jobTitle"
                            required
                            placeholder="Enter your current role"
                            value={formData.jobTitle}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#008746] focus:border-transparent outline-none transition-all text-slate-900"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Organization Name */}
                        <div className="space-y-2">
                          <label htmlFor="organization" className="block text-sm font-bold text-slate-900">
                            Organization Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            id="organization"
                            name="organization"
                            required
                            placeholder="Enter your company name"
                            value={formData.organization}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#008746] focus:border-transparent outline-none transition-all text-slate-900"
                          />
                        </div>

                        {/* Team Size Dropdown (New) */}
                        <div className="space-y-2">
                          <label htmlFor="teamSize" className="block text-sm font-bold text-slate-900">
                            Operational Team Size <span className="text-red-500">*</span>
                          </label>
                          <select
                            id="teamSize"
                            name="teamSize"
                            required
                            value={formData.teamSize}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#008746] focus:border-transparent outline-none transition-all text-slate-900 appearance-none"
                          >
                            <option value="" disabled>Select team size</option>
                            <option value="1-10">1 - 10 members</option>
                            <option value="11-50">11 - 50 members</option>
                            <option value="51-200">51 - 200 members</option>
                            <option value="201+">200+ members</option>
                          </select>
                        </div>
                      </div>

                      {/* Primary Process Bottleneck */}
                      <div className="space-y-2">
                        <label htmlFor="bottleneck" className="block text-sm font-bold text-slate-900">
                          Primary Process Bottleneck <span className="text-red-500">*</span>
                        </label>
                        <p className="text-xs text-slate-500 mb-2">
                          Describe the specific internal workflow that is currently breaking down or causing administrative delays.
                        </p>
                        <textarea
                          id="bottleneck"
                          name="bottleneck"
                          rows="5"
                          required
                          placeholder="Please provide details about your current operational challenges..."
                          value={formData.bottleneck}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-md focus:ring-2 focus:ring-[#008746] focus:border-transparent outline-none transition-all text-slate-900 resize-none"
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full inline-flex items-center justify-center gap-2 bg-[#008746] text-white text-base font-bold px-8 py-4 rounded-md shadow-md hover:bg-[#007039] transition-all uppercase tracking-wide ${isSubmitting ? 'opacity-80 cursor-not-allowed' : ''}`}
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2">
                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                            Processing Request...
                          </span>
                        ) : (
                          <>
                            Initiate Technical Review
                            <ArrowRight className="w-5 h-5" />
                          </>
                        )}
                      </button>

                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
          </div>
        </div>
      </section>
      
    </div>
  );
};

export default Contact;