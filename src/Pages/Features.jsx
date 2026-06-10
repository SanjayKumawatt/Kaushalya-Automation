import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Layers, GitBranch, Database, Settings, 
  ShieldAlert, Cpu, Search, Lock, FileText, CheckCircle2, 
  HelpCircle, Shuffle, ShieldCheck, Activity
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const Features = () => {
  return (
    <div className="bg-[#fcfdfc] text-slate-900 font-sans pt-20">
      
      {/* =========================================
          SECTION 1: MASSIVE HERO BLOCK
          ========================================= */}
      <section className="relative min-h-[90vh] flex items-center py-28 px-4 sm:px-6 lg:px-8 border-b border-slate-900 bg-slate-950 text-white overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-25 grayscale contrast-125"
          style={{ backgroundImage: "url('https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80')" }}
        ></div>
        <div className="absolute inset-0 z-10 bg-gradient-to-br from-slate-950 via-slate-900/95 to-[#011f0f]/95"></div>

        <div className="max-w-7xl mx-auto w-full relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-8 space-y-6"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#00c868] bg-emerald-950/60 border border-emerald-900/40 px-3 py-1.5 rounded-sm">
              Core Engine Architecture
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
              Focused engineering for <span className="text-[#00c868]">internal operations.</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl font-normal leading-relaxed">
              We are not attempting to build generic software for every possible use case. Our platform is being engineered exclusively for the daily realities of process-heavy operational teams. By narrowing our focus, we are building deeper, more reliable sequential workflows.
            </p>
            <div className="pt-4">
              <Link
                to="/pilot"
                className="inline-flex items-center gap-3 bg-[#008746] text-white text-base font-semibold px-8 py-4 rounded hover:bg-[#007039] transition-colors shadow-lg uppercase tracking-wide"
              >
                Apply for Pilot Access
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          SECTION 2: STATEMENT OF INTENT (High Volume Text)
          ========================================= */}
      <motion.section 
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
        className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-gray-100"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-2">Our Technical Stance</span>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 leading-tight">
              Why deterministic code loops outperform legacy text documentation.
            </h2>
          </div>
          <div className="lg:col-span-7 text-slate-600 space-y-6 text-base sm:text-lg font-normal leading-relaxed">
            <p>
              When operations break down, organizations traditionally respond by writing longer, more dense text protocols. These static Standard Operating Procedures (SOPs) satisfy high-level compliance checkers but fail completely in day-to-day execution. They sit buried inside local directory folders while operators continue to rely on guesswork and arbitrary communication threads.
            </p>
            <p>
              We are engineering a system designed to bridge the structural gap between compliance design and daily task management. Our platform operates on strict, deterministic logic blocks. Instead of asking teams to cross-verify written protocols, our state machine structurally restricts action steps until backend criteria are validated down to the field level.
            </p>
          </div>
        </div>
      </motion.section>

      {/* =========================================
          SECTION 3: CAPABILITY 1 - Blueprinting (Split View)
          ========================================= */}
      <section className="py-28 bg-white border-b border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="lg:col-span-6 space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-50 rounded flex items-center justify-center">
                  <Layers className="w-6 h-6 text-[#008746]" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Process Blueprinting & Standardization</h3>
              </div>
              
              <div className="space-y-6">
                <div className="border-l-4 border-red-500 pl-6 space-y-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">The Status Quo</span>
                  <p className="text-slate-600 text-sm sm:text-base">
                    Standard Operating Procedures (SOPs) usually live in dead text documents that nobody reads, leading to inconsistent execution, skipped steps, and constant training bottlenecks.
                  </p>
                </div>
                <div className="border-l-4 border-amber-500 pl-6 space-y-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">The Technical Challenge</span>
                  <p className="text-slate-600 text-sm sm:text-base">
                    Translating static text protocols into dynamic, executable state machines that operators can actively interact with without crashing runtime database instances.
                  </p>
                </div>
                <div className="border-l-4 border-[#008746] pl-6 space-y-2 bg-emerald-50/40 py-4 pr-4 rounded-r-xl">
                  <span className="text-xs font-bold text-[#008746] uppercase tracking-widest block">Our Implementation</span>
                  <p className="text-slate-700 font-medium text-sm sm:text-base">
                    Our MVP platform is actively testing pipeline logic that turns static checklists into active, assignable tracks. We are building backend systems designed to enforce required form fields and data validation before a user is permitted to move a process to the next sequential step.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="lg:col-span-6 relative">
              <div className="absolute inset-0 bg-slate-100 rounded-2xl transform translate-x-4 translate-y-4"></div>
              <img 
                src="https://images.pexels.com/photos/7376/startup-photos.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&q=80" 
                alt="Process optimization mapping setup" 
                className="relative z-10 w-full h-[550px] object-cover rounded-2xl border border-gray-200 grayscale-[15%]"
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 4: CAPABILITY 2 - Handoffs (Alternate Layout)
          ========================================= */}
      <section className="py-28 bg-slate-50 border-b border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="lg:col-span-6 order-2 lg:order-1 relative">
              <div className="absolute inset-0 bg-[#008746]/10 rounded-2xl transform -translate-x-4 translate-y-4"></div>
              <img 
                src="https://images.pexels.com/photos/3182759/pexels-photo-3182759.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&q=80" 
                alt="System transition schema mapping" 
                className="relative z-10 w-full h-[550px] object-cover rounded-2xl border border-gray-200 grayscale-[25%] contrast-115"
              />
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="lg:col-span-6 order-1 lg:order-2 space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-50 rounded flex items-center justify-center">
                  <GitBranch className="w-6 h-6 text-[#008746]" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Automated Handoffs & Conditional Logic</h3>
              </div>
              
              <div className="space-y-6">
                <div className="border-l-4 border-red-500 pl-6 space-y-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">The Status Quo</span>
                  <p className="text-slate-600 text-sm sm:text-base">
                    Moving a task from Procurement to Finance, or HR to IT, traditionally requires manual emails and pings. Tasks stall simply because the next department in line doesn't know the prerequisite step is complete.
                  </p>
                </div>
                <div className="border-l-4 border-amber-500 pl-6 space-y-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">The Technical Challenge</span>
                  <p className="text-slate-600 text-sm sm:text-base">
                    Developing background listeners that dynamically catch step-completions and update relational table indices without risking concurrent lock contention or queue stalling.
                  </p>
                </div>
                <div className="border-l-4 border-[#008746] pl-6 space-y-2 bg-emerald-50/40 py-4 pr-4 rounded-r-xl">
                  <span className="text-xs font-bold text-[#008746] uppercase tracking-widest block">Our Implementation</span>
                  <p className="text-slate-700 font-medium text-sm sm:text-base">
                    We are developing a robust handoff engine. Pilot users are currently testing beta features that trigger automated step-assignments based on "If/Then" data parameters. We are designing the architecture to handle these asynchronous transitions securely across internal teams.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 5: GRANULAR TECHNICAL DEEP DIVE (6-Card Grid)
          ========================================= */}
      <section className="py-28 bg-slate-950 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Under the Hood: Foundational Logic Units
            </h2>
            <p className="text-base text-slate-400">
              We focus strictly on structural consistency. Here is how our underlying software architecture handles data state updates behind the scenes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 space-y-4">
              <Lock className="w-8 h-8 text-[#00c868]" />
              <h4 className="text-lg font-bold text-white">Atomic State Transitions</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                We are writing transition routines designed to execute as isolated database units. If any step validation fails mid-route, the system mechanically rolls back all changes to protect record accuracy.
              </p>
            </div>

            <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 space-y-4">
              <Shuffle className="w-8 h-8 text-[#00c868]" />
              <h4 className="text-lg font-bold text-white">Multi-Conditional Switches</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                Our active engineering sprint focuses on parsing complex "If/Then/Else" arrays. The engine reads form payload values instantly to select the subsequent human assignment path based on rigid rule patterns.
              </p>
            </div>

            <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 space-y-4">
              <FileText className="w-8 h-8 text-[#00c868]" />
              <h4 className="text-lg font-bold text-white">Immutable Blueprint Parsing</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                Workflow schemas are tracked via structured configuration parameters. This architecture prevents individual operators from inadvertently editing sequence order while an operation is actively running.
              </p>
            </div>

            <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 space-y-4">
              <Activity className="w-8 h-8 text-[#00c868]" />
              <h4 className="text-lg font-bold text-white">Asynchronous Job Queues</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                The core logic utilizes background workers to delegate alert triggers independently, protecting system dashboard latency even when processing multi-tiered dependency routing paths.
              </p>
            </div>

            <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 space-y-4">
              <Cpu className="w-8 h-8 text-[#00c868]" />
              <h4 className="text-lg font-bold text-white">Data Type Enforcement</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                Every data ingestion field is mapped against strict typing criteria. Non-standard inputs are instantly isolated at the endpoint, shielding system pipelines from corrupted parameters.
              </p>
            </div>

            <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 space-y-4">
              <Settings className="w-8 h-8 text-[#00c868]" />
              <h4 className="text-lg font-bold text-white">Role Access Guardrails</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                Permissions are tracked directly inside the authorization layer database queries, guaranteeing that tasks cannot be hijacked or completed by unverified operator roles.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 6: CAPABILITY 3 - Logging (Split View)
          ========================================= */}
      <section className="py-28 bg-white border-b border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="lg:col-span-6 space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-50 rounded flex items-center justify-center">
                  <Search className="w-6 h-6 text-[#008746]" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Pipeline Visibility & Audit Logging</h3>
              </div>
              
              <div className="space-y-6">
                <div className="border-l-4 border-red-500 pl-6 space-y-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">The Status Quo</span>
                  <p className="text-slate-600 text-sm sm:text-base">
                    Operations leads often manage in the dark, lacking clear visibility into where a specific client onboarding or purchase request is currently delayed. Troubleshooting requires hunting across chat chains.
                  </p>
                </div>
                <div className="border-l-4 border-amber-500 pl-6 space-y-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">The Technical Challenge</span>
                  <p className="text-slate-600 text-sm sm:text-base">
                    Structuring the database schemas to permit rapid querying of deep workflow logs without degrading the transactional performance of the primary team dashboards.
                  </p>
                </div>
                <div className="border-l-4 border-[#008746] pl-6 space-y-2 bg-emerald-50/40 py-4 pr-4 rounded-r-xl">
                  <span className="text-xs font-bold text-[#008746] uppercase tracking-widest block">Our Implementation</span>
                  <p className="text-slate-700 font-medium text-sm sm:text-base">
                    The infrastructure includes an early-stage logging module designed to track timestamps, user actions, and step completions. While currently in its foundational form, we are designing this module to eventually give operational managers clear, real-time visibility into their entire process pipeline.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="lg:col-span-6 relative">
              <div className="absolute inset-0 bg-slate-100 rounded-2xl transform -translate-x-4 translate-y-4"></div>
              <img 
                src="https://images.pexels.com/photos/57007/pexels-photo-57007.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&q=80" 
                alt="Database logging parameters monitoring" 
                className="relative z-10 w-full h-[550px] object-cover rounded-2xl border border-gray-200 grayscale-[5%]"
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 7: MICRO-CAPABILITIES LIST (High Volume Points)
          ========================================= */}
      <section className="py-24 bg-slate-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 max-w-3xl">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Granular Logic Layers In Active Build</h3>
            <p className="text-slate-600 mt-2 text-sm sm:text-base">
              We are progressively refining sub-modules within our core workflows system to ensure broad architectural stability upon initial deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-700 text-sm sm:text-base">
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-[#008746] flex-shrink-0 mt-0.5" />
                <p><strong>Field-Level Dependency Guards:</strong> Restricts task submission until backend verification logic confirms all prerequisite file uploads are verified.</p>
              </div>
              <div className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-[#008746] flex-shrink-0 mt-0.5" />
                <p><strong>Deterministic Index Lookups:</strong> Optimizing step indexing algorithms to route multi-department transition points without querying structural database loops redundantly.</p>
              </div>
              <div className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-[#008746] flex-shrink-0 mt-0.5" />
                <p><strong>Asynchronous Log Consolidation:</strong> Engineering background data consolidation routines that isolate user delay logs without slowing primary tracking instances.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-[#008746] flex-shrink-0 mt-0.5" />
                <p><strong>Role-Based Access Queries:</strong> Embedding rigid access validation rules directly inside core transactional statements to protect sensitive database updates.</p>
              </div>
              <div className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-[#008746] flex-shrink-0 mt-0.5" />
                <p><strong>Target Endpoint Mapping:</strong> Actively testing webhook routing structures designed to ingest structured POST notifications from external corporate tooling components.</p>
              </div>
              <div className="flex gap-3 items-start">
                <CheckCircle2 className="w-5 h-5 text-[#008746] flex-shrink-0 mt-0.5" />
                <p><strong>State Historical Storage:</strong> Architecting custom data schemas optimized to preserve immutable process modification histories for deep compliance auditing routines.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 8: TECHNICAL USE-CASE DEEP DIVE (Wide Image Anchor)
          ========================================= */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-200"
          >
            <img 
              src="https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg?auto=compress&cs=tinysrgb&w=1920&h=800&q=80" 
              alt="Software logic stress testing engineering environment" 
              className="w-full h-[500px] object-cover grayscale-[20%]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent flex items-center">
              <div className="p-8 sm:p-12 max-w-2xl space-y-4 text-white">
                <ShieldCheck className="w-12 h-12 text-[#00c868]" />
                <h4 className="text-2xl sm:text-4xl font-bold tracking-tight">Rigorous Code Sprints For Data Integrity</h4>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  We are building an honest MVP tool focused entirely on solving single sequence failures. Our development roadmap demands extensive technical review processes on staging setups before moving logic parameters to active pilot user configurations.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          SECTION 9: SYSTEM BUILD DISCLAIMER
          ========================================= */}
      <section className="py-20 bg-slate-50 border-b border-gray-100">
        <div className="max-w-4xl mx-auto text-center space-y-4 px-4">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-gray-200 mx-auto shadow-sm">
            <HelpCircle className="w-5 h-5 text-slate-400" />
          </div>
          <h4 className="text-xl font-bold text-slate-900">Current Validation Phase Notice</h4>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            The platform modules and granular logic capabilities described on this page represent our core software development focus areas. We are actively conducting performance stress tests on our state management infrastructure to guarantee data integrity across sequential process routing lines.
          </p>
        </div>
      </section>

      {/* =========================================
          SECTION 10: EXTENDED CTA
          ========================================= */}
      <section className="bg-[#008746] text-white py-28 px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp}
          className="max-w-4xl mx-auto text-center space-y-8"
        >
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.1]">
            Help us test this infrastructure.
          </h2>
          <p className="text-lg sm:text-xl text-emerald-50 font-normal max-w-2xl mx-auto leading-relaxed">
            We are actively seeking select organizations to join our pilot program. Partner with our core engineering team to run your complex operational workflows through our early-stage routing architecture.
          </p>
          <div className="pt-6">
            <Link
              to="/pilot"
              className="inline-flex items-center gap-3 bg-white text-[#008746] text-base font-bold px-10 py-4 rounded hover:bg-slate-50 transition-colors shadow-lg uppercase tracking-wider"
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

export default Features;