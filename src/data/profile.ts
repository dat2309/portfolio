import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Nguyen The Dat",
  title: "Developer (ReactJS | React Native | NestJS | Android)",
  subtitle:
    "Fullstack Developer passionate about clean architecture, performance optimization, and delivering business-driven solutions",
  bio: [
    "At OneMedic, I build digital health features across React and Next.js web apps, React Native mobile apps, and NestJS services. I use Prisma and PostgreSQL on the backend and work with FHIR for healthcare data exchange.",
    "I started out building native Android apps in Java and Kotlin. My fullstack work also includes real-time features with Socket.IO, event-driven services with Kafka, and gRPC APIs.",
  ],
  email: "thedatnguyen20@gmail.com",
  location: "Ho Chi Minh City, Vietnam",
  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/dat2309",
      icon: "FaGithub",
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/nguyenthedat",
      icon: "FaLinkedin",
    },
    {
      name: "Email",
      url: "mailto:thedatnguyen20@gmail.com",
      icon: "FaEnvelope",
    },
  ],
  funFacts: [
    { label: "Years Experience", value: "3+" },
    { label: "Projects Completed", value: "10+" },
    { label: "Technologies", value: "15+" },
    { label: "Coffee / Day", value: "4" },
  ],
};
