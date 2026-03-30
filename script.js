/* ═══════════════════════════════════════════════════════════════
   NEXUS LANDING PAGE – JavaScript
   Handles: dynamic rendering, hover effects, scroll animations
   ═══════════════════════════════════════════════════════════════ */

// ─── SVG Icons for module cards (contextual, matching each module) ───────────
const MODULE_ICONS = {
  recharge: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00baf2" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`,
  commission: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00baf2" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M16 8l-8 8"/><circle cx="9" cy="9" r="1.5" fill="#00baf2"/><circle cx="15" cy="15" r="1.5" fill="#00baf2"/></svg>`,
  sim: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00baf2" stroke-width="1.5"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8v6H8z"/><line x1="8" y1="16" x2="16" y2="16"/><line x1="8" y1="19" x2="16" y2="19"/></svg>`,
  pos: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00baf2" stroke-width="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>`,
  retail: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00baf2" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  fieldforce: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00baf2" stroke-width="1.5"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>`,
  offline: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00baf2" stroke-width="1.5"><path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.66 0 3-4.03 3-9s-1.34-9-3-9m0 18c-1.66 0-3-4.03-3-9s1.34-9 3-9m-9 9a9 9 0 019-9"/></svg>`,
  conversational: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00baf2" stroke-width="1.5"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>`,
  iam: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00baf2" stroke-width="1.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>`,
  notification: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00baf2" stroke-width="1.5"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>`,
  billing: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00baf2" stroke-width="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  noc: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00baf2" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
  fraud: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00baf2" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  forecast: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00baf2" stroke-width="1.5"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
  twin: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00baf2" stroke-width="1.5"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
};

// ─── Arrow icon for "Read More" ─────────────────────────────────
const ARROW_SVG = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#00baf2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;

// ─── Case study arrow ───────────────────────────────────────────
const CASE_ARROW_SVG = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#006686" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;

// ─── Data ───────────────────────────────────────────────────────
const MODULES = [
  { 
    key: "recharge",      
    title: "Intelligent Recharge & Distribution Engine", 
    desc: "Multi-channel airtime distribution and credit management.",
    details: {
      leftPill: "SYSTEM CORE",
      leftTitle: "The Future of Value Distribution",
      leftDesc: "Processing millions of micro-transactions per second with zero-latency reconciliation and autonomous error correction.",
      breadcrumbs: "MODULES <span>/</span> ENGINE DETAILS",
      modalTitle: "Intelligent Recharge & <br><span>Distribution Engine</span>",
      modalDesc: "Manages the complete lifecycle of electronic and physical airtime/voucher distribution across all tiers — from operator to end subscriber — with AI-driven demand forecasting, dynamic allocation, and real-time fraud protection.",
      sections: [
        {
          title: "OMNI-CHANNEL DISTRIBUTION",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 10.5C6.5 7.5 9 5 12 5c3 0 5.5 2.5 6.5 5.5"/><path d="M8 13.5c1-1.5 2.5-2.5 4-2.5 1.5 0 3 1 4 2.5"/><circle cx="12" cy="17" r="1.5"/></svg>`, title: "Multi-channel e-topup", desc: "USSD (*733#), mobile app, web POS, retailer POS, WhatsApp" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>`, title: "Physical Voucher Lifecycle", desc: "Serial generation, encrypted PINs, and redemption tracking" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>`, title: "Multi-denomination", desc: "Airtime, data, international calling, and mobile money load" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>`, title: "Credit Chain Management", desc: "Operator-to-retailer tiers with configurable credit limits" }
          ]
        },
        {
          title: "INTELLIGENCE & OPTIMIZATION",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`, title: "AI Demand Forecasting", desc: "Predictive analytics by geo, time, weather, and pay-cycles" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>`, title: "Dynamic Allocation", desc: "Real-time stock rebalancing across tiers to prevent stock-outs" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`, title: "Utilization Analytics", desc: "Track sell-through rates by denomination and outlet" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>`, title: "Float Management", desc: "Low-float alerts and auto-replenishment triggers" }
          ]
        },
        {
          title: "SECURITY & OPERATIONS",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`, title: "Fraud Detection (<200ms)", desc: "Real-time transaction monitoring with CEP engine" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>`, title: "4-Eye Governance", desc: "Approval workflows for reversal and dispute management" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`, title: "Operator-Agnostic Routing", desc: "Seamless cross-network topup routing architecture" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`, title: "Enterprise Bulk Handling", desc: "CSV/API based batch allocation for major distributors" }
          ]
        }
      ]
    }
  },
  { 
    key: "commission",    
    title: "Smart Dealer & Commission Engine",          
    desc: "Automated tiered incentive structures and instant payouts.",
    details: {
      leftPill: "PARTNER SUCCESS",
      leftTitle: "Empower Your Dealer Network",
      leftDesc: "Drive performance with instant rewards, complex hierarchy management, and intelligent churn prediction.",
      breadcrumbs: "MODULES <span>/</span> ENGINE DETAILS",
      modalTitle: "Smart Dealer & <br><span>Commission Engine</span>",
      modalDesc: "Manages unlimited-tier dealer hierarchies and executes instantaneous commission payouts via mobile money APIs, with AI-driven churn prediction, fraud detection, and behavioral gamification.",
      sections: [
        {
          title: "DEALER MANAGEMENT",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>`, title: "Unlimited-tier Hierarchies", desc: "Manage complex distributor, sub-dealer, and retailer structures seamlessly" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`, title: "Behavioral Gamification", desc: "Drive sales performance through target-based incentives and leaderboards" }
          ]
        },
        {
          title: "FINANCIAL & AI OPERATIONS",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`, title: "Instant Mobile Payouts", desc: "Execute commission payouts instantaneously via mobile money APIs" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`, title: "AI Churn Prediction", desc: "Identify at-risk high-performing agents before they leave the network" }
          ]
        }
      ]
    }
  },
  { 
    key: "sim",           
    title: "Digital SIM Registration & KYC",            
    desc: "Biometric-ready digital identity and registration workflow.",
    details: {
      leftPill: "SYSTEM CORE",
      leftTitle: "Secure Digital Onboarding",
      leftDesc: "Regulatory-compliant digital identity verification built for offline-first field conditions and rigorous compliance.",
      breadcrumbs: "MODULES <span>/</span> ENGINE DETAILS",
      modalTitle: "Digital SIM <br><span>Registration & KYC</span>",
      modalDesc: "Manages secure, regulatory-compliant subscriber and partner onboarding with AI-powered biometric verification, OCR identity validation, and bulk fraud detection — built for offline-first field conditions.",
      sections: [
        {
          title: "DATA CAPTURE & BIOMETRICS",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.66 0 3-4.03 3-9s-1.34-9-3-9m0 18c-1.66 0-3-4.03-3-9s1.34-9 3-9m-9 9a9 9 0 019-9"/></svg>`, title: "Offline-first KYC Capture", desc: "Stores all data locally on device, syncs automatically when connected" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2" ry="2"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`, title: "AI OCR Identity Validation", desc: "National ID processing: NIN, Ghana Card, Huduma Namba, SA ID, etc." },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 018.4 15.5l-2.4-2.4a6.5 6.5 0 00-12 0l-2.4 2.4A10 10 0 0112 2z"/><circle cx="12" cy="12" r="3"/></svg>`, title: "Biometric Enrollment", desc: "Facial recognition with ISO 30107-3 compliant liveness detection" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`, title: "Fingerprint Recognition", desc: "Capture and biometric matching optimized for high-security markets" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`, title: "Document Image Scoring", desc: "Rejects blurry or incomplete ID captures before submission" }
          ]
        },
        {
          title: "COMPLIANCE & INTEGRATION",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Regulatory Compliance", desc: "Auto-adapts KYC fields and req. docs per country (NCC, CA Kenya, etc.)" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`, title: "eKYC API Integration", desc: "Connects securely to national ID databases (NIMC, etc.)" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`, title: "SIM Swap Validation", desc: "Implements heightened verification requirements for swap security" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>`, title: "Partner/Dealer Onboarding", desc: "Dedicated enrollment workflow for onboarding new sales agents" }
          ]
        },
        {
          title: "FRAUD PREVENTION",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>`, title: "Duplicate Detection", desc: "Deduplication engine checks against existing subscriber DB in real-time" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`, title: "Anomaly Detection", desc: "Flags agents registering an unusual volume using statistical models" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>`, title: "KYC Audit Trail", desc: "Immutable record with agent ID, GPS coordinates, device ID, and photo hash" }
          ]
        },
        {
          title: "AUDIT & OPERATIONS",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`, title: "KYC Status Dashboard", desc: "Compliance portal managing pending, approved, rejected, and flagged queues" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0115-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 01-15 6.7L3 16"/></svg>`, title: "Bulk Re-verification", desc: "Retrospective compliance workflows for SIM re-registration campaigns" }
          ]
        }
      ]
    }
  },
  { 
    key: "pos",           
    title: "Unified POS & Inventory",                   
    desc: "Real-time tracking of physical stock across thousands of sites.",
    details: {
      leftPill: "FRONT-LINE OPERATIONS",
      leftTitle: "The Agent's Super-App",
      leftDesc: "An offline-first mobile POS supporting multi-product sales, IMEI tracking, and AI-powered upsell recommendations.",
      breadcrumbs: "MODULES <span>/</span> ENGINE DETAILS",
      modalTitle: "Unified Point of Sale <br><span>& Inventory</span>",
      modalDesc: "The primary interface for ground agents and retailers — an offline-first mobile POS supporting airtime sales, device transactions, SIM activation, and mobile money, with IMEI-level inventory tracking and AI-powered upsell recommendations.",
      sections: [
        {
          title: "POINT OF SALE",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Multi-product POS", desc: "Airtime, data bundles, devices, accessorries, SIM activation, and mobile money" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "AI Next-Best-Offer", desc: "Real-time checkout recommendations based on purchase history and propensity" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Dynamic Bundling", desc: "Suggests data + airtime + protection combos for 15–30% ARPU uplift" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Digital Receipts", desc: "Generates digital receipts via SMS/WhatsApp or printable formats for feature phones" }
          ]
        },
        {
          title: "INVENTORY & TRACKING",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "IMEI-level Tracking", desc: "Every handset tracked from warehouse to end-customer with full chain of custody" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Real-time Stock Visibility", desc: "Count per outlet, warehouse, and tier with color-coded threshold alerts" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Automated Transfers", desc: "AI triggers stock redistribution requests when outlets fall below reorder points" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Shrinkage Detection", desc: "IMEI anomaly detection flags physically missing devices immediately" }
          ]
        },
        {
          title: "AGENT EXPERIENCE",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Offline-first React Native App", desc: "Full functionality with zero connectivity relying on SQLite local sync queue" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Customer 360 Profile", desc: "Detailed lifetime value, data vs. voice usage split, and recommended plans" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Commission Preview", desc: "Agents see explicit commission margins before confirming a sale" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Voice-guided Accessibility", desc: "Multi-lingual UI configured per tenant with audible prompts for low-literacy mode" }
          ]
        }
      ]
    }
  },
  { 
    key: "retail",        
    title: "Cognitive Retail Execution",                
    desc: "In-store standards, planograms, and audit tracking.",
    details: {
      leftPill: "COMPUTER VISION",
      leftTitle: "Automated Merchandising",
      leftDesc: "Transforms edge devices into AI sensors to automate planogram auditing, POSM deployment, and promotional ROI measurement.",
      breadcrumbs: "MODULES <span>/</span> ENGINE DETAILS",
      modalTitle: "Cognitive Retail & <br><span>Trade Marketing Execution</span>",
      modalDesc: "Transforms agent mobile devices into AI sensing layers that automate planogram compliance auditing, POSM deployment tracking, and promotional ROI measurement through computer vision.",
      sections: [
        {
          title: "VISION & COMPLIANCE",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "CV Planogram Compliance", desc: "Agent photographs shelf → deep learning maps SKUs → outputs compliance score" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Multi-stage CV Pipeline", desc: "Image normalization, perspective correction, and spatial SKU deviation mapping" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Competitor Display Detection", desc: "Flags unauthorized competitor branding automatically within operator displays" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "POSM Tracking", desc: "AI verifies correct placement of banners, posters, and point of sale materials" }
          ]
        },
        {
          title: "STORE INTELLIGENCE",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Pricing Tag OCR", desc: "Reads shelf labels to verify promotional pricing correctness instantly" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Missing SKU Alerts", desc: "Instant notification when high-margin impulse items are missing from shelves" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Before/After Comparison", desc: "System exposes historical visual trends comparing current visit to past visits" }
          ]
        },
        {
          title: "MANAGEMENT & ROI",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Execution Scorecards", desc: "Per-outlet compliance scores updating leaderboards for area managers" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Promo ROI Prediction", desc: "ML models predict expected sales lift based on historical campaign analytics" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Planogram Console", desc: "Upload and version-control distinct layout plans per retail category tier" }
          ]
        }
      ]
    }
  },
  { 
    key: "fieldforce",    
    title: "Agentic Field Force Orchestration",         
    desc: "Route optimization and task management for agents.",
    details: {
      leftPill: "AGENT ORCHESTRATION",
      leftTitle: "Autonomous Daily Routines",
      leftDesc: "Autonomously plans and optimizes the daily routines of ground agents to maximize effectiveness.",
      breadcrumbs: "MODULES <span>/</span> ENGINE DETAILS",
      modalTitle: "Agentic Field Force <br><span>Orchestration</span>",
      modalDesc: "Autonomously plans and optimizes the daily routines of ground agents — from intelligent beat scheduling and route optimization to pre-visit verification and real-time performance coaching.",
      sections: [
        {
          title: "ROUTING & SCHEDULING",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "ML Beat Plan Generation", desc: "Optimal visit sequences considering outlet scores, geography, and operating hours" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Dynamic Re-routing", desc: "Instantly re-optimizes remaining routes if an outlet is closed or delays occur" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Multi-stop Optimization", desc: "Factors in traffic, road network speed, time windows, and total fuel costs" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Pre-visit Verification", desc: "Voice/WhatsApp bots confirm appointments and autonomously negotiate ETAs" }
          ]
        },
        {
          title: "PERFORMANCE & COACHING",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "AI Outlet Scoring", desc: "Scores locations based on revenue potential, growth, and last purchase recency" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Skill-based Assignments", desc: "Matches tasks to agents precisely by localized expertise and certification" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "In-app Coaching", desc: "Contextual nudges adjusting agent pitches based on dynamic outlet history" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Workload Balancing", desc: "AI autonomously redistributes coverage if a specialized agent calls in sick" }
          ]
        },
        {
          title: "GEO-TRACKING",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "GPS Tracking", desc: "Battery-efficient background route tracking with offline buffering" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Geofenced Verification", desc: "Ensures check-ins only execute within 50m of the physical destination" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Windshield Time Tracking", desc: "Actively measures travel versus selling time (targeting 30% reduction)" }
          ]
        }
      ]
    }
  },
  { 
    key: "offline",       
    title: "Offline Sync Engine",                       
    desc: "Military-grade data persistence in zero-connectivity zones.",
    details: {
      leftPill: "DATA RESILIENCY",
      leftTitle: "Zero Data Loss",
      leftDesc: "Ensures continuous execution in low-connectivity areas by managing background sync, conflicts, and intelligent logic locally.",
      breadcrumbs: "MODULES <span>/</span> ENGINE DETAILS",
      modalTitle: "Offline Sync & <br><span>Conflict Resolution Engine</span>",
      modalDesc: "Ensures zero data loss for agents working in low-connectivity environments by managing local data capture, background sync, conflict resolution, and bandwidth-aware compression.",
      sections: [
        {
          title: "OFFLINE CORE",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "SQLite Local Store", desc: "Full read/write operations seamlessly cached on mobile devices" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "CRDT Conflict Resolution", desc: "Conflict-Free Replicated Data Types resolve concurrent multi-agent edits safely" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Background Sync Queue", desc: "Prioritizes critical KYC/Sales transactions dynamically over heavy media payloads" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Partial Differential Sync", desc: "Syncs strictly changed fields rather than full data payloads, minimizing data costs" }
          ]
        },
        {
          title: "NETWORK OPTIMIZATION",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Bandwidth Compression", desc: "Extremely adaptive compression ratios reacting to current connection speeds" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Offline JWT Auth", desc: "Caches authorization tokens valid up to 24 hours seamlessly" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Idempotency Protection", desc: "Enforces duplicate-prevention on retried or interrupted submissions" }
          ]
        },
        {
          title: "MONITORING",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Visible Sync UI", desc: "Indicates precisely which local records are queuing or uploading to the server" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Event Sourcing Logs", desc: "Appends state changes as immutable records resolving chronologically online" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Failure Escalation", desc: "Escalates transactions that fail 3 consecutive attempts directly to higher management" }
          ]
        }
      ]
    }
  },
  { 
    key: "conversational",
    title: "Conversational Commerce Layer",             
    desc: "Ordering and support via WhatsApp, SMS, and USSD.",
    details: {
      leftPill: "COMMERCE LAYER",
      leftTitle: "Messaging as First-Class Frontends",
      leftDesc: "Provides WhatsApp Business API and USSD gateway integrations as primary commerce and support interfaces for dealers and agents.",
      breadcrumbs: "MODULES <span>/</span> ENGINE DETAILS",
      modalTitle: "Conversational <br><span>Commerce Layer</span>",
      modalDesc: "Provides WhatsApp Business API and USSD gateway integrations as primary commerce and support interfaces for dealers and agents — treating messaging as first-class citizens.",
      sections: [
        {
          title: "WHATSAPP INTEGRATION",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Meta Cloud API", desc: "Verified business accounts per operator tenant integrated seamlessly" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "AI Virtual Assistant", desc: "Automate full ordering workflows: check stock, place order, confirm delivery" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Hyper-personalized Carts", desc: "AI builds custom reorder carts based on dealer metrics for 1-tap confirmation" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Commission Inquiry", desc: "Instantly check current MTD earnings and payout dates via conversation" }
          ]
        },
        {
          title: "USSD & OMNICHANNEL",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "USSD Gateway", desc: "Full self-service menu accessible natively to any feature phone (*733#)" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Advanced USSD Workflows", desc: "Check float, place recharge orders, view leaderboards, register SIMs" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Multilingual Engagement", desc: "Support across English, French, Portuguese, Arabic, and Swahili" }
          ]
        },
        {
          title: "SUPPORT & ANALYTICS",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Agent-less Tier-1 Support", desc: "Generative AI handles primary support deflection, dropping ticket mass by 50%" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Sentiment Analysis", desc: "NLP detects frustrated dealers dynamically to proactively escalate to humans" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Broadcast Campaigns", desc: "Targeted promotional pushes sent to exact dealer segments at AI-optimized times" }
          ]
        }
      ]
    }
  },
  { 
    key: "iam",           
    title: "IAM + RBAC",                               
    desc: "Enterprise-grade security and role-based access control.",
    details: {
      leftPill: "PLATFORM SECURITY",
      leftTitle: "Enterprise Access Control",
      leftDesc: "Governs authentication and fine-grained authorization across the multi-tenant platform ensuring exact role isolation.",
      breadcrumbs: "MODULES <span>/</span> ENGINE DETAILS",
      modalTitle: "Identity & Access <br><span>Management (IAM)</span>",
      modalDesc: "Governs authentication and fine-grained authorization across the entire multi-tenant, multi-tier platform — ensuring each user sees only the data and actions appropriate to their exact role and geography.",
      sections: [
        {
          title: "ACCESS CONTROL",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Multi-tenant Architecture", desc: "Complete cryptographic data isolation between operator tenants via RLS" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Role-Based Access Control", desc: "Built-in roles (Ground Agent, Area Mgr, VP, Finance, Super Admin) with matrix matrices" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Hierarchical Scoping", desc: "Data explicitly scoped exactly to user territory, district, or global boundaries" }
          ]
        },
        {
          title: "AUTHENTICATION",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Biometric Login", desc: "Fingerprint and Face ID matching on mobile app; FIDO2 WebAuthn on portals" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "OTP Integrations", desc: "TOTP and SMS verification modules catering to all local connectivity scenarios" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "OAuth 2.0 / OIDC", desc: "Immediate BSS integrations with platforms like Comviva and Ericsson systems" }
          ]
        },
        {
          title: "GOVERNANCE & AUDIT",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Immutable Audit Log", desc: "Append-only tracking of every platform action with IP, Device, timestamp, and User" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Suspicious Login Intelligence", desc: "Detects impossible travel paths, IP mismatches, and enforces escalation prompts" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Privilege Escalation", desc: "Workflow to grant temporary elevated access enforcing dual-approval sign-offs" }
          ]
        }
      ]
    }
  },
  { 
    key: "notification",  
    title: "Notification Engine",                       
    desc: "High-throughput alert system for stock, sales, and fraud events.",
    details: {
      leftPill: "EVENT DRIVEN",
      leftTitle: "Contextual Orchestration",
      leftDesc: "Delivers real-time, contextual notifications across all channels with intelligent delivery orchestration to maximize open rates and action.",
      breadcrumbs: "MODULES <span>/</span> ENGINE DETAILS",
      modalTitle: "Notification & <br><span>Alerting Engine</span>",
      modalDesc: "Delivers real-time, contextual notifications across all channels — push, WhatsApp, SMS, in-app — with intelligent delivery orchestration to maximize open rates and action.",
      sections: [
        {
          title: "DELIVERY ORCHESTRATION",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Intelligent Channel Selection", desc: "AI picks best channel per user based on historical response rates iteratively" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Multi-channel Push", desc: "Supports FCM/APNS, WhatsApp Business, SMS (Twilio/Africa's Talking), and Email" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Delivery Tracking Retry", desc: "Tracks open states and aggressively cascades notifications to fallback routes" }
          ]
        },
        {
          title: "ALERT CATEGORIZATION",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Instant Commission Alerts", desc: "Real-time push triggers to agent devices alongside mobile wallet confirmations" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Dynamic Stock Thresholds", desc: "Triggers notifications directly when mapped outlets fall below defined safety stock" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Fraud Escalation Prompts", desc: "Races immediate WhatsApp alerts to regional compliance officers attaching incident data" }
          ]
        },
        {
          title: "OPTIMIZATION",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "A/B Message Copy Testing", desc: "Platform automatically mutates nudge variants to test and settle on highest conversions" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Preference Management", desc: "Granular user toggles mapping notification channels selectively per category" }
          ]
        }
      ]
    }
  },
  { 
    key: "billing",       
    title: "Billing & Tenant Management",              
    desc: "Seamless multi-entity financial management.",
    details: {
      leftPill: "SaaS OPERATIONS",
      leftTitle: "Multi-Entity Platform Core",
      leftDesc: "Manages the platform's commercial operations, operator onboarding, subscription billing, and tenant configuration.",
      breadcrumbs: "MODULES <span>/</span> ENGINE DETAILS",
      modalTitle: "Billing, Licensing & <br><span>Tenant Management</span>",
      modalDesc: "Manages the platform's own commercial operations — operator onboarding, SaaS subscription billing, usage metering, and tenant configuration — treating the platform itself as a product.",
      sections: [
        {
          title: "TENANT MANAGEMENT",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Operator Config Wizard", desc: "Self-service deployments shaping country, currency, KYC rules and partner APIs" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Dynamic Tenant White-labeling", desc: "Distributors push custom brand palettes and logos across mobile and web deployments" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Sandbox Cloning Environments", desc: "Spawn replica instances mirroring staging databases for precise operator UAT sign-offs" }
          ]
        },
        {
          title: "BILLING & SUBSCRIPTIONS",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Usage-based Metering", desc: "Metrics tracking active agents, executed AI API calls, cloud storage and throughput" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Tier Access Control", desc: "Enforce module gating spanning Starter to Enterprise capabilities on demand" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Multi-currency FX Billing", desc: "Bills localized in USD, KES, NGN, GHS, ZAR, BRL processing direct to payment gateways" }
          ]
        },
        {
          title: "GOVERNANCE",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "SLA Tracker", desc: "Agreement dashboard quantifying uptime with triggered automated breach compensation logs" }
          ]
        }
      ]
    }
  },
  { 
    key: "noc",           
    title: "Autonomous SLA & Governance Orchestrator",                
    desc: "Shifts SLA management from passive monitoring to active agentic intervention.",
    details: {
      leftPill: "GOVERNANCE",
      leftTitle: "Agentic Intervention",
      leftDesc: "Shifts SLA management from passive monitoring to active intervention — autonomously detecting breaches, reallocating tasks, and escalating across the hierarchy.",
      breadcrumbs: "MODULES <span>/</span> ENGINE DETAILS",
      modalTitle: "Autonomous SLA & <br><span>Governance Orchestrator</span>",
      modalDesc: "Shifts SLA management from passive monitoring to active agentic intervention — autonomously detecting breaches, reallocating tasks, and escalating across the hierarchy without manual management overhead.",
      sections: [
        {
          title: "GOVERNANCE CORE",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>`, title: "SLA Definition Engine", desc: "Configurable SLAs per role tier, geography, and product (e.g., 'KYC registration approved within 4 hours')" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "OLA Management", desc: "Internal team-level SLA commitments mapped with automated escalation triggers" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`, title: "SLA Breach Audit Log", desc: "Immutable record of every breach, cause, intervention, and resolution for regulatory review" }
          ]
        },
        {
          title: "PREDICTIVE INTELLIGENCE",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`, title: "Multi-signal Health Aggregation", desc: "Combines case queue depth, activity logs, GPS data, customer sentiment, and workload to assess SLA health" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`, title: "Predictive SLA Breach Detection", desc: "Flags at-risk SLAs actively before breaches materialize, allowing preemptive intervention" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4"/><path d="M12 18v4"/><path d="M4.93 4.93l2.83 2.83"/><path d="M16.24 16.24l2.83 2.83"/><path d="M2 12h4"/><path d="M18 12h4"/><path d="M4.93 19.07l2.83-2.83"/><path d="M16.24 7.76l2.83-2.83"/></svg>`, title: "Self-adjusting SLA Parameters", desc: "System recalibrates criteria based on contextual factors like national holidays or local disruptions" }
          ]
        },
        {
          title: "REMEDIATION & COMPLIANCE",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`, title: "Autonomous Task Reallocation", desc: "If an agent is delayed or offline, system auto-reassigns pending visits to nearest available agent" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`, title: "Contextual Escalation Chains", desc: "Adapts alert escalations based on customer value footprint, breach severity, and time of day" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>`, title: "Revenue Assurance Reconciliation", desc: "Automated daily settlement of commissions, credits, and inventory spanning all operational tiers" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16.5v.38a2 2 0 0 1-.9 1.66l-6.6 4.22a2 2 0 0 1-2.2 0l-6.6-4.22a2 2 0 0 1-.9-1.66v-.38"/><path d="M3 12l8.66 5.04a2 2 0 0 0 2.68 0L21 12"/><polyline points="3 7.5 12 13 21 7.5"/><polyline points="3 7.5 12 2 21 7.5"/></svg>`, title: "TM Forum ODA Compliance", desc: "Core architecture mapped directly to TM Forum Open Digital Architecture bounds for global interoperability" }
          ]
        }
      ]
    }
  },
  { 
    key: "fraud",         
    title: "Predictive Risk & Fraud Ecosystem",                  
    desc: "Proactively defends the entire platform against advanced fraud vectors.",
    details: {
      leftPill: "RISK ENGINE",
      leftTitle: "Proactive Defense Platform",
      leftDesc: "Defends against commission fraud, synthetic identities, dealer rings and airtime theft using CEP and autonomous remediation.",
      breadcrumbs: "MODULES <span>/</span> ENGINE DETAILS",
      modalTitle: "Predictive Risk & <br><span>Fraud Ecosystem</span>",
      modalDesc: "Proactively defends the entire platform against commission fraud, synthetic identity attacks, dealer fraud rings, and airtime theft using link analysis, CEP, and autonomous remediation.",
      sections: [
        {
          title: "DETECTION ENGINES",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Real-time CEP", desc: "Complex event processing capturing pattern deviations with sub-200ms latency" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Link Analysis Graph", desc: "Maps hidden interconnected relationships across dealers, SIMs, and payment gateways" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Synthetic ID Detection", desc: "ML crosses biometric and behavioral signals identifying artificially manufactured subjects" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Deepfake Liveness Protection", desc: "ISO 30107-3 Level 2 anti-spoofing countermeasures spanning biometric deployments" }
          ]
        },
        {
          title: "FRAUD VECTORS",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Commission Defense", desc: "Halts phantom activations, self-referral rings, and commission arbitrage attacks" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "GSMA IMEI Blacklisting", desc: "Cross-checks inbound device IDs across global stolen handset databases natively" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Bulk registration & Airtime Velocity", desc: "Prevents brute-force systematic denomination testing spanning multiple endpoints" }
          ]
        },
        {
          title: "REMEDIATION & COMPLIANCE",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Autonomous Remediation", desc: "System locks payouts or suspends agent nodes instantly on maximum risk scores" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Regulatory Reporting", desc: "Auto-generates SAR formats mandatory heavily implemented by LATAM & African bounds" }
          ]
        }
      ]
    }
  },
  { 
    key: "forecast",      
    title: "AI Demand Forecasting Engine",             
    desc: "The central AI brain powering demand forecasting.",
    details: {
      leftPill: "AI BRAIN",
      leftTitle: "Predictive Intelligence",
      leftDesc: "The central AI powering demand forecasting, next-best-offer at POS, and dealer retention predictions.",
      breadcrumbs: "MODULES <span>/</span> ENGINE DETAILS",
      modalTitle: "AI Demand Forecasting <br><span>& Recommendation Engine</span>",
      modalDesc: "The central AI brain powering demand forecasting for inventory, next-best-offer recommendations at POS, and dealer churn / retention predictions across the platform.",
      sections: [
        {
          title: "SALES & INVENTORY AI",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Demand Forecasting", desc: "LSTM/Transformer variants analyzing geo-metrics against event calendars globally" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Next-best-offer Recommendations", desc: "Sub-50ms evaluations outputting highest probability conversion products to POS" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Dynamic Pricing Signals", desc: "Uncovers underlying instances where micro-denomination adjustments raise sell-through" }
          ]
        },
        {
          title: "DEALER PREDICTIVE AI",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Dealer Churn Predictions", desc: "Gradient boosting models evaluating activity decay, quota misses, and system friction" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Retention Interventions", desc: "Algorithm prescribes precise remedies: bonuses, credit cap bumps, or calls" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Campaign ROI Pre-prediction", desc: "Regression estimators measuring promo uplift thresholds pre-campaign launch limits" }
          ]
        },
        {
          title: "MLOPS",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Feature Store", desc: "Houses pre-computed vector relationships bypassing raw inferences entirely" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Explainability Layer", desc: "Human readable breakdowns evaluating model reasoning paths simply across portals" }
          ]
        }
      ]
    }
  },
  { 
    key: "twin",          
    title: "Digital Twin Simulator & Analytics",                   
    desc: "Stress-test distribution changes in a virtual environment.",
    details: {
      leftPill: "STRATEGIC COMMAND",
      leftTitle: "Virtual Network Replica",
      leftDesc: "Executive-level strategic simulation, predictive maintenance, and autonomous network optimization via a live digital twin.",
      breadcrumbs: "MODULES <span>/</span> ENGINE DETAILS",
      modalTitle: "C3: Digital Twin Simulator <br><span>& Executive Analytics</span>",
      modalDesc: "Provides a living virtual replica of the entire distribution network for executive-level strategic simulation, scenario modeling, predictive maintenance, and autonomous optimization.",
      sections: [
        {
          title: "SIMULATION ENGINE",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Real-time Digital Twin", desc: "Virtual modeling tracking physical outlets, remote warehouses, agents, and towers" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Geographic Market Simulation", desc: "Evaluate localized areas predicting incremental demand generated via network extensions" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Promotional Spike Testing", desc: "Synthesizes maximum capacity limits preemptively blocking infrastructure outages" }
          ]
        },
        {
          title: "EXECUTIVE INTELLIGENCE",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Natural Language Querying", desc: "Interrogate broad database sets naturally: 'Show underperforming dealers locally'" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "KPI Command Dashboard", desc: "Synthesizes real-time metrics encompassing gross churn, market share, and NPS stats" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Market Share Intelligence", desc: "Hooks transparently directly natively into BSS limits pulling competitive map states" }
          ]
        },
        {
          title: "OPERATIONS OPTIMIZATION",
          features: [
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "CapEx Allocation Advisor", desc: "ML evaluates footprint densities defining absolute placement coordinates for warehousing" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Energy Efficiency Routing", desc: "Reconstructs path distributions ensuring ESG compliances through mitigated route overlaps" },
            { icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`, title: "Automated Board Reporting", desc: "Compiles deep PDF executive summaries scaling perfectly towards board-level distribution" }
          ]
        }
      ]
    }
  },
];

const CASE_STUDIES = [
  {
    img: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=704&h=396&fit=crop",
    tag: "Operational Efficiency",
    title: "SafaraTel's 40% Growth",
    desc: "How a mid-sized operator overhauled their SIM distribution and KYC process in record time.",
  },
  {
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=704&h=396&fit=crop",
    tag: "Financial Systems",
    title: "Zero-Loss Commissions",
    desc: "Standard Telecom eliminated reconciliation discrepancies using the Nexus Billing Engine.",
  },
  {
    img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=704&h=396&fit=crop",
    tag: "Field Force",
    title: "Offline Mastery",
    desc: "Providing consistent airtime availability in regions with less than 20% network coverage.",
  },
];

// ─── Render Module Cards ────────────────────────────────────────
function renderModules() {
  const grid = document.getElementById("modules-grid");
  if (!grid) return;

  grid.innerHTML = MODULES.map((m, i) => `
    <div class="module-card reveal reveal-delay-${(i % 4) + 1}" id="module-${m.key}">
      <div class="module-icon">${MODULE_ICONS[m.key]}</div>
      <div>
        <h4>${m.title}</h4>
        <p>${m.desc}</p>
      </div>
      <div class="read-more">
        <span>Read More</span>
        ${ARROW_SVG}
      </div>
    </div>
  `).join("");

  // Attach click events
  MODULES.forEach(m => {
    const el = document.getElementById(`module-${m.key}`);
    if (el) {
      el.addEventListener('click', () => {
        if (m.details) {
          openModal(m.details);
        } else {
          // Fallback missing data for generic cards
          alert('Detailed content for this module is coming soon!');
        }
      });
    }
  });
}

// ─── Render Case Study Cards ────────────────────────────────────
function renderCaseStudies() {
  const grid = document.getElementById("cases-grid");
  if (!grid) return;

  grid.innerHTML = CASE_STUDIES.map((s, i) => `
    <div class="case-card reveal reveal-delay-${i + 1}" id="case-${i}">
      <div class="case-img-wrap">
        <img src="${s.img}" alt="${s.title}" loading="lazy">
        <div class="case-tag"><span>${s.tag}</span></div>
      </div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <button class="case-link">
        <span>Read Case Study</span>
        ${CASE_ARROW_SVG}
      </button>
    </div>
  `).join("");
}

// ─── Scroll Reveal (IntersectionObserver) ───────────────────────
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // Also reveal the major sections
  document.querySelectorAll(
    ".why-content, .why-cards, .spotlight-card, .cta-card, .trusted-logos, .cases-header"
  ).forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

// ─── Smooth Navbar Background on Scroll ─────────────────────────
function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      navbar.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
    } else {
      navbar.style.boxShadow = "0 1px 2px rgba(0,0,0,0.05)";
    }
  });
}

// ─── Active Nav Link on Scroll ──────────────────────────────────
function initActiveNavLink() {
  const sections = ["hero", "why", "architecture", "cta", "trusted", "cases", "footer"];
  const links = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((id) => {
      const section = document.getElementById(id);
      if (section && window.scrollY >= section.offsetTop - 200) {
        current = id;
      }
    });

    links.forEach((link) => {
      link.classList.remove("active");
      const href = link.getAttribute("href").replace("#", "");
      if (href === current || (current === "hero" && href === "why")) {
        link.classList.add("active");
      }
    });
  });
}

// ─── Counting Animation for Floating Chips ─────────────────────
function animateCounter(element, target, suffix = "") {
  const duration = 2000;
  const startTime = performance.now();
  const isFloat = target % 1 !== 0;

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = target * eased;

    if (isFloat) {
      element.textContent = current.toFixed(1) + suffix;
    } else {
      element.textContent = Math.floor(current).toLocaleString() + suffix;
    }

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

function initCounters() {
  const nodesValue = document.querySelector(".chip-nodes .chip-value");
  const syncValue = document.querySelector(".chip-sync .chip-value");

  if (nodesValue) animateCounter(nodesValue, 12482);
  if (syncValue) animateCounter(syncValue, 14.2, "ms");
}

// ─── Bar Chart Animation Stagger ────────────────────────────────
function initBarAnimation() {
  const bars = document.querySelectorAll(".bar");
  bars.forEach((bar, i) => {
    bar.style.animationDelay = `${i * 0.15}s`;
  });
}

// ─── Modal Logic ────────────────────────────────────────────────
function openModal(details) {
  const backdrop = document.getElementById('module-modal');
  const container = document.getElementById('modal-container');
  if (!backdrop || !container) return;

  const sectionsHtml = details.sections.map(sec => `
    <div class="modal-section">
      <div class="modal-section-title">${sec.title}</div>
      <div class="modal-grid">
        ${sec.features.map(f => `
          <div class="modal-feature-card">
            <div class="modal-feature-icon">${f.icon}</div>
            <div class="modal-feature-content">
              <h5>${f.title}</h5>
              <p>${f.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <button class="modal-close" aria-label="Close modal">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
    
    <div class="modal-left">
      <div class="modal-left-bg"></div>
      <div class="modal-left-overlay"></div>
      <div class="modal-left-content">
        <div class="modal-pill">
          <div class="modal-pill-dot"></div>
          ${details.leftPill}
        </div>
        <h3 class="modal-left-title">${details.leftTitle}</h3>
        <p class="modal-left-desc">${details.leftDesc}</p>
      </div>
    </div>

    <div class="modal-right">
      <div class="modal-breadcrumbs">${details.breadcrumbs}</div>
      <h2 class="modal-title">${details.modalTitle}</h2>
      <p class="modal-description">${details.modalDesc}</p>
      
      ${sectionsHtml}

      <div class="modal-footer">
        <button class="btn-modal-primary" id="modal-book-demo-btn">
          Schedule Demo
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </button>
        <button class="btn-modal-secondary" id="modal-download-catalog-btn">
          Download Digital Catalog
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 18 15 15"/></svg>
        </button>
      </div>
    </div>
  `;

  // Prevent background scrolling
  document.body.style.overflow = 'hidden';
  
  // Show modal
  backdrop.classList.add('active');

  // Wire up close logic
  container.querySelector('.modal-close').addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  const demoBtn = document.getElementById('modal-book-demo-btn');
  if (demoBtn) {
    demoBtn.addEventListener('click', () => {
      closeModal();
      openDemoModal();
    });
  }

  const catalogBtn = document.getElementById('modal-download-catalog-btn');
  if (catalogBtn) {
    catalogBtn.addEventListener('click', () => {
      // Primary: Google Drive link. Fallback or additional: local PDF in parent dir
      window.open('https://drive.google.com/file/d/1qNE5w698Wx4wc7RunF-vWrJQ_0bYYJwd/view?usp=sharing', '_blank');
    });
  }
}

function openDemoModal() {
  const backdrop = document.getElementById('demo-modal');
  if (backdrop) {
    document.body.style.overflow = 'hidden';
    backdrop.classList.add('active');
    
    // Reset form states if any
    const form = document.getElementById('demo-form');
    if (form) form.style.display = 'block';
    const successMsg = document.getElementById('demo-success');
    if (successMsg) successMsg.style.display = 'none';
  }
}

function closeDemoModal() {
  const backdrop = document.getElementById('demo-modal');
  if (backdrop) {
    backdrop.classList.remove('active');
    setTimeout(() => {
      document.body.style.overflow = '';
    }, 300);
  }
}

function openContactModal() {
  const backdrop = document.getElementById('contact-modal');
  if (backdrop) {
    document.body.style.overflow = 'hidden';
    backdrop.classList.add('active');
    
    const form = document.getElementById('contact-form');
    if (form) form.style.display = 'block';
    const successMsg = document.getElementById('contact-success');
    if (successMsg) successMsg.style.display = 'none';
  }
}

function closeContactModal() {
  const backdrop = document.getElementById('contact-modal');
  if (backdrop) {
    backdrop.classList.remove('active');
    setTimeout(() => {
      document.body.style.overflow = '';
    }, 300);
  }
}

function closeModal() {
  const backdrop = document.getElementById('module-modal');
  if (backdrop) {
    backdrop.classList.remove('active');
    setTimeout(() => {
      document.body.style.overflow = '';
      document.getElementById('modal-container').innerHTML = ''; // Clean up DOM
    }, 300); // Wait for transition
  }
}

// ─── Init ───────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  renderModules();
  renderCaseStudies();

  // Setup Demo Modals
  const demoBackdrop = document.getElementById('demo-modal');
  if (demoBackdrop) {
    demoBackdrop.addEventListener('click', (e) => {
      if (e.target === demoBackdrop) closeDemoModal();
    });
  }
  const closeDemoBtn = document.getElementById('close-demo-btn');
  if (closeDemoBtn) {
    closeDemoBtn.addEventListener('click', closeDemoModal);
  }

  // Setup Contact Modals
  const contactBackdrop = document.getElementById('contact-modal');
  if (contactBackdrop) {
    contactBackdrop.addEventListener('click', (e) => {
      if (e.target === contactBackdrop) closeContactModal();
    });
  }
  const closeContactBtn = document.getElementById('close-contact-btn');
  if (closeContactBtn) {
    closeContactBtn.addEventListener('click', closeContactModal);
  }
  
  // Intercept normal CTA buttons
  document.querySelectorAll('a[href="#demo"], .btn-primary').forEach(btn => {
    if (btn.textContent.includes("Demo") || btn.getAttribute('href') === '#demo') {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openDemoModal();
      });
    } else if (btn.textContent.includes("Contact") || btn.id === 'nav-contact') {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openContactModal();
      });
    }
  });

  // Footer Contact Links
  document.querySelectorAll('.footer-col a').forEach(link => {
    if (link.textContent.includes("Sales Inquiries") || link.textContent.includes("Partner Program")) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openContactModal();
      });
    }
  });

  const downloadOverviewBtn = document.getElementById('download-overview');
  if (downloadOverviewBtn) {
    downloadOverviewBtn.addEventListener('click', () => {
      // Using the Google Drive link as requested, but noting local PDFs are at ../ if needed
      window.open('https://drive.google.com/file/d/1qNE5w698Wx4wc7RunF-vWrJQ_0bYYJwd/view?usp=sharing', '_blank');
    });
  }

  // Handle Demo Form Submit
  const demoForm = document.getElementById('demo-form');
  if (demoForm) {
    demoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      demoForm.style.display = 'none';
      const successMsg = document.getElementById('demo-success');
      if (successMsg) successMsg.style.display = 'block';
    });
  }

  // Handle Contact Form Submit
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.style.display = 'none';
      const successMsg = document.getElementById('contact-success');
      if (successMsg) successMsg.style.display = 'block';
    });
  }

  // Small delay to let DOM settle
  requestAnimationFrame(() => {
    initScrollReveal();
    initNavbarScroll();
    initActiveNavLink();
    initCounters();
    initBarAnimation();
    initHeroCarousel(); // Added
    initMobileMenu();   // Added
  });
});

/* ═══════════════════════════════════════════════════════════════
   MOBILE MENU LOGIC
   ═══════════════════════════════════════════════════════════════ */
function initMobileMenu() {
  const toggle = document.getElementById('mobile-toggle');
  const navInner = document.querySelector('.navbar-inner');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!toggle || !navInner) return;

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    navInner.classList.toggle('mobile-active');
  });

  // Close menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navInner.classList.remove('mobile-active');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (navInner.classList.contains('mobile-active') && !navInner.contains(e.target)) {
      navInner.classList.remove('mobile-active');
    }
  });
}

/* ═══════════════════════════════════════════════════════════════
   HERO CAROUSEL LOGIC
   ═══════════════════════════════════════════════════════════════ */
function initHeroCarousel() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.carousel-indicators .dot');
  const prevBtn = document.getElementById('hero-prev');
  const nextBtn = document.getElementById('hero-next');
  
  if (!slides.length) return;

  let currentSlide = 0;
  let slideInterval;
  const INTERVAL_TIME = 6000; // 6 seconds

  function showSlide(index) {
    if (index >= slides.length) index = 0;
    if (index < 0) index = slides.length - 1;

    // Outgoing setup
    slides[currentSlide].classList.remove('active');
    slides[currentSlide].classList.add('exit');
    dots[currentSlide].classList.remove('active');

    // Remove exit from others after delay
    const oldIndex = currentSlide;
    setTimeout(() => {
      slides[oldIndex].classList.remove('exit');
    }, 1000);

    // Update index
    currentSlide = index;

    // Incoming setup
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
    resetTimer();
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
    resetTimer();
  }

  function resetTimer() {
    clearInterval(slideInterval);
    startTimer();
  }

  function startTimer() {
    slideInterval = setInterval(() => {
      showSlide(currentSlide + 1);
    }, INTERVAL_TIME);
  }

  // Event Listeners
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showSlide(idx);
      resetTimer();
    });
  });

  // Pause on hover
  const carouselTrack = document.getElementById('hero-carousel');
  if (carouselTrack) {
    carouselTrack.addEventListener('mouseenter', () => clearInterval(slideInterval));
    carouselTrack.addEventListener('mouseleave', startTimer);
  }

  // Initialize
  startTimer();
}

