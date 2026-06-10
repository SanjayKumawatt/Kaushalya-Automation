import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Target, Users, MapPin, 
  Terminal, ShieldCheck, Flag, Zap, Building, Code2
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const Company = () => {
  return (
    <div className="bg-[#fcfdfc] text-slate-900 font-sans pt-20">
      
      {/* =========================================
          SECTION 1: HERO (Text-Heavy & Origin Focused)
          ========================================= */}
      <section className="relative min-h-[85vh] flex items-center py-28 px-4 sm:px-6 lg:px-8 border-b border-gray-200 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 transform skew-x-12 translate-x-32 -z-10"></div>
        
        <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-8 space-y-8"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#008746] bg-emerald-50 border border-[#008746]/20 px-3 py-1.5 rounded-sm">
              Our Origin & Mandate
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              Operations move fast. The software running them <span className="text-[#008746]">should too.</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-3xl font-normal leading-relaxed">
              When we analyzed how process-driven businesses operated, we noticed a glaring infrastructure gap. Teams were utilizing highly advanced tools for outward-facing tasks, but relying on outdated, slow, and overly complex methods to manage their internal recurring workflows.
            </p>
            
            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                to="/pilot"
                className="inline-flex items-center gap-2 bg-[#008746] text-white text-base font-semibold px-8 py-4 rounded hover:bg-[#007039] transition-colors shadow-sm uppercase tracking-wide border border-transparent"
              >
                Apply for Pilot Access
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          SECTION 2: THE ORIGIN STORY (Split Image/Text)
          ========================================= */}
      <section className="py-28 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} className="lg:col-span-6 relative">
              <div className="absolute inset-0 bg-slate-900 rounded-2xl transform -translate-x-4 translate-y-4"></div>
              <img 
                src="https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&q=80" 
                alt="Analyzing operational workflows" 
                className="relative z-10 w-full h-[600px] object-cover rounded-2xl border border-gray-200 grayscale-[20%] contrast-110"
              />
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} className="lg:col-span-6 space-y-8">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
                Identifying the administrative friction.
              </h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  The friction between initiating a task and finalizing it within modern organizations is largely administrative. Highly skilled employees spend a significant percentage of their week asking for updates, hunting down files, and waiting for approvals across scattered chat threads.
                </p>
                <p>
                  We formed this company to solve that exact inefficiency. We are an early-stage startup obsessed with building a highly responsive workflow platform that targets the coordination layer of business operations.
                </p>
                <p>
                  Our software doesn't require months of enterprise-level training to deploy, because we believe the system should guide the user, not the other way around.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 3: CORE PHILOSOPHY (Dark Matte Block)
          ========================================= */}
      <section className="py-28 bg-slate-950 text-white border-b border-slate-900">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
          className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8"
        >
          <Flag className="w-12 h-12 text-[#00c868] mx-auto" />
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
            Software should manage the process, allowing teams to manage the work.
          </h2>
          <p className="text-xl text-slate-400 font-normal max-w-3xl mx-auto leading-relaxed">
            We reject the idea that internal management tools need to be bloated with hundreds of unused features. We are engineering a singular, deterministic state-routing engine that does one thing perfectly: it moves work forward structurally.
          </p>
        </motion.div>
      </section>

      {/* =========================================
          SECTION 4: COMPANY & OPERATIONAL DETAILS
          ========================================= */}
      <section className="py-28 bg-slate-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} className="lg:col-span-5 sticky top-32">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-6">
                Operational Details
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                We prioritize extreme transparency regarding our scale, our location, and our current development phase. We are a young company with a sharp, singular focus.
              </p>
            </motion.div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} className="lg:col-span-7 space-y-8">
              
              <div className="bg-white p-8 sm:p-10 rounded-xl border border-gray-200 shadow-sm flex gap-6 items-start">
                <Building className="w-8 h-8 text-[#008746] flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">Incorporation & Base</h3>
                  <p className="text-slate-600 leading-relaxed">
                    <strong>KAUSHALYA AUTOMATION AND ENGINEERING PRIVATE LIMITED</strong> is a recently incorporated technology startup. We operate officially from our registered base in Dehradun, Uttarakhand.
                  </p>
                </div>
              </div>

              <div className="bg-white p-8 sm:p-10 rounded-xl border border-gray-200 shadow-sm flex gap-6 items-start">
                <Terminal className="w-8 h-8 text-[#008746] flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">Active Development Phase</h3>
                  <p className="text-slate-600 leading-relaxed">
                    We are actively developing our core backend infrastructure and testing our frontend interfaces. Rather than hiding behind corporate jargon or claiming unrealistic enterprise-level scale, we are building in public.
                  </p>
                </div>
              </div>

              <div className="bg-white p-8 sm:p-10 rounded-xl border border-gray-200 shadow-sm flex gap-6 items-start">
                <Users className="w-8 h-8 text-[#008746] flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">Pilot Execution</h3>
                  <p className="text-slate-600 leading-relaxed">
                    We are currently onboarding our first cohort of pilot users. Our immediate mandate is to stress-test our MVP systems in real-world, high-pressure operational scenarios to secure data routing consistency.
                  </p>
                </div>
              </div>

            </motion.div>

          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 5: THE CORE TEAM (Visual Profiles)
          ========================================= */}
      <section className="py-28 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Our Core Engineering Team
            </h2>
            <p className="text-lg text-slate-600">
              Software is only as resilient as the architecture behind it. Our team combines deep operational empathy with rigorous technical execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            
            {/* Founder Block */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-slate-50 p-10 rounded-2xl border border-gray-200 flex flex-col h-full text-center sm:text-left sm:flex-row gap-8 items-center sm:items-start">
              <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center flex-shrink-0 border-4 border-white shadow-sm overflow-hidden">
                <Target className="w-8 h-8 text-slate-400" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-slate-900">Aditya</h3>
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#008746] bg-emerald-50 px-2 py-1 rounded">
                  Founder & Product Lead
                </span>
                <p className="text-slate-600 leading-relaxed text-sm">
                  Drives the core product vision. Aditya constantly maps out real-world operational bottlenecks to ensure our engineering efforts solve actual administrative friction rather than creating new software burdens.
                </p>
              </div>
            </motion.div>

            {/* Engineering Team Block */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-slate-50 p-10 rounded-2xl border border-gray-200 flex flex-col h-full text-center sm:text-left sm:flex-row gap-8 items-center sm:items-start">
              <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center flex-shrink-0 border-4 border-white shadow-sm overflow-hidden">
                <Code2 className="w-8 h-8 text-slate-400" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-slate-900">Core Engineering</h3>
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#008746] bg-emerald-50 px-2 py-1 rounded">
                  Development Squad
                </span>
                <p className="text-slate-600 leading-relaxed text-sm">
                  Our dedicated developers operate in tight, focused sprints. They are actively architecting the database schemas, building API endpoints, and deploying our beta platform to early staging environments.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 6: WIDE ANCHOR IMAGE (Startup Workspace)
          ========================================= */}
      <section className="py-24 bg-slate-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="relative rounded-3xl overflow-hidden shadow-sm border border-gray-200"
          >
            <img 
              src="https://images.pexels.com/photos/3182781/pexels-photo-3182781.jpeg?auto=compress&cs=tinysrgb&w=1920&h=800&q=80" 
              alt="Small team collaborating" 
              className="w-full h-[450px] object-cover grayscale-[15%] opacity-90"
            />
            <div className="absolute inset-0 bg-[#008746]/10 mix-blend-multiply"></div>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          SECTION 7: BUILDING IN PUBLIC PLEDGE
          ========================================= */}
      <section className="py-28 bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} className="space-y-8">
              <ShieldCheck className="w-12 h-12 text-[#00c868]" />
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                Our pledge against fake enterprise claims.
              </h2>
              <div className="space-y-6 text-lg text-slate-300 leading-relaxed">
                <p>
                  The software industry is filled with companies claiming to have thousands of clients and flawless global networks before they even launch. We refuse to operate that way.
                </p>
                <p>
                  We explicitly state our early-stage status because we want pilot partners who understand they are helping shape the foundational logic of a new routing engine, not buying a legacy off-the-shelf product.
                </p>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} className="bg-slate-800 p-10 rounded-2xl border border-slate-700">
               <h4 className="text-xl font-bold text-white mb-8 border-b border-slate-700 pb-4">
                 Our Promises to Early Adopters
               </h4>
               <ul className="space-y-6">
                 <li className="flex items-start gap-4">
                   <div className="mt-1 flex-shrink-0"><Zap className="w-5 h-5 text-[#00c868]" /></div>
                   <div>
                     <span className="text-white font-bold block">Direct Engineering Contact</span>
                     <span className="text-slate-400 block text-sm mt-1">You will always speak to the team writing the code, never a sales rep.</span>
                   </div>
                 </li>
                 <li className="flex items-start gap-4">
                   <div className="mt-1 flex-shrink-0"><Zap className="w-5 h-5 text-[#00c868]" /></div>
                   <div>
                     <span className="text-white font-bold block">Roadmap Influence</span>
                     <span className="text-slate-400 block text-sm mt-1">Your operational bottlenecks will directly dictate our next development sprint.</span>
                   </div>
                 </li>
                 <li className="flex items-start gap-4">
                   <div className="mt-1 flex-shrink-0"><Zap className="w-5 h-5 text-[#00c868]" /></div>
                   <div>
                     <span className="text-white font-bold block">No Forced Bloatware</span>
                     <span className="text-slate-400 block text-sm mt-1">We will only build modules that resolve critical process friction.</span>
                   </div>
                 </li>
               </ul>
            </motion.div>

          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 8: LOCATION & CONTACT GRID
          ========================================= */}
      <section className="py-24 bg-white border-b border-gray-100">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
          className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-16">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Registered Operations HQ</h2>
          </div>
          
          <div className="bg-slate-50 p-10 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-[#008746]/10 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-8 h-8 text-[#008746]" />
              </div>
              <div className="text-left">
                <h4 className="text-lg font-bold text-slate-900">Dehradun, Uttarakhand</h4>
                <p className="text-slate-600 mt-1">225/1, Ekta Vihar, Nigam Road, Haripur, Selaqui</p>
                <p className="text-slate-600">India, 248011.</p>
              </div>
            </div>
            <div className="w-full md:w-auto text-center md:text-right border-t md:border-t-0 md:border-l border-gray-200 pt-6 md:pt-0 md:pl-8">
              <p className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-2">Direct Inquiries</p>
              <a href="mailto:contact@kaushalyaitautomation.in" className="text-lg font-bold text-[#008746] hover:text-[#007039] transition-colors">
                contact@kaushalyaitautomation.in
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =========================================
          SECTION 9: FINAL CTA
          ========================================= */}
      <section className="bg-[#008746] text-white py-32 px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
          className="max-w-4xl mx-auto text-center space-y-10"
        >
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.1]">
            Partner with us during the beta phase.
          </h2>
          <p className="text-xl sm:text-2xl text-emerald-50 font-normal max-w-3xl mx-auto leading-relaxed">
            We are actively reviewing applications for our early testing cohort. Bring your process bottlenecks, and let our engineering team automate the routing.
          </p>
          <div className="pt-8">
            <Link
              to="/pilot"
              className="inline-flex items-center gap-3 bg-white text-[#008746] text-lg font-bold px-12 py-5 rounded-lg hover:bg-slate-50 transition-colors shadow-xl uppercase tracking-wider"
            >
              Start The Conversation
              <ArrowRight className="w-6 h-6" />
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default Company;