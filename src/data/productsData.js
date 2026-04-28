import { Hospital, School, Building2, GraduationCap } from "lucide-react";
export const productsData = [
  {
    id: "hospital",
    icon: Hospital,
    name: "Hospital Management System",
    tags: ["Patients", "Billing", "Records", "Stock", "insurance reports"],
    badge: "Healthcare",
    status: "Available",
    description:
      "Complete end-to-end hospital management solution designed for African healthcare facilities.",
    longDescription:
      "Our Hospital Management System streamlines patient care, billing, inventory, and staff management. Built for clinics and hospitals across Africa with offline-first architecture and low-bandwidth optimization.",
    features: [
      "Patient Registration & Medical Records",
      "Appointment Scheduling & Queue Management",
      "Billing & Insurance Processing",
      "Pharmacy & Inventory Management",
      "Laboratory & Radiology Integration",
      "Staff & Payroll Management",
      "Reporting & Analytics Dashboard",
      "SMS & Email Notifications",
      "Offline Mode Support",
      "Multi-language Support",
    ],
    techStack: ["php", "Node.js", "PostgreSQL"],
    pricing: "Custom pricing based on facility size",
    deployment: "1-4 weeks",
  },
  {
    id: "ngo",
    icon: School,
    name: "NGO Management System",
    tags: ["Statistics", "Finance", "Reports"],
    badge: "Non-Profit",
    status: "Available",
    description:
      "Comprehensive platform for NGOs to manage projects, donors, finances, and impact reporting.",
    longDescription:
      "Track your mission impact with powerful tools for donor management, grant tracking, project monitoring, and compliance reporting. Built specifically for NGOs operating in emerging markets.",
    features: [
      "Donor & Grant Management",
      "Project Tracking & Monitoring",
      "Financial Management & Budgeting",
      "Beneficiary Database",
      "Impact Reporting & Analytics",
      "Document Management",
      "Volunteer Management",
      "Automated Compliance Reports",
      "Multi-currency Support",
      "Mobile Field Data Collection",
    ],
    techStack: ["php", "Node.js", "PostgreSQL"],
    pricing: "Custom pricing based on facility size",
    deployment: "1-3 weeks",
  },
  {
    id: "business",
    icon: Building2,
    name: "Business Management System",
    tags: ["Inventory", "HR", "Reports"],
    badge: "Enterprise",
    status: "Available",
    description:
      "All-in-one business management platform for SMEs to run operations efficiently.",
    longDescription:
      "Manage your entire business from one dashboard — inventory, sales, HR, accounting, and customer relationships. Designed for African SMEs with local tax compliance built-in.",
    features: [
      "Inventory & Stock Management",
      "Point of Sale (POS) Integration",
      "Customer Relationship Management (CRM)",
      "HR & Payroll Processing",
      "Accounting & Financial Reports",
      "Supplier Management",
      "Multi-location Support",
      "E-commerce Integration",
      "Tax Compliance (Rwanda, Kenya, Uganda)",
      "Mobile Manager App",
    ],
    techStack: ["React", "Node.js", "PostgreSQL", "API Integrations"],
    pricing: "Custom pricing based on facility size",
    deployment: "1-2 weeks",
  },
  {
    id: "school",
    icon: GraduationCap,
    name: "School Management System",
    tags: ["Students", "Grades", "Fees", "Parents"],
    badge: "Education",
    status: "Coming Q3 2026",
    description:
      "Complete school administration platform for student management, academics, and parent communication.",
    longDescription:
      "Streamline school operations with automated attendance, grade management, fee collection, and parent-teacher communication. Perfect for primary, secondary, and vocational schools.",
    features: [
      "Student Enrollment & Records",
      "Attendance Tracking",
      "Grade & Report Card Management",
      "Fee Collection & Billing",
      "Parent Portal & Communication",
      "Timetable & Schedule Management",
      "Library Management",
      "Transport Management",
      "Staff Management",
      "SMS & Email Alerts",
    ],
    techStack: ["React", "Node.js", "PostgreSQL", "Mobile App"],
    pricing: "Custom pricing based on student count",
    deployment: "Q3 2026",
  },
];

export const caseStudiesData = [
  {
    id: "health-clinic",
    title: "Full Digital Transformation",
    client: "Hôpital La Croix-du-Sud",
    industry: "Healthcare",
    challenge:
      "Hôpital La Croix-du-Sud was managing manually pharmacy stock, HR and restaurant services, leading to errors, delays, and lack of visibility across departments.",
    solution:
      "We deployed our Hospital Management System ' CAREMAX PRO ' covering every department: patient registration, billing, pharmacy inventory, restaurant management, lab results, staff payroll, and more. All connected in one unified platform.",
    results: [
      "100% paperless operations across all departments",
      "Billing, pharmacy & restaurant fully digitized",
      "Real-time stock alerts for pharmacy & kitchen",
      "Significant reduction in administrative errors",
    ],
    duration: "4 weeks",
    tech: ["php", "Node.js", "PostgreSQL", "Offline Sync"],
    image: "/images/caremax.png",
  },
  {
    id: "cooperative",
    title: "Cooperative Management Platform",
    client: "Sample Cooperative in Rwanda",
    industry: "Cooperative",
    challenge:
      "A growing cooperative was struggling to track member contributions, loans, savings, and distributions using manual registers and spreadsheets, making audits and reporting extremely difficult.",
    solution:
      "We built a ready-to-deploy Cooperative Management System covering member registration, savings & loan tracking, contribution management, dividend distribution, financial reporting, and SMS notifications.",
    results: [
      "All member records fully digitized",
      "Automated loan & savings calculations",
      "Real-time financial reports for leadership",
      "Faster audit preparation and compliance",
    ],
    duration: "2 weeks",
    tech: ["php", "Node.js", "PostgreSQL", "SMS Integration"],
    image:"/images/finances.png",
  },
  {
    id: "ngo-portal",
    title: "NGO Operations Management",
    client: "Sample NGO in East Africa",
    industry: "Non-Profit",
    challenge:
      "Center for Development Policy ' CDP ' is an NGO operating across multiple districts had no centralized system to track projects, beneficiaries, donor funds, and field reports;making impact reporting slow and prone to errors.",
    solution:
      "We deployed our ready-made NGO Management System with full donor tracking, project monitoring, beneficiary database, multi-currency grant management, automated compliance reports, and mobile field data collection.",
    results: [
      "All projects and beneficiaries tracked in one place",
      "Donor reports generated in minutes not weeks",
      "Mobile field data collection for remote teams",
      "Full financial transparency for donors & auditors",
    ],
    duration: "2 weeks",
    tech: ["php", "Node.js", "PostgreSQL"],
    image:"/images/ngo.png",
  },
];
