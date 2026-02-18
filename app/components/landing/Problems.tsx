'use client';

import { motion } from 'motion/react';
import { Shield, Database, ArrowDownToLine, FileQuestion } from 'lucide-react';

const PROBLEMS = [
  {
    icon: Shield,
    title: "Regulatory Barriers to Access Data",
    description: "Privacy laws like GDPR, HIPAA, and DPDP lock sensitive data behind lengthy approvals, slowing AI and analytics projects by weeks or months.",
  },
  {
    icon: Database,
    title: "Limited & Biased Data",
    description: "Most datasets are small, skewed, or incomplete — causing unreliable models, higher error rates, and misleading insights.",
  },
  {
    icon: ArrowDownToLine,
    title: "Vast Amounts of Data Go Unused",
    description: "Up to 80% of enterprise data is never analyzed due to compliance, quality, and cleaning challenges — leaving valuable insights untapped.",
  },
  {
    icon: FileQuestion,
    title: "Missing Domain & Rare Event Data",
    description: "Critical edge cases in sectors like health, finance, and insurance are absent from historical data, making real-world readiness impossible.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const Problems = () => {
  return (
    <section className="relative z-20 py-24 bg-neutral-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-neutral-200 text-sm font-medium text-neutral-600 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            Problems Identified
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-neutral-900 mb-6 tracking-tight">
            The Data Exists. Access Doesn’t.
          </h2>
          <p className="text-red-500 font-medium text-lg md:text-xl">
            Zero overhead, fully flexible, giving developers total control.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6"
        >
          {PROBLEMS.map((problem, index) => {
            const Icon = problem.icon;
            // Asymmetric layout logic: 
            // 0 -> col-span-7 (Wide)
            // 1 -> col-span-5 (Narrow)
            // 2 -> col-span-5 (Narrow)
            // 3 -> col-span-7 (Wide)
            const colSpan = index === 0 || index === 3 ? "md:col-span-7" : "md:col-span-5";
            
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                className={`relative p-8 rounded-2xl bg-white border border-neutral-200 hover:shadow-lg hover:border-neutral-300 transition-shadow duration-300 ${colSpan}`}
              >
                <div className="mb-6 p-3 rounded-xl w-fit bg-blue-50 text-blue-600">
                  <Icon size={32} strokeWidth={1.5} />
                </div>

                <h3 className="text-xl font-bold text-neutral-900 mb-3">
                  {problem.title}
                </h3>
                <p className="text-neutral-500 leading-relaxed">
                  {problem.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Problems;
