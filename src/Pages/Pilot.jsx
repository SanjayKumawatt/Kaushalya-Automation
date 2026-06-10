import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, ShieldAlert, Terminal, Settings, 
  Activity, GitCommit, Search, ShieldCheck, 
  Code2, Users, Database
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const Pilot = () => {
  return (
    <div className="bg-[#fcfdfc] text-slate-900 font-sans pt-20">
      
      {/* =========================================
          SECTION 1: HERO (Exclusive Beta Vibe)
          ========================================= */}
      <section className="relative min-h-[85vh] flex items-center py-28 px-4 sm:px-6 lg:px-8 border-b border-slate-900 bg-slate-950 text-white overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-20 grayscale contrast-125"
          style={{ backgroundImage: "url('https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80')" }}
        ></div>
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950 via-slate-900/95 to-[#011f0f]/90"></div>

        <div className="max-w-7xl mx-auto w-full relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-9 space-y-8"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#00c868] bg-emerald-950/60 border border-emerald-900/40 px-3 py-1.5 rounded-sm">
              Early Access Cohort
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
              Building with <span className="text-[#00c868]">complete transparency.</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl font-normal leading-relaxed">
              Our workflow platform is currently in active development. We do not claim to possess a globally distributed enterprise infrastructure right now. Instead, we have a highly functional MVP, a rigorous technical roadmap, and a commitment to building exactly what operations teams require. 
            </p>
            <div className="pt-4">
              <a
                href="#apply-section"
                className="inline-flex items-center gap-3 bg-[#008746] text-white text-base font-semibold px-8 py-4 rounded hover:bg-[#007039] transition-colors shadow-lg uppercase tracking-wide"
              >
                Join the Beta
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          SECTION 2: THE MANDATE (Text Deep Dive)
          ========================================= */}
      <motion.section 
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
        className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-gray-100"
      >
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <ShieldAlert className="w-12 h-12 text-[#008746] mx-auto" />
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
            Why we are launching a pilot program instead of a public release.
          </h2>
          <div className="text-lg text-slate-600 leading-relaxed space-y-6 text-left">
            <p>
              We are currently inviting select organizations to join our exclusive pilot program to stress-test our logic engines. Operational software cannot afford silent failures. A missed webhook or a corrupted database transition could mean a delayed client onboarding or a lost procurement invoice.
            </p>
            <p>
              Rather than opening the gates to thousands of users and hoping our architecture scales, we are manually provisioning our early-stage MVP to a tight cohort. We want to test our database query loads, routing logic, and transition speeds under real-world, high-pressure scenarios.
            </p>
          </div>
        </div>
      </motion.section>

      {/* =========================================
          SECTION 3: HOW IT WORKS (Vertical Timeline)
          ========================================= */}
      <section className="py-28 bg-slate-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              How the Pilot Works
            </h2>
            <p className="mt-4 text-lg text-slate-600 font-normal leading-relaxed">
              We ensure a highly structured testing environment. Every participant goes through a rigorous technical integration process.
            </p>
          </div>

          <div className="max-w-4xl mx-auto relative">
            {/* Timeline Line */}
            <div className="absolute left-[27px] top-4 bottom-4 w-1 bg-gray-200 rounded-full hidden md:block"></div>

            <div className="space-y-16">
              
              {/* Phase 1 */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative flex flex-col md:flex-row gap-8 items-start">
                <div className="w-14 h-14 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0 z-10 border-4 border-slate-50 shadow-sm relative">
                  1
                </div>
                <div className="bg-white p-8 sm:p-10 rounded-xl border border-gray-200 shadow-sm w-full">
                  <div className="flex items-center gap-3 mb-4">
                    <Settings className="w-6 h-6 text-[#008746]" />
                    <h3 className="text-2xl font-bold text-slate-900">Technical Provisioning</h3>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-4">Phase 1</span>
                  <p className="text-slate-600 leading-relaxed">
                    We manually configure your early-access instance. Our core engineering team works with your operations lead to translate one of your current, highly-frictional internal workflows into our beta system's logic format. We map the data fields, the conditional steps, and the exact department handoffs.
                  </p>
                </div>
              </motion.div>

              {/* Phase 2 */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative flex flex-col md:flex-row gap-8 items-start">
                <div className="w-14 h-14 bg-[#008746] text-white rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0 z-10 border-4 border-slate-50 shadow-sm relative">
                  2
                </div>
                <div className="bg-white p-8 sm:p-10 rounded-xl border border-gray-200 shadow-sm w-full">
                  <div className="flex items-center gap-3 mb-4">
                    <Activity className="w-6 h-6 text-[#008746]" />
                    <h3 className="text-2xl font-bold text-slate-900">Active Workload Testing</h3>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-4">Phase 2</span>
                  <p className="text-slate-600 leading-relaxed">
                    You utilize the platform for a defined segment of your daily internal routing. While your team executes their processes, our backend monitors system performance, database query loads, and transactional security. We capture direct bug reports and track exactly where the architecture succeeds or stalls.
                  </p>
                </div>
              </motion.div>

              {/* Phase 3 */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative flex flex-col md:flex-row gap-8 items-start">
                <div className="w-14 h-14 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0 z-10 border-4 border-slate-50 shadow-sm relative">
                  3
                </div>
                <div className="bg-white p-8 sm:p-10 rounded-xl border border-gray-200 shadow-sm w-full">
                  <div className="flex items-center gap-3 mb-4">
                    <GitCommit className="w-6 h-6 text-[#008746]" />
                    <h3 className="text-2xl font-bold text-slate-900">Iterative Feedback Loop</h3>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-4">Phase 3</span>
                  <p className="text-slate-600 leading-relaxed">
                    We conduct direct technical review calls. We don't want generic feedback; we want to understand specific interface friction, logic gaps in our state-machine, and missing feature requirements. These exact gaps dictate our engineering priorities for the subsequent development sprints.
                  </p>
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 4: WHAT USERS GET (Dark Grid)
          ========================================= */}
      <section className="py-28 bg-slate-950 text-white relative border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              What Pilot Users Get
            </h2>
            <p className="text-base text-slate-400">
              We treat our pilot participants as active development partners. Your time is compensated with priority infrastructure access.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-slate-900 p-10 rounded-xl border border-slate-800">
              <Terminal className="w-10 h-10 text-[#00c868] mb-6" />
              <h3 className="text-xl font-bold text-white mb-4">Early Platform Access</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                Unrestricted access to our workflow dashboard to execute and test daily process pipelines before the system is available to the general public.
              </p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-slate-900 p-10 rounded-xl border border-slate-800">
              <Code2 className="w-10 h-10 text-[#00c868] mb-6" />
              <h3 className="text-xl font-bold text-white mb-4">Direct Roadmap Input</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                A direct channel to shape our backend development priorities. Our engineering sprints will be based entirely on resolving your team's specific operational bottlenecks.
              </p>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-slate-900 p-10 rounded-xl border border-slate-800">
              <Users className="w-10 h-10 text-[#00c868] mb-6" />
              <h3 className="text-xl font-bold text-white mb-4">Engineering Support</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                You will not deal with chatbots or outsourced support desks. You will receive priority, direct technical support from our core development team during the entire evaluation phase.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 5: WHO IS THIS FOR (Visual Split)
          ========================================= */}
      <section className="py-28 bg-white border-b border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} className="lg:col-span-6 relative">
              <div className="absolute inset-0 bg-[#008746]/10 rounded-2xl transform -translate-x-4 translate-y-4"></div>
              <img 
                src="https://images.pexels.com/photos/3182743/pexels-photo-3182743.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&q=80" 
                alt="System transition schema mapping" 
                className="relative z-10 w-full h-[550px] object-cover rounded-2xl border border-gray-200 grayscale-[10%]"
              />
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} className="lg:col-span-6 space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-50 rounded flex items-center justify-center">
                  <Search className="w-6 h-6 text-[#008746]" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Eligibility Criteria</h3>
              </div>
              
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p>
                  To ensure our testing data is clean and actionable, we are highly selective about who we onboard. We are not looking for companies that want generic task trackers. 
                </p>
                <div className="space-y-4 mt-6">
                  <div className="flex gap-4 items-start bg-slate-50 p-4 rounded border border-gray-100">
                    <Database className="w-6 h-6 text-[#008746] flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 block mb-1">Process Heavy Operations</strong>
                      <span className="text-sm">You must rely on multi-step workflows that require authorizations across at least two internal departments.</span>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start bg-slate-50 p-4 rounded border border-gray-100">
                    <ShieldCheck className="w-6 h-6 text-[#008746] flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 block mb-1">Patience for Beta Software</strong>
                      <span className="text-sm">You understand this is an MVP. While data integrity is our priority, the UI will change frequently based on sprint deployments.</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 6: FINAL CTA & NEXT STEPS
          ========================================= */}
      <section id="apply-section" className="bg-[#008746] text-white py-32 px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
          className="max-w-4xl mx-auto text-center space-y-10"
        >
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.1]">
            Apply for Pilot Access
          </h2>
          <p className="text-xl sm:text-2xl text-emerald-50 font-normal max-w-3xl mx-auto leading-relaxed">
            Ready to shape our backend development? Apply below to initiate a technical review of your internal workflows.
          </p>
          <div className="pt-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-white text-[#008746] text-lg font-bold px-12 py-5 rounded-lg hover:bg-slate-50 transition-colors shadow-xl uppercase tracking-wider"
            >
              Initiate Technical Review
              <ArrowRight className="w-6 h-6" />
            </Link>
          </div>
          <p className="text-base text-emerald-200/90 mt-8 font-medium">
            Strictly limited capacity. Responses guaranteed within one working day.
          </p>
        </motion.div>
      </section>

    </div>
  );
};

export default Pilot;