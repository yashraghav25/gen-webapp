
import { 
  ShieldAlert, 
  ShieldCheck, 
  Database, 
  Layers, 
  Zap, 
  Lock, 
  Activity, 
  Users, 
  Building2, 
  Globe 
} from "lucide-react";

export const ABOUT_DATA = {
  hero: {
    heading: "We’re Building the Data Layer for AI.",
    subheading: "Genuity is a privacy-native data infrastructure company helping teams turn raw, sensitive, and fragmented data into production-ready datasets — in minutes.",
    supportingParagraph: "AI doesn’t fail because models are weak. AI fails because data is inaccessible, unusable, and blocked by compliance. We exist to solve that.",
    missionStatement: "At Genuity, we make data AI-ready through autonomous data intelligence, synthetic dataset generation, and secure privacy-first pipelines — so enterprises can move from pilot to production without waiting months for approvals.",
    cta: {
      primary: "Explore Vulpix",
      secondary: "Talk to Us"
    }
  },
  mission: {
    title: "Our Mission",
    body: [
      "We believe the future of human-computer interaction lies in intelligent interfaces that adapt in real time — understanding context, intent, and the needs of modern organizations.",
      "Our mission is to empower teams to build AI products faster by removing the biggest blocker: data readiness.",
      "Genuity enables organizations to unlock AI workflows with a privacy-native synthetic layer, transforming rigid, compliance-heavy pipelines into dynamic systems that generate clean, safe, and usable datasets on demand."
    ],
    closing: "We’re building the interface for production-grade AI data."
  },
  problem: {
    heading: "AI Has Hit the Data Wall",
    description: "Across industries, AI projects stall not because of model limitations — but because data cannot be safely used.",
    cards: [
      {
        title: "Data Can’t Be Used",
        description: "Compliance and privacy restrictions prevent real data from being shared or deployed.",
        icon: ShieldAlert
      },
      {
        title: "Data Can’t Be Trusted",
        description: "Small, biased, incomplete datasets produce unreliable models and unsafe outputs.",
        icon: Database
      },
      {
        title: "AI Never Reaches Production",
        description: "Pilots stall when compliant, usable datasets don’t exist.",
        icon: Activity
      },
      {
        title: "Data Can’t Be Activated",
        description: "Siloed systems and fragmented pipelines stop teams from building real AI products.",
        icon: Layers
      }
    ],
    quote: "“Billions in AI value remain locked behind data risk — not model capability.”"
  },
  whyNow: {
    heading: "Why Now",
    paragraphs: [
      "AI is no longer experimental. It’s becoming real infrastructure — powering decisions, automation, and real-world systems.",
      "But while AI adoption has accelerated, organizations are still forced to spend months on governance, data clearance, and pipeline engineering before a single model can be deployed.",
      "The next wave of AI winners will be the teams who can create compliant, high-quality datasets instantly — without exposing real records."
    ]
  },
  product: {
    heading: "Meet Vulpix",
    tagline: "From Prompt → Production-Ready Data in Minutes",
    description: [
      "Vulpix is Genuity’s core platform for generating and transforming datasets using autonomous data intelligence.",
      "It allows teams to clean, validate, structure, and simulate datasets at scale — enabling AI-ready workflows without risking sensitive information."
    ]
  },
  features: [
    {
      title: "Prompt → Production Data",
      items: [
        "Generate ML-ready datasets in minutes",
        "Simulate rare or missing events",
        "Automatically clean, structure, and validate",
        "Go from prompt to training data instantly"
      ]
    },
    {
      title: "Autonomous Data Intelligence",
      items: [
        "Instantly analyze and visualize datasets",
        "Build end-to-end data pipelines automatically",
        "Orchestrate training-ready workflows",
        "Export directly into ML pipelines"
      ]
    },
    {
      title: "Privacy-Native Data Layer",
      items: [
        "Share compliant, non-identifiable data",
        "Deploy on-prem or in secure cloud",
        "Unlock blocked production AI use cases",
        "Enable safe AI development at scale"
      ]
    }
  ],
  metrics: {
    heading: "Production-Grade Synthetic Data Performance",
    items: [
      { value: "95%+", label: "Feature match with real datasets" },
      { value: "1B+", label: "Synthetic rows generated" },
      { value: "< 0.02", label: "Statistical drift (KS / JS Divergence)" },
      { value: "0%", label: "Row duplication errors" }
    ],
    supporting: "Built with rigorous privacy auditing, reconstruction-risk measurement, and statistical benchmarking."
  },
  help: {
    heading: "What We Enable",
    description: "Genuity helps teams ship AI systems faster by reducing the time spent on data clearance, preparation, and compliance.",
    points: [
      "Faster AI prototyping without waiting on real data approvals",
      "Privacy-safe dataset sharing across teams and partners",
      "High-quality synthetic datasets for model training and testing",
      "Simulation of rare edge cases and missing scenarios",
      "Secure pipelines for enterprise-grade production workflows"
    ]
  },
  partners: {
    heading: "Trusted & Partnered With",
    description: "We collaborate with research labs, innovation hubs, and enterprise teams to deploy AI-ready data pipelines at scale.",
    oneLiner: "We are currently running active pilots and deployments with leading innovation hubs and industry partners.",
    logos: ["Siemens", "Postman", "PwC", "Alpian", "Opal", "alBaraka"]
  },
  values: {
    heading: "Our Values",
    items: [
      {
        title: "Privacy by Design",
        description: "Compliance is not an afterthought — it is built into every workflow.",
        icon: Lock
      },
      {
        title: "Engineering First",
        description: "We build infrastructure, not demos.",
        icon: Zap
      },
      {
        title: "Speed with Safety",
        description: "Fast iteration matters, but never at the cost of trust.",
        icon: ShieldCheck
      },
      {
        title: "Reality-Based AI",
        description: "AI must work under real constraints — messy data, edge cases, and production environments.",
        icon: Globe
      }
    ]
  }
};
