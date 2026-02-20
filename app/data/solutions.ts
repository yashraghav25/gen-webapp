
import { 
  HeartPulse, 
  ShieldCheck, 
  Network, 
  Zap, 
  FlaskConical, 
  Database, 
  LayoutTemplate, 
  Sparkles 
} from "lucide-react";

export const SOLUTIONS_DATA = {
  hero: {
    badge: "Solutions",
    title: "Turn Restricted Data into AI-Ready Intelligence",
    subtitle: "Design, deploy, and scale AI systems using compliant, high-fidelity data without slowing innovation."
  },
  enterprises: {
    title: "Genuity for Enterprises",
    items: [
      {
        id: "healthcare",
        icon: HeartPulse,
        title: "Healthcare",
        description: "Enable faster development of clinical AI models without exposing patient data. Synthetic datasets help address data scarcity in rare diseases and allow hospitals and research institutions to collaborate without legal or privacy constraints."
      },
      {
        id: "bfsi",
        icon: ShieldCheck,
        title: "BFSI",
        description: "Train fraud detection, credit scoring, and risk models using large-scale synthetic financial data. Stress-test models under extreme market scenarios while remaining fully compliant with regulatory requirements."
      },
      {
        id: "autonomous",
        icon: Network,
        title: "Autonomous System",
        description: "Simulate millions of rare and safety-critical scenarios for autonomous vehicles and drones. Reduce reliance on costly real-world data collection and accelerate regulatory approvals through synthetic testing."
      }
    ]
  },
  developers: {
    title: "Genuity for Developers",
    items: [
      {
        id: "accuracy",
        icon: ShieldCheck,
        title: "Model Accuracy",
        description: "Improve model accuracy and generalization by augmenting real datasets with high-fidelity synthetic data. Train on rare edge cases and underrepresented scenarios that are difficult to capture naturally."
      },
      {
        id: "efficiency",
        icon: Zap,
        title: "Time Efficiency",
        description: "Reduce time spent on data collection and cleaning by generating clean, labeled synthetic datasets on demand. Accelerate experimentation and shorten development cycles."
      },
      {
        id: "experimentation",
        icon: FlaskConical,
        title: "Safe Experimentation",
        description: "Test models on high-risk or ethically sensitive scenarios using synthetic data. Evaluate behavior under extreme conditions without compromising safety or compliance."
      }
    ],
    fullWidthItem: {
      id: "data-extender",
      icon: ShieldCheck,
      title: "Powered by Data Extender",
      description: "Generate customized datasets using simple prompts. Instantly scale data generation and integrate seamlessly into existing ML workflows with a developer-first synthetic data engine."
    }
  },
  researchers: {
    title: "Genuity for General Users & Researchers",
    items: [
      {
        id: "access",
        icon: Database,
        title: "Data Access",
        description: "Access realistic, privacy-safe datasets without handling sensitive or regulated data. Synthetic data preserves statistical properties while eliminating legal and compliance risks."
      },
      {
        id: "discovery",
        icon: LayoutTemplate,
        title: "No-Code Discovery",
        description: "Create and explore datasets through intuitive no-code interfaces. Enable domain experts to define data distributions and relationships without relying on engineering teams."
      },
      {
        id: "enhancement",
        icon: Sparkles,
        title: "Model Enhancement",
        description: "Augment limited datasets with synthetic samples to improve model robustness. Address data imbalance and scarcity while improving real-world performance."
      }
    ]
  }
};
