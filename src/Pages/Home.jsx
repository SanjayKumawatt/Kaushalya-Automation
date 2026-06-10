import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, ShieldAlert, Workflow, Target, 
  GitCommit, Activity, Server, FileText, CheckCircle,
  Database, Users, LayoutDashboard, Clock, AlertTriangle
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const Home = () => {
  return (
    <div className="bg-[#fcfdfc] text-slate-900 font-sans pt-20">
      
      {/* =========================================
          SECTION 1: HERO (Massive & Immersive)
          ========================================= */}
      <section className="relative min-h-[95vh] flex items-center py-24 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80')" }}
        ></div>
        
        <div className="absolute inset-0 z-10 bg-gradient-to-br from-[#011a0d]/95 via-[#012210]/95 to-slate-950/98 backdrop-blur-[2px]"></div>

        <div className="max-w-7xl mx-auto w-full relative z-20 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="md:col-span-10 lg:col-span-9 space-y-8"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-3 py-1.5 rounded-sm backdrop-blur-md">
              Core Operations Infrastructure Beta
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
              Replace internal chaos with <span className="text-[#10b981]">mechanical execution.</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-slate-300 max-w-3xl font-normal leading-relaxed">
              KAUSHALYA AUTOMATION AND ENGINEERING PRIVATE LIMITED is actively developing a centralized operations engine. We are building the foundational logic layers necessary to enforce step-by-step accountability across your internal teams, currently testing our beta architecture with select pilot organizations.
            </p>
            
            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                to="/pilot"
                className="inline-flex items-center gap-2 bg-[#008746] text-white text-base font-semibold px-8 py-4 rounded hover:bg-[#007039] transition-colors shadow-sm uppercase tracking-wide border border-transparent"
              >
                Request Beta Access
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/company"
                className="inline-flex items-center gap-2 bg-transparent text-white text-base font-semibold px-8 py-4 rounded border border-slate-600 hover:border-slate-400 hover:bg-slate-800/50 transition-all uppercase tracking-wide"
              >
                Read Our Origin
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          SECTION 2: The Core Thesis (Heavy Text Intro)
          ========================================= */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={fadeUp}
        className="py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-gray-100"
      >
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <ShieldAlert className="w-12 h-12 text-[#008746] mx-auto" />
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            The invisible cost of unstructured internal growth.
          </h2>
          <p className="text-xl text-slate-600 leading-relaxed">
            We started this company because we noticed a critical flaw in how modern organizations attempt to scale. They invest heavily in customer-facing technology, but leave their internal operations to survive on spreadsheets, verbal agreements, and scattered email threads. 
          </p>
          <p className="text-lg text-slate-600 leading-relaxed">
            This creates an environment where the actual work isn't the bottleneck-coordinating the handoffs is. Our primary engineering directive is to completely eliminate this coordination drag.
          </p>
        </div>
      </motion.section>

      {/* =========================================
          SECTION 3: The 3 Core Problems (Deep Dive)
          ========================================= */}
      <section className="py-28 bg-slate-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="bg-white p-10 rounded-xl border border-gray-200 shadow-sm space-y-6"
            >
              <Users className="w-10 h-10 text-[#008746]" />
              <h3 className="text-2xl font-bold text-slate-900">The "Human Router" Dilemma</h3>
              <p className="text-slate-600 leading-relaxed">
                In most scaling companies, moving a standard process forward requires a highly-paid manager to act as a human router. They must manually check if Step A is done, locate the attached file, figure out who is responsible for Step B, and ping them to start working. This is administrative babysitting. We are building software that automatically handles this transition logic so your managers can actually manage.
              </p>
            </motion.div>

            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="bg-white p-10 rounded-xl border border-gray-200 shadow-sm space-y-6"
            >
              <FileText className="w-10 h-10 text-[#008746]" />
              <h3 className="text-2xl font-bold text-slate-900">Brittle Documentation</h3>
              <p className="text-slate-600 leading-relaxed">
                Standard Operating Procedures (SOPs) are traditionally written in static text documents. A text document cannot enforce its own rules. An employee can simply skip a required step, and the system won't throw an error. We are engineering a platform that turns passive text into active state-machines, where skipping a required validation is mechanically impossible.
              </p>
            </motion.div>

            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="bg-white p-10 rounded-xl border border-gray-200 shadow-sm space-y-6"
            >
              <AlertTriangle className="w-10 h-10 text-[#008746]" />
              <h3 className="text-2xl font-bold text-slate-900">The Illusion of Accountability</h3>
              <p className="text-slate-600 leading-relaxed">
                When a process spans multiple departments, accountability dissolves. If a provisioning request is delayed, identifying the bottleneck usually involves parsing through days of chat history. By building our platform around strict database logging, we are designing an environment where every action, delay, and approval is permanently timestamped.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 4: How We Build (Engineering Focus)
          ========================================= */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={fadeUp}
        className="py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-gray-100"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 space-y-8">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
              Designing deterministic state-routing infrastructure.
            </h2>
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                We are not building a generic AI chatbot or claiming to revolutionize global enterprise architectures overnight. We are a focused tech startup building reliable internal plumbing for business operations.
              </p>
              <p>
                Before we focus on complex frontend dashboards, our core sprint targets revolve entirely around database integrity. We are writing backend logic that ensures sequential data cannot be corrupted or bypassed during a multi-department handoff.
              </p>
              <p>
                We believe operational software should be perfectly predictable. Our active development centers on deterministic state routing-meaning given the same inputs, the platform will execute the exact same assignment path every single time without failure.
              </p>
            </div>
          </div>
          
          <div className="lg:col-span-6">
            <div className="bg-slate-900 p-8 sm:p-10 rounded-xl shadow-xl font-mono text-sm text-slate-300">
              <div className="flex gap-2 mb-6 border-b border-slate-700 pb-4">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
              </div>
              <div className="space-y-3">
                <p><span className="text-emerald-400">class</span> <span className="text-blue-300">WorkflowEngine</span> {'{'}</p>
                <p className="pl-4"><span className="text-slate-500">// Enforcing strict state transitions</span></p>
                <p className="pl-4"><span className="text-emerald-400">async</span> <span className="text-yellow-200">processHandoff</span>(currentStep, payload) {'{'}</p>
                <p className="pl-8"><span className="text-emerald-400">const</span> isValid = <span className="text-emerald-400">await</span> this.validateSchema(payload);</p>
                <p className="pl-8"><span className="text-emerald-400">if</span> (!isValid) <span className="text-emerald-400">throw new</span> <span className="text-red-400">Error</span>('Data corrupted');</p>
                <p className="pl-8 text-slate-500">// Lock state and route to next department</p>
                <p className="pl-8"><span className="text-emerald-400">await</span> this.database.logTimestamp(payload.userId);</p>
                <p className="pl-8"><span className="text-emerald-400">return</span> this.assignNextNode(currentStep);</p>
                <p className="pl-4">{'}'}</p>
                <p>{'}'}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* =========================================
          SECTION 5: Target Nodes (Use Case Deep Dives)
          ========================================= */}
      <section className="py-28 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Where our engine creates the most impact.
            </h2>
            <p className="mt-6 text-lg text-slate-600 font-normal leading-relaxed">
              Our early-stage infrastructure is being designed specifically for operational nodes that suffer from high administrative friction, scattered communications, and strict sequential dependencies.
            </p>
          </div>

          <div className="space-y-12">
            {/* Deep Dive 1 */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start bg-slate-50 p-8 lg:p-12 rounded-2xl border border-gray-100"
            >
              <div className="lg:w-1/3">
                <Workflow className="w-12 h-12 text-[#008746] mb-6" />
                <h3 className="text-2xl font-bold text-slate-900">Inter-Department Onboarding</h3>
              </div>
              <div className="lg:w-2/3 space-y-4 text-slate-600 text-lg leading-relaxed">
                <p>
                  Bringing a new employee or client online requires synchronized actions from HR, IT, and Finance. Currently, this relies on a chain of emails that often breaks down midway.
                </p>
                <p>
                  We are building the blueprints that will automate these asynchronous task assignments. Our goal is to ensure IT doesn't even receive the prompt to start provisioning software until HR has mechanically validated the contract state in the central database.
                </p>
              </div>
            </motion.div>

            {/* Deep Dive 2 */}
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start bg-slate-50 p-8 lg:p-12 rounded-2xl border border-gray-100"
            >
              <div className="lg:w-1/3">
                <Database className="w-12 h-12 text-[#008746] mb-6" />
                <h3 className="text-2xl font-bold text-slate-900">Structured Approvals</h3>
              </div>
              <div className="lg:w-2/3 space-y-4 text-slate-600 text-lg leading-relaxed">
                <p>
                  Relying on chat channels for procurement or document approvals leads to version control nightmares and missing authorization records.
                </p>
                <p>
                  Our beta architecture is testing structured pipelines where a document or request must clear specific, role-based authorization gates before it can mathematically proceed to the external execution phases.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================
          SECTION 6: The Wasted Hours Calculation
          ========================================= */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={fadeUp}
        className="py-28 bg-slate-900 text-white border-b border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <Clock className="w-12 h-12 text-[#00c868]" />
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
                The massive cost of manual task tracking.
              </h2>
              <div className="space-y-6 text-lg text-slate-300 leading-relaxed">
                <p>
                  Every time a team member has to stop their core work to ask, "What is the status of this request?", your organization bleeds money. 
                </p>
                <p>
                  When you multiply 15 minutes of status-chasing per employee, across multiple handoffs, over hundreds of processes a month, the financial drag of poor infrastructure becomes the largest hidden expense on your balance sheet.
                </p>
                <p>
                  We are building KAUSHALYA AUTOMATION to structurally eliminate that specific expense.
                </p>
              </div>
            </div>
            
            <div className="bg-slate-800 p-10 rounded-2xl border border-slate-700">
               <h4 className="text-xl font-bold text-white mb-8 border-b border-slate-700 pb-4">
                 Active Sprint Focus Areas
               </h4>
               <ul className="space-y-8">
                 <li className="flex items-start gap-4">
                   <Server className="w-6 h-6 text-[#00c868] flex-shrink-0 mt-1" />
                   <div>
                     <span className="text-white font-bold block text-lg">Centralized Data Logging</span>
                     <span className="text-slate-400 block mt-2">Writing queries to capture every state change instantly.</span>
                   </div>
                 </li>
                 <li className="flex items-start gap-4">
                   <Target className="w-6 h-6 text-[#00c868] flex-shrink-0 mt-1" />
                   <div>
                     <span className="text-white font-bold block text-lg">Condition Based Routing</span>
                     <span className="text-slate-400 block mt-2">Testing logic paths that assign tasks based on payload data.</span>
                   </div>
                 </li>
                 <li className="flex items-start gap-4">
                   <LayoutDashboard className="w-6 h-6 text-[#00c868] flex-shrink-0 mt-1" />
                   <div>
                     <span className="text-white font-bold block text-lg">Unified Operator Dashboard</span>
                     <span className="text-slate-400 block mt-2">Designing low-latency interfaces for rapid task execution.</span>
                   </div>
                 </li>
               </ul>
            </div>
          </div>
        </div>
      </motion.section>

      {/* =========================================
          SECTION 7: Transparency Checklist (Startup Proof)
          ========================================= */}
      <section className="py-28 bg-white border-b border-gray-100">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUp}
          className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Building in public. Transparent execution.
            </h2>
            <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">
              We are an early-stage startup. We do not claim to possess a globally distributed enterprise infrastructure right now. Our focus is strictly on architectural stability.
            </p>
          </div>

          <div className="bg-slate-50 p-12 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900 mb-8 border-b border-gray-200 pb-6 text-center">
              Our Operational Mandate
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 text-left">
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-[#008746] flex-shrink-0 mt-0.5" />
                <p className="text-base text-slate-700 font-medium leading-relaxed">Headquartered in Dehradun, Uttarakhand, focusing purely on core engineering execution.</p>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-[#008746] flex-shrink-0 mt-0.5" />
                <p className="text-base text-slate-700 font-medium leading-relaxed">Currently building and testing MVP architectures. We strictly avoid inflated enterprise claims.</p>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-[#008746] flex-shrink-0 mt-0.5" />
                <p className="text-base text-slate-700 font-medium leading-relaxed">Direct, priority engineering support for all active pilot program participants.</p>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle className="w-6 h-6 text-[#008746] flex-shrink-0 mt-0.5" />
                <p className="text-base text-slate-700 font-medium leading-relaxed">Strict focus on sequential process automation, deliberately avoiding generic feature bloat.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =========================================
          SECTION 8: FINAL CTA
          ========================================= */}
      <section className="bg-[#008746] text-white py-32 px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUp}
          className="max-w-4xl mx-auto text-center space-y-10"
        >
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.1]">
            Ready to test our logic engine?
          </h2>
          <p className="text-xl sm:text-2xl text-emerald-50 font-normal max-w-3xl mx-auto leading-relaxed">
            We are actively reviewing applications for our early testing cohort. Work directly with our engineering team to implement our process routing logic within your organization.
          </p>
          <div className="pt-8">
            <Link
              to="/pilot"
              className="inline-flex items-center gap-3 bg-white text-[#008746] text-lg font-bold px-12 py-5 rounded-lg hover:bg-slate-50 transition-colors shadow-xl uppercase tracking-wider"
            >
              Initiate Technical Review
              <ArrowRight className="w-6 h-6" />
            </Link>
          </div>
          <p className="text-base text-emerald-200/90 mt-8 font-medium">
            We manually provision early-access instances to ensure database stability. Responses guaranteed within one working day.
          </p>
        </motion.div>
      </section>

    </div>
  );
};

export default Home;