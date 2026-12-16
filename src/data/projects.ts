import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "onemedic",
    title: "OneMedic Digital Health Applications",
    description:
      "Contributed to MedicHIMS Web for clinic teams, MedicDR for care providers, and MedicPHR for patients and families. Also worked on shared backend services and FHIR-based healthcare data exchange.",
    techStack: ["ReactJS", "Next.js", "React Native", "NestJS", "REST APIs", "Prisma", "PostgreSQL", "FHIR"],
    featured: true,
    category: "fullstack",
  },
  {
    id: "laundry",
    title: "Laundry Systerm",
    description:
      "A laundry operations platform with a ReactJS admin dashboard for managing customers, orders, inventory, and payments. A React Native app helps delivery staff manage pickups and drop-offs, while shared NestJS services sync order status in real time and support operational reporting.",
    techStack: ["React Native", "ReactJS", "NestJS"],
    featured: true,
    category: "fullstack",
  },
  {
    id: "macloadly",
    title: "MacLoadly",
    description:
      "A personal macOS app for signing, installing, and renewing iOS IPA packages on iPhone and iPad over USB or Wi-Fi. Its menu bar dashboard tracks installed apps and provisioning expiry.",
    techStack: ["Swift", "SwiftUI", "macOS", "Bonjour"],
    githubUrl: "https://github.com/dat2309/MacLoadly",
    featured: true,
    category: "desktop",
  },
  {
    id: "1",
    title: "CRM System",
    description:
      "Customer management system supporting workflows to help businesses track and manage customer information effectively. Full-stack solution with web and mobile interfaces.",
    techStack: ["NestJS", "ReactJS", "React Native", "PostgreSQL"],
    featured: true,
    category: "fullstack",
  },
  {
    id: "2",
    title: "Internet Management System",
    description:
      "System managing member accounts, session tracking, billing, and real-time monitoring for internet cafes. Built with real-time features and comprehensive admin dashboard.",
    techStack: ["NestJS", "ReactJS", "React Native", "Socket.IO"],
    featured: true,
    category: "fullstack",
  },
  {
    id: "3",
    title: "Clinic Management System",
    description:
      "Healthcare platform enabling doctors and staff to manage appointments, electronic medical records, prescriptions, and treatments. Includes Zalo Mini App integration.",
    techStack: ["NestJS", "ReactJS", "Zalo Mini App", "PostgreSQL"],
    featured: true,
    category: "fullstack",
  },
  {
    id: "4",
    title: "TTL ERP System",
    description:
      "Internal ERP system for HR and order management, streamlining business operations with web and mobile interfaces.",
    techStack: ["NestJS", "ReactJS", "React Native", "PostgreSQL"],
    featured: false,
    category: "fullstack",
  },
  {
    id: "5",
    title: "Techres Order & CCB",
    description:
      "Ordering and management apps for restaurant staff including waiters, cashiers, and chefs. Features order handling and business performance reports.",
    techStack: ["Android", "Kotlin", "Firebase"],
    featured: false,
    category: "mobile",
  },
  {
    id: "6",
    title: "SEEMT - Operations Management",
    description:
      "Operations management app enabling managers to oversee employees, warehouses, and restaurant business reports, with communication and task management features.",
    techStack: ["Android", "Kotlin", "Firebase"],
    featured: false,
    category: "mobile",
  },
  {
    id: "7",
    title: "Aloline - Social Food Network",
    description:
      "Social networking app for food lovers with newsfeed, chat, and restaurant review functionalities.",
    techStack: ["Android", "Kotlin", "Firebase", "Socket.IO"],
    featured: false,
    category: "mobile",
  },
  {
    id: "8",
    title: "Techres - Supplier Management",
    description:
      "Supplier management app for handling orders, customers, inventory, employee management, reporting, and customer communication.",
    techStack: ["Android", "Kotlin", "Firebase"],
    featured: false,
    category: "mobile",
  },
];
