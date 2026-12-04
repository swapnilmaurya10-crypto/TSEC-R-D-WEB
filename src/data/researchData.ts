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

export type QuarterId = "Q1" | "Q2" | "Q3" | "Q4";

export interface QuarterlyCalendarEvent {
  id: string;
  quarter: QuarterId;
  quarterLabel: string;
  month: string;
  date: string;
  event: string;
  coordinators: string;
  statusTag: "Source Activity" | "Date Adjusted" | "Proposed Addition" | "Conditional";
  note: string;
  type: CalendarEvent["type"];
}

export const quarterlyCalendarMeta: Record<
  QuarterId,
  { title: string; period: string }
> = {
  Q1: { title: "Quarter 1", period: "April 2026 – June 2026" },
  Q2: { title: "Quarter 2", period: "July 2026 – September 2026" },
  Q3: { title: "Quarter 3", period: "October 2026 – December 2026" },
  Q4: { title: "Quarter 4", period: "January 2027 – March 2027" },
};

export const quarterlyCalendarPlan: QuarterlyCalendarEvent[] = [
  // Quarter 1: April – June 2026
  {
    id: "q1-1",
    quarter: "Q1",
    quarterLabel: "Quarter 1: April – June 2026",
    month: "April 2026",
    date: "April 2026",
    event: "Annual R&D planning and departmental activity mapping",
    coordinators:
      "Dean R&D; R&D Committee; HODs; Departmental R&D Coordinators",
    statusTag: "Proposed Addition",
    note: "Establish baseline projects, expertise, facility needs and department plans.",
    type: "policy",
  },
  {
    id: "q1-2",
    quarter: "Q1",
    quarterLabel: "Quarter 1: April – June 2026",
    month: "May 2026",
    date: "May 2026",
    event: "Faculty & Student R&D Orientation Program",
    coordinators: "Dean R&D; R&D Committee; HODs; Faculty Mentors",
    statusTag: "Date Adjusted",
    note: "Source activity with adjusted schedule for Q1 rollout.",
    type: "workshop",
  },
  {
    id: "q1-3",
    quarter: "Q1",
    quarterLabel: "Quarter 1: April – June 2026",
    month: "May–June 2026",
    date: "May–June 2026",
    event: "Cybersecurity Advanced Bootcamp",
    coordinators: "TPC Cell; Dean R&D; designated IT/cybersecurity trainers",
    statusTag: "Date Adjusted",
    note: "Conducted in collaboration with the TPC Cell.",
    type: "workshop",
  },
  {
    id: "q1-4",
    quarter: "Q1",
    quarterLabel: "Quarter 1: April – June 2026",
    month: "June 2026",
    date: "June 2026",
    event: "Quarterly R&D review and progress tracking",
    coordinators: "Dean R&D; R&D Committee; HODs; Project Mentors",
    statusTag: "Proposed Addition",
    note: "Review status, risks, resources and next-quarter actions.",
    type: "meeting",
  },
  {
    id: "q1-5",
    quarter: "Q1",
    quarterLabel: "Quarter 1: April – June 2026",
    month: "Monthly",
    date: "By 5th of each month",
    event: "Deadline for monthly R&D blog-letter proposals",
    coordinators: "R&D Editorial Coordinator; Faculty and Student Contributors",
    statusTag: "Source Activity",
    note: "Recurring monthly proposal intake for the R&D blog-letter series.",
    type: "publication",
  },
  {
    id: "q1-6",
    quarter: "Q1",
    quarterLabel: "Quarter 1: April – June 2026",
    month: "Monthly",
    date: "By 10th of each month",
    event: "Publish/float approved blog letters on the R&D portal",
    coordinators: "R&D Editorial Coordinator; Dean R&D / designated editor",
    statusTag: "Source Activity",
    note: "Recurring monthly publication release on the TSEC R&D portal.",
    type: "publication",
  },

  // Quarter 2: July – September 2026
  {
    id: "q2-1",
    quarter: "Q2",
    quarterLabel: "Quarter 2: July – September 2026",
    month: "July 2026",
    date: "July 2026",
    event: "5-Week Student Development Program",
    coordinators: "Dean R&D; Faculty Coordinators; Invited Trainers",
    statusTag: "Date Adjusted",
    note: "Online mode, 7:00 PM–9:00 PM; retain if feasible and approved.",
    type: "workshop",
  },
  {
    id: "q2-2",
    quarter: "Q2",
    quarterLabel: "Quarter 2: July – September 2026",
    month: "August 2026",
    date: "August 2026",
    event: "Faculty & Student R&D Orientation Program for first-year students",
    coordinators: "Dean R&D; HODs; First-Year Coordinators; Faculty Mentors",
    statusTag: "Date Adjusted",
    note: "Conducted again specifically for incoming first-year students.",
    type: "workshop",
  },
  {
    id: "q2-3",
    quarter: "Q2",
    quarterLabel: "Quarter 2: July – September 2026",
    month: "Aug–Sep 2026",
    date: "30 August & 6 September 2026 (proposed Saturdays)",
    event: "Research Paper Writing and Journal Publication Support Workshops",
    coordinators:
      "Dean R&D; R&D Committee; Research-active Faculty; Invited Experts",
    statusTag: "Date Adjusted",
    note: "Source dates: 29 August and 5 September 2026.",
    type: "workshop",
  },
  {
    id: "q2-4",
    quarter: "Q2",
    quarterLabel: "Quarter 2: July – September 2026",
    month: "September 2026",
    date: "September 2026",
    event: "Quarterly R&D review and progress tracking",
    coordinators: "Dean R&D; R&D Committee; HODs; Project Mentors",
    statusTag: "Proposed Addition",
    note: "Review publication pipeline, project milestones and student engagement.",
    type: "meeting",
  },
  {
    id: "q2-5",
    quarter: "Q2",
    quarterLabel: "Quarter 2: July – September 2026",
    month: "Monthly",
    date: "By 5th / by 10th monthly",
    event: "R&D blog-letter proposal deadline / portal publication",
    coordinators: "R&D Editorial Coordinator; Contributors; Dean R&D",
    statusTag: "Source Activity",
    note: "Monthly editorial cycle throughout Q2.",
    type: "publication",
  },

  // Quarter 3: October – December 2026
  {
    id: "q3-1",
    quarter: "Q3",
    quarterLabel: "Quarter 3: October – December 2026",
    month: "October 2026",
    date: "4 October 2026 (proposed Saturday)",
    event: "Sponsored/Seed Grant Proposal Writing Workshops",
    coordinators:
      "Dean R&D; R&D Committee; Grant-experienced Faculty / Invited Expert",
    statusTag: "Date Adjusted",
    note: "Source date: 3 October 2026.",
    type: "workshop",
  },
  {
    id: "q3-2",
    quarter: "Q3",
    quarterLabel: "Quarter 3: October – December 2026",
    month: "October 2026",
    date: "18 October 2026 (proposed Saturday)",
    event: "IP Awareness and Patent Filing Workshops",
    coordinators: "Dean R&D; IPR Cell / Patent Professional; Faculty Mentors",
    statusTag: "Date Adjusted",
    note: "Source date: 17 October 2026.",
    type: "workshop",
  },
  {
    id: "q3-3",
    quarter: "Q3",
    quarterLabel: "Quarter 3: October – December 2026",
    month: "November 2026",
    date: "Third week of November 2026",
    event: "Visit to Research Labs",
    coordinators:
      "Dean R&D; HODs; Faculty Coordinators; Host Research Laboratory",
    statusTag: "Date Adjusted",
    note: "Subject to host permission and availability; scheduled for third week of November 2026.",
    type: "event",
  },
  {
    id: "q3-4",
    quarter: "Q3",
    quarterLabel: "Quarter 3: October – December 2026",
    month: "November 2026",
    date: "22 November 2026 (proposed Saturday)",
    event: "Regular R&D Review Meetings and Progress Tracking",
    coordinators: "Dean R&D; R&D Committee; HODs; Project PIs",
    statusTag: "Date Adjusted",
    note: "Source date: 21 November 2026.",
    type: "meeting",
  },
  {
    id: "q3-5",
    quarter: "Q3",
    quarterLabel: "Quarter 3: October – December 2026",
    month: "December 2026",
    date: "19–20 December 2026 (proposed Fri–Sat)",
    event: "Industry R&D Roundtables/Meetups",
    coordinators: "TPC Cell; Dean R&D; HODs; Industry Partners",
    statusTag: "Date Adjusted",
    note: "In collaboration with TPC Cell; source dates: 18–19 December 2026.",
    type: "meeting",
  },
  {
    id: "q3-6",
    quarter: "Q3",
    quarterLabel: "Quarter 3: October – December 2026",
    month: "December 2026",
    date: "December 2026",
    event: "Q3 review and Q4 event-readiness meeting",
    coordinators: "Dean R&D; R&D Committee; HODs; Event Coordinators",
    statusTag: "Proposed Addition",
    note: "Confirm Fiesta-related events, award nominations and outstanding actions.",
    type: "meeting",
  },
  {
    id: "q3-7",
    quarter: "Q3",
    quarterLabel: "Quarter 3: October – December 2026",
    month: "Monthly",
    date: "By 5th / by 10th monthly",
    event: "R&D blog-letter proposal deadline / portal publication",
    coordinators: "R&D Editorial Coordinator; Contributors; Dean R&D",
    statusTag: "Source Activity",
    note: "Monthly editorial cycle throughout Q3.",
    type: "publication",
  },

  // Quarter 4: January – March 2027
  {
    id: "q4-1",
    quarter: "Q4",
    quarterLabel: "Quarter 4: January – March 2027",
    month: "January 2027",
    date: "January 2027, aligned with Fiesta if held",
    event: "Hackathon/Ideathon in Campus",
    coordinators:
      "Dean R&D; Fiesta/Event Committee; HODs; Student Coordinators; Industry Mentors",
    statusTag: "Date Adjusted",
    note: "Ideathon aligned with Fiesta in January 2027.",
    type: "event",
  },
  {
    id: "q4-2",
    quarter: "Q4",
    quarterLabel: "Quarter 4: January – March 2027",
    month: "January 2027",
    date: "January 2027, aligned with Fiesta if held",
    event: "Science Exhibition",
    coordinators:
      "Dean R&D; HODs; Faculty Mentors; Student Teams; Event Committee",
    statusTag: "Date Adjusted",
    note: "Scheduled to be held during Fiesta in January 2027.",
    type: "event",
  },
  {
    id: "q4-3",
    quarter: "Q4",
    quarterLabel: "Quarter 4: January – March 2027",
    month: "January 2027",
    date: "26 January 2027 (proposed; subject to institutional calendar)",
    event: "Annual Research Awards and Recognition Ceremony",
    coordinators: "Principal; Dean R&D; R&D Committee; HODs",
    statusTag: "Date Adjusted",
    note: "Recognise outstanding research papers, patents, impactful projects and collaborative efforts; source date: 26 January 2027.",
    type: "event",
  },
  {
    id: "q4-4",
    quarter: "Q4",
    quarterLabel: "Quarter 4: January – March 2027",
    month: "February 2027",
    date: "28 February 2027 (proposed)",
    event: "National Level Quiz Competition",
    coordinators: "Dean R&D; Quiz Committee; Departmental Coordinators",
    statusTag: "Date Adjusted",
    note: "Source date: 28 February 2027.",
    type: "event",
  },
  {
    id: "q4-5",
    quarter: "Q4",
    quarterLabel: "Quarter 4: January – March 2027",
    month: "Feb–Mar 2027",
    date: "February–March 2027 (conditional)",
    event:
      "National Level Conference – feasibility and planning only, unless separately approved to be held",
    coordinators:
      "Principal; Dean R&D; Conference Committee; Departments; External Partners",
    statusTag: "Conditional",
    note: "Source lists July 2027, outside AY 2025–26. Recommend retaining the actual conference for AY 2026–27 unless formally rescheduled.",
    type: "conf",
  },
  {
    id: "q4-6",
    quarter: "Q4",
    quarterLabel: "Quarter 4: January – March 2027",
    month: "March 2027",
    date: "March 2027",
    event: "Annual R&D review, annual report and draft calendar for AY 2026–27",
    coordinators:
      "Dean R&D; R&D Committee; HODs; Departmental R&D Coordinators",
    statusTag: "Proposed Addition",
    note: "Consolidate event outcomes, research outputs, risks, KPIs and pending actions.",
    type: "meeting",
  },
  {
    id: "q4-7",
    quarter: "Q4",
    quarterLabel: "Quarter 4: January – March 2027",
    month: "Monthly",
    date: "By 5th / by 10th monthly",
    event: "R&D blog-letter proposal deadline / portal publication",
    coordinators: "R&D Editorial Coordinator; Contributors; Dean R&D",
    statusTag: "Source Activity",
    note: "Monthly editorial cycle throughout Q4.",
    type: "publication",
  },
];

export interface OngoingPublicationItem {
  timeline: string;
  activity: string;
  coordinators: string;
  requiredRecord: string;
}

export const ongoingPublicationActivities: OngoingPublicationItem[] = [
  {
    timeline: "5th of every month",
    activity: "Last date for monthly blog-letter proposals",
    coordinators: "R&D Editorial Coordinator; Faculty/Student Contributors",
    requiredRecord: "Proposal register.",
  },
  {
    timeline: "10th of every month",
    activity: "Blog letters floated on the R&D portal",
    coordinators: "R&D Editorial Coordinator; Dean R&D / Editor",
    requiredRecord: "Portal publication record.",
  },
  {
    timeline: "Ongoing / annual",
    activity:
      "Publish annual newsletter and R&D magazine highlighting key research achievements and success stories",
    coordinators: "Dean R&D; Editorial Team; All Departments",
    requiredRecord: "Annual publication and departmental contributions.",
  },
];

export interface CoordinationItem {
  responsibility: string;
  owner: string;
  minimumOutput: string;
}

export const quarterlyCoordinationMatrix: CoordinationItem[] = [
  {
    responsibility: "Overall calendar ownership and review",
    owner: "Dean R&D",
    minimumOutput:
      "Consolidated calendar, approvals, quarterly reviews and annual R&D report.",
  },
  {
    responsibility: "Departmental participation and nominations",
    owner: "HODs / Departmental R&D Coordinators",
    minimumOutput:
      "Department-wise nominees, project updates and evidence submissions.",
  },
  {
    responsibility: "Cybersecurity Bootcamp and Industry R&D Roundtables",
    owner: "TPC Cell in collaboration with Dean R&D",
    minimumOutput:
      "Joint event planning, participant coordination and event report.",
  },
  {
    responsibility: "Event logistics and records",
    owner: "Designated Event Coordinator / Committee",
    minimumOutput:
      "Circular, agenda, attendance, feedback, photographs where permitted, and completion report.",
  },
  {
    responsibility: "Monthly R&D digest/blog workflow",
    owner: "R&D Editorial Coordinator",
    minimumOutput:
      "Proposals by 5th, publication by 10th, annual digest/magazine.",
  },
];

export interface ResearchDomain {
  deptNumber?: string;
  iconName: string;
  title: string;
  desc: string;
  grad: string;
  detailedPoints: string[];
}

export const researchDomains: ResearchDomain[] = [
  { 
    deptNumber: "01",
    iconName: "Brain",
    title: "Computer Science and Engineering (Artificial Intelligence and Machine Learning)", 
    desc: "Advancing cutting-edge algorithmic models, deep cognitive learning, adaptive agents, and neural language representation pipelines.",
    grad: "border-slate-100 hover:border-rose-300 hover:bg-rose-50/10",
    detailedPoints: [
      "Deep Learning",
      "NLP",
      "Generative AI",
      "Cognitive Computing"
    ]
  },
  { 
    deptNumber: "02",
    iconName: "Cpu",
    title: "Computer Engineering", 
    desc: "Architecting cloud-scale micro-services, zero-trust infrastructure cybersecurity controls, and unified distributed logging clusters.",
    grad: "border-slate-100 hover:border-rose-300 hover:bg-rose-50/10",
    detailedPoints: [
      "Cloud Computing",
      "Cybersecurity",
      "Systems Architecture",
      "IoT"
    ]
  },
  { 
    deptNumber: "03",
    iconName: "Zap",
    title: "Electronics and Computer Engineering", 
    desc: "Developing fabrication-ready silicon integration architectures, embedded sensor arrays, and mechatronic control units.",
    grad: "border-slate-100 hover:border-rose-300 hover:bg-rose-50/10",
    detailedPoints: [
      "VLSI Design",
      "Embedded Systems",
      "Robotics",
      "Signal Processing"
    ]
  },
  { 
    deptNumber: "04",
    iconName: "Database",
    title: "Information Technology", 
    desc: "Pioneering high-velocity data pipelines, smart transaction ledgers, decentralized state protocols, and corporate logistics automation.",
    grad: "border-slate-100 hover:border-rose-300 hover:bg-rose-50/10",
    detailedPoints: [
      "Big Data Analytics",
      "Blockchain",
      "Web3",
      "Enterprise Systems"
    ]
  },
  { 
    deptNumber: "05",
    iconName: "Settings",
    title: "Mechanical Engineering", 
    desc: "Simulating structural dynamics, dynamic thermodynamic transfer pathways, geometric computer-aided tools, and industrial robot networks.",
    grad: "border-slate-100 hover:border-rose-300 hover:bg-rose-50/10",
    detailedPoints: [
      "Advanced Manufacturing",
      "Thermal Systems",
      "CAD/CAM",
      "Automation"
    ]
  }
];
