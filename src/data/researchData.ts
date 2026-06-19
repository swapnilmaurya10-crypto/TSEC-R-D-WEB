// TSEC Research & Development Cell - Shared Data

export interface CalendarEvent {
  month: string;
  event: string;
  date: string;
  type: 'policy' | 'portal' | 'workshop' | 'event' | 'meeting' | 'clinic' | 'conf' | 'publication';
}

export const academicCalendar: CalendarEvent[] = [
  { 
    month: "July", 
    event: "Departmental R&D Facility Mapping and Resource Sharing Policy", 
    date: "1st week, Jul 2025", 
    type: "policy" 
  },
  { 
    month: "July", 
    event: "Making Centralized Research Equipment Portal and Access to Facilities", 
    date: "3rd week, Jul 2025", 
    type: "portal" 
  },
  { 
    month: "August", 
    event: "Faculty & Student R&D Orientation Program", 
    date: "2nd week, Aug 2025", 
    type: "workshop" 
  },
  { 
    month: "August", 
    event: "FDP on Insights into Research Methodology and Publication Ethics", 
    date: "18th August to 23rd August 2025", 
    type: "workshop" 
  },
  { 
    month: "August", 
    event: "IP Awareness and Patent Filing Workshops", 
    date: "4th week, Aug 2025", 
    type: "workshop" 
  },
  { 
    month: "September", 
    event: "Research Paper Writing and Journal Publication Support Workshops", 
    date: "2nd week, Sep 2025", 
    type: "workshop" 
  },
  { 
    month: "September", 
    event: "Training on Technology Readiness Level (TRL) and Manufacturing Readiness Level (MRL)", 
    date: "4th week, Sep 2025", 
    type: "workshop" 
  },
  { 
    month: "October", 
    event: "Thematic Research based Hackathon/Ideathon in Campus", 
    date: "2nd week, Oct 2025", 
    type: "event" 
  },
  { 
    month: "October", 
    event: "Sponsored/Seed Grant Proposal Writing Workshops", 
    date: "4th week, Oct 2025", 
    type: "workshop" 
  },
  { 
    month: "November", 
    event: "Deep-Tech Innovation Challenge", 
    date: "2nd week, Nov 2025", 
    type: "event" 
  },
  { 
    month: "November", 
    event: "Educational Visit to IIT Bombay", 
    date: "15th November 2025", 
    type: "event" 
  },
  { 
    month: "November", 
    event: "One Day Session on NEP 2020 at VIT", 
    date: "25th November 2025", 
    type: "meeting" 
  },
  { 
    month: "November", 
    event: "Industry R&D Roundtables/Meetups", 
    date: "4th week, Nov 2025", 
    type: "meeting" 
  },
  { 
    month: "December", 
    event: "IIC Regional Meet", 
    date: "2nd December 2025", 
    type: "meeting" 
  },
  { 
    month: "December", 
    event: "Prototype Development & Validation Clinic", 
    date: "2nd week, Dec 2025", 
    type: "clinic" 
  },
  { 
    month: "December", 
    event: "FDP on Innovating Teaching Pedagogy using Design Thinking", 
    date: "29th Dec 2025 - 3th Jan 2026", 
    type: "workshop" 
  },
  { 
    month: "January", 
    event: "Training on Technology Commercialisation, Licensing and Transfer Practices & Strategy", 
    date: "2nd week, Jan 2026", 
    type: "workshop" 
  },
  { 
    month: "January", 
    event: "Innovation to Commercialization Boot camps", 
    date: "4th week, Jan 2026", 
    type: "workshop" 
  },
  { 
    month: "February", 
    event: "Problem Statement Database & Collaborative Research Projects", 
    date: "2nd week, Feb 2026", 
    type: "event" 
  },
  { 
    month: "February", 
    event: "Department-wise FDP (Faculty Development Program)", 
    date: "February 4th week", 
    type: "workshop" 
  },
  { 
    month: "March", 
    event: "Annual Research Conclave/Symposium", 
    date: "2nd week, Mar 2026", 
    type: "conf" 
  },
  { 
    month: "March", 
    event: "Research Paper Presentation Faculty & Students", 
    date: "3rd week, Mar 2026", 
    type: "conf" 
  },
  { 
    month: "March", 
    event: "Industrial Visit (IV) at TAPS", 
    date: "4th week, Mar 2026", 
    type: "event" 
  },
  { 
    month: "April", 
    event: "Celebrate an Annual Research Awards and Recognition Ceremony", 
    date: "3rd week, Apr 2026", 
    type: "event" 
  },
  { 
    month: "April", 
    event: "Techno Fest", 
    date: "4th week, Apr 2026", 
    type: "event" 
  },
  { 
    month: "May", 
    event: "Publish of Annual R&D Newsletter or Research Digest", 
    date: "1st week, May 2026", 
    type: "publication" 
  },
  { 
    month: "June", 
    event: "Regular R&D Review Meetings and Progress Tracking", 
    date: "Monthly/Quarterly", 
    type: "meeting" 
  }
];

export interface ResearchDomain {
  iconName: string;
  title: string;
  desc: string;
  grad: string;
  detailedPoints: string[];
}

export const researchDomains: ResearchDomain[] = [
  { 
    iconName: "Brain",
    title: "Computer Science and Engineering (Artificial Intelligence and Machine Learning)", 
    desc: "Advancing cutting-edge algorithmic models, deep cognitive learning, adaptive agents, and neural language representation pipelines.",
    grad: "border-slate-100 hover:border-blue-400 hover:bg-blue-50/10",
    detailedPoints: [
      "Deep Learning",
      "NLP",
      "Generative AI",
      "Cognitive Computing"
    ]
  },
  { 
    iconName: "Cpu",
    title: "Computer Engineering", 
    desc: "Architecting cloud-scale micro-services, zero-trust infrastructure cybersecurity controls, and unified distributed logging clusters.",
    grad: "border-slate-100 hover:border-blue-400 hover:bg-blue-50/10",
    detailedPoints: [
      "Cloud Computing",
      "Cybersecurity",
      "Systems Architecture",
      "IoT"
    ]
  },
  { 
    iconName: "Database",
    title: "Information Technology", 
    desc: "Pioneering high-velocity data pipelines, smart transaction ledgers, decentralized state protocols, and corporate logistics automation.",
    grad: "border-slate-100 hover:border-blue-400 hover:bg-blue-50/10",
    detailedPoints: [
      "Big Data Analytics",
      "Blockchain",
      "Web3",
      "Enterprise Systems"
    ]
  },
  { 
    iconName: "Zap",
    title: "Electronics and Computer Engineering", 
    desc: "Developing fabrication-ready silicon integration architectures, embedded sensor arrays, and mechatronic control units.",
    grad: "border-slate-100 hover:border-blue-400 hover:bg-blue-50/10",
    detailedPoints: [
      "VLSI Design",
      "Embedded Systems",
      "Robotics",
      "Signal Processing"
    ]
  },
  { 
    iconName: "Settings",
    title: "Mechanical Engineering", 
    desc: "Simulating structural dynamics, dynamic thermodynamic transfer pathways, geometric computer-aided tools, and industrial robot networks.",
    grad: "border-slate-100 hover:border-blue-400 hover:bg-blue-50/10",
    detailedPoints: [
      "Advanced Manufacturing",
      "Thermal Systems",
      "CAD/CAM",
      "Automation"
    ]
  }
];
