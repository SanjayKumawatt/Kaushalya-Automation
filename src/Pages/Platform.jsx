import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Layers, GitBranch, Terminal, 
  Database, PlayCircle, ShieldCheck, Cpu
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Platform = () => {
  return (
    <div className="bg-[#fcfdfc] text-slate-900 font-sans pt-24">
      
      {/* =========================================
          SECTION 1: HERO (Modern Split Layout with Image)
          ========================================= */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-8 pr-0 lg:pr-8"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#008746] bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-sm">
              Early-stage operational software beta
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              Give your team a <span className="text-[#008746]">structured process</span> to follow.
            </h1>
            <p className="text-lg text-slate-600 font-normal leading-relaxed">
              We are actively building a cloud-hosted workflow engine designed to map sequential tasks, manage logic-based transitions, and eliminate the friction of manual handoffs. We are currently testing pilot workloads to refine our core state-routing architecture.
            </p>
            <div className="pt-2">
              <Link
                to="/pilot"
                className="inline-flex items-center gap-2 bg-[#008746] text-white text-sm font-semibold px-8 py-4 rounded hover:bg-[#007039] transition-colors shadow-sm uppercase tracking-wide"
              >
                Register Early Interest
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 relative"
          >
            {/* Offset Background Block for Modern Aesthetic */}
            <div className="absolute inset-0 bg-slate-900 rounded-xl transform translate-x-4 translate-y-4"></div>
            <img 
              src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&q=80" 
              alt="Team mapping processes" 
              className="relative z-10 w-full h-[500px] object-cover rounded-xl border border-slate-800 grayscale-[20%] contrast-125"
            />
            {/* Floating Status Card */}
            <div className="absolute bottom-8 -left-8 z-20 bg-white p-4 rounded-lg shadow-xl border border-gray-100 flex items-center gap-4">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                <PlayCircle className="w-5 h-5 text-[#008746]" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Engine Status</p>
                <p className="text-sm text-slate-900 font-medium">Processing Pilot Workloads</p>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* =========================================
          SECTION 2: Core Value Prop (Sticky Layout with Deep Text)
          ========================================= */}
      <section className="py-24 bg-slate-50 border-b border-gray-200 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="lg:col-span-5 sticky top-32 space-y-6"
            >
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
                The operational drag in scaling teams.
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Most organizations operate on execution speed, yet core teams remain bogged down by fragmented task distribution. Operations managers spend critical hours chasing status updates across chat applications, manually reconstructing sequence dependencies, and maintaining brittle spreadsheet trackers.
              </p>
            </motion.div>

            <div className="lg:col-span-7 space-y-12">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <img 
                  src="https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&q=80" 
                  alt="Fragmented operations" 
                  className="w-full h-[400px] object-cover rounded-xl border border-gray-200 mb-8 grayscale-[10%]"
                />
              </motion.div>
              
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white p-10 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">The Engine We Are Building to Eliminate It</h3>
                <p className="text-base text-slate-600 leading-relaxed mb-6">
                  We are engineering a clean, lightweight SaaS platform explicitly targeted at removing this coordination layer friction. Our early-stage beta focuses entirely on one primary directive: consolidating operational variables into an active, single-view dashboard.
                </p>
                <p className="text-base text-slate-600 leading-relaxed">
                  We are currently writing the database queries that will resolve workflow states instantly, bypassing the need for multi-tiered navigational depth or endless status meetings.
                </p>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 3: Dark Mode Technical Expansion (Visual Contrast)
          ========================================= */}
      <section className="py-24 bg-slate-950 text-white relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#012210]/40 to-transparent z-0 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-3xl mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-6">
              Active Platform Code Sprints & Modules
            </h2>
            <p className="text-lg text-slate-400">
              What our engineering team is actively tracking, building, and deploying into our beta staging environments. We focus strictly on operational architecture.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Module 1 */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-slate-900/80 p-8 rounded-lg border border-slate-800 hover:border-emerald-800 transition-colors">
              <Layers className="w-8 h-8 text-[#00c868] mb-5" />
              <h3 className="text-xl font-bold text-white mb-3">Unified State Tracking</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                We are actively assembling a fast, single-screen interface engineered for tracking multi-stage sequential jobs. We are stripping away extraneous UI elements to prioritize low data overhead and high-speed data retrieval.
              </p>
            </motion.div>

            {/* Module 2 */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-slate-900/80 p-8 rounded-lg border border-slate-800 hover:border-emerald-800 transition-colors">
              <GitBranch className="w-8 h-8 text-[#00c868] mb-5" />
              <h3 className="text-xl font-bold text-white mb-3">Conditional Routing Engine</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                Our active development focus is on processing step-by-step logic switches. Once deployed, this core architecture will automatically delegate operational actions to specific team members based on strict, predefined validation rules.
              </p>
            </motion.div>

            {/* Module 3 */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-slate-900/80 p-8 rounded-lg border border-slate-800 hover:border-emerald-800 transition-colors">
              <Terminal className="w-8 h-8 text-[#00c868] mb-5" />
              <h3 className="text-xl font-bold text-white mb-3">Asynchronous Webhook Receivers</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                Our engineering team is compiling custom target endpoints designed to capture incoming HTTP POST notifications from disparate corporate tools, heavily reducing manual ledger entry.
              </p>
            </motion.div>

            {/* Module 4 */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-slate-900/80 p-8 rounded-lg border border-slate-800 hover:border-emerald-800 transition-colors">
              <Database className="w-8 h-8 text-[#00c868] mb-5" />
              <h3 className="text-xl font-bold text-white mb-3">Task Schema Architecture</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                We are currently designing the underlying database structures required to process workflow blueprints and track audit histories without requiring bloated, legacy enterprise management systems.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 4: Infrastructure Image Layout (Massive Visual Anchor)
          ========================================= */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200"
          >
            <img 
              src="https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1920&h=800&q=80" 
              alt="Engineering backend infrastructure" 
              className="w-full h-[600px] object-cover grayscale-[30%] opacity-90"
            />
            {/* Overlay Content Panel */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent flex items-center">
              <div className="p-8 sm:p-16 max-w-2xl space-y-6">
                <ShieldCheck className="w-12 h-12 text-[#00c868]" />
                <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
                  Built for logic, not just looks.
                </h2>
                <p className="text-lg text-slate-300 leading-relaxed">
                  We are not an idea lab. We are an operational tech startup currently architecting concrete database structures. We refuse to use futuristic marketing language for software that requires grounded, secure transactional consistency.
                </p>
                <div className="pt-4">
                  <Link to="/company" className="text-[#00c868] hover:text-white font-medium flex items-center gap-2 transition-colors">
                    Read our core engineering philosophy <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          SECTION 5: Step-by-Step System Flow (Adding Depth)
          ========================================= */}
      <section className="py-24 bg-slate-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              The lifecycle of a state transition.
            </h2>
            <p className="mt-4 text-lg text-slate-600 font-normal leading-relaxed">
              How our backend infrastructure handles a single step-change without human intervention.
            </p>
          </div>

          <div className="relative">
            {/* Connecting Line for Desktop */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -translate-y-1/2 z-0"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
              
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm text-center relative">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-6 shadow-md border-4 border-white">1</div>
                <Cpu className="w-8 h-8 text-[#008746] mx-auto mb-4" />
                <h4 className="text-lg font-bold text-slate-900 mb-2">Ingest & Parse</h4>
                <p className="text-sm text-slate-600">The webhook receiver captures the payload and identifies the current workflow instance ID.</p>
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm text-center relative">
                <div className="w-12 h-12 bg-[#008746] text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-6 shadow-md border-4 border-white">2</div>
                <ShieldCheck className="w-8 h-8 text-[#008746] mx-auto mb-4" />
                <h4 className="text-lg font-bold text-slate-900 mb-2">Rule Validation</h4>
                <p className="text-sm text-slate-600">The routing engine consults the schema blueprint to verify if all strict conditional gates are met.</p>
              </motion.div>

              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm text-center relative">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-6 shadow-md border-4 border-white">3</div>
                <ArrowRight className="w-8 h-8 text-[#008746] mx-auto mb-4" />
                <h4 className="text-lg font-bold text-slate-900 mb-2">Assign & Log</h4>
                <p className="text-sm text-slate-600">Ownership is transferred to the next operational node and the exact timestamp is recorded in the audit trail.</p>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 6: FINAL CTA 
          ========================================= */}
      <section className="bg-[#008746] text-white py-24 px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUp}
          className="max-w-4xl mx-auto text-center space-y-8"
        >
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
            Help us test this infrastructure.
          </h2>
          <p className="text-lg sm:text-xl text-emerald-50 font-normal max-w-2xl mx-auto leading-relaxed">
            We are actively seeking select organizations to join our pilot program. Partner with us to run your operational bottlenecks through our state-routing engine.
          </p>
          <div className="pt-6">
            <Link
              to="/pilot"
              className="inline-flex items-center gap-2 bg-white text-[#008746] text-base font-bold px-10 py-4 rounded hover:bg-slate-50 transition-colors shadow-lg uppercase tracking-wider"
            >
              Register Early Interest
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default Platform;