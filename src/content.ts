export interface Project {
  title: string;
  description: string;
  /** Path under src/assets, e.g. via `new URL(..., import.meta.url)` or a static import. */
  image: string;
  tags: string[];
  link: string;
  /** Label for the outbound link, e.g. "View repo", "Case study", "Live demo". */
  linkLabel: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  images: { src: string; alt: string }[];
  /** Shape of this entry's photo cells. Defaults to landscape; use portrait for upright photos. */
  imageAspect?: "landscape" | "portrait";
  /** Optional link to a certificate file (PDF/image) under public/ or an external URL. */
  certificateUrl?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  /** Link to the certificate file, e.g. "/certificates/foo.pdf" under public/. */
  url: string;
}

export interface SiteContent {
  name: string;
  tagline: string;
  /** Degree line shown under the hero tagline. */
  credential: string;
  /** Portrait shown beside the hero text. */
  heroImage: { src: string; alt: string };
  /** Short list of core tools/languages shown as a line under the hero CTAs. */
  stack: string[];
  bio: string;
  /** Path under src/assets for the About section photo. */
  photo: string;
  email: string;
  socials: SocialLink[];
  experience: Experience[];
  certifications: Certification[];
  projects: Project[];
}

import profilePlaceholder from "./assets/profile.jpeg";
import projectRagCover from "./assets/project-rag.svg";
import project1Placeholder from "./assets/project-1.svg";
import project2Placeholder from "./assets/project-2.svg";
import project3Placeholder from "./assets/project-3.svg";
import project4Placeholder from "./assets/project-4.svg";
import experienceRig from "./assets/experience-rig.jpeg";
import experienceRepair from "./assets/experience-repair.jpeg";
import experienceTeam from "./assets/experience-team.jpeg";
import graduationFaculty from "./assets/graduation-faculty.jpeg";
import graduationSash from "./assets/graduation-sash.jpeg";
import thesisDefense from "./assets/thesis-defense.jpeg";

export const content: SiteContent = {
  name: "Yudha Dwi Darmawan",
  tagline: "AI Engineer & Full Stack Developer",
  credential: "B.Eng. Informatics Engineering · Universitas Islam Riau · 2026",
  heroImage: {
    src: graduationFaculty,
    alt: "Yudha Dwi Darmawan on graduation day in front of the Faculty of Engineering, Universitas Islam Riau",
  },
  stack: ["Python", "LangGraph", "FastAPI", "React Native", "PostgreSQL"],
  bio: "I like tinkering with computer science — pulling things apart to see how they work, then rebuilding them my own way. That curiosity has taken me from building LLM-powered agents with layered security guardrails to shipping full-stack mobile apps with properly documented APIs.",
  photo: profilePlaceholder,
  email: "yudhadwidarmawann@gmail.com",
  socials: [
    { label: "GitHub", url: "https://github.com/adhuymarwadan" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/yudha-dwi-darmawan-a84264390" },
  ],
  experience: [
    {
      role: "Bachelor of Informatics Engineering (S.T.)",
      company: "Universitas Islam Riau",
      period: "Class of 2026",
      description:
        "Graduated from the Faculty of Engineering with a final-year thesis on multi-query retrieval-augmented generation for comparative Islamic family law — the first project listed below.",
      images: [
        {
          src: thesisDefense,
          alt: "Presenting the final thesis defense, with the research title shown on screen",
        },
        {
          src: graduationSash,
          alt: "Graduation sash embroidered 'Yudha Dwi Darmawan, S.T'",
        },
      ],
      imageAspect: "portrait",
    },
    {
      role: "IT Support & Control",
      company: "PT. Bohai Drilling Service Indonesia",
      period: "Jul 2025 — Aug 2025",
      description:
        "Internship on the IT team at an oil drilling site — handled multi-camera CCTV monitoring through IVMS-4200 and hardware repairs (control panels, electronic boards) on location.",
      images: [
        { src: experienceRig, alt: "BOHAI 60 drilling rig" },
        { src: experienceRepair, alt: "Repairing a control panel's electronic board" },
        { src: experienceTeam, alt: "With the IT team at PT. Bohai Drilling Service Indonesia" },
      ],
      certificateUrl: "/certificates/bohai-internship-certificate.pdf",
    },
  ],
  certifications: [
    {
      title: "CCNAv7: Introduction to Networks",
      issuer: "Cisco Networking Academy",
      date: "Aug 2024",
      url: "/certificates/cisco-ccna-introduction-to-networks.pdf",
    },
  ],
  projects: [
    {
      title: "Multi-Query RAG for Islamic Family Law",
      description:
        "Undergraduate thesis: a retrieval-augmented system that answers comparative Islamic family law questions with validated citations — expanding each question into multiple sub-queries, retrieving through a hybrid of dense embeddings and BM25, and abstaining when the evidence is too thin.",
      image: projectRagCover,
      tags: ["Python", "FastAPI", "Qdrant", "RAG"],
      link: "https://github.com/adhuymarwadan/-multiquery-rag-hukum-keluarga",
      linkLabel: "View repo",
    },
    {
      title: "Text2SQL AI Agent",
      description:
        "An AI agent that translates Indonesian-language questions into SQL queries for a server monitoring database, with 4 layers of security guardrails to ensure only read-only operations can run.",
      image: project1Placeholder,
      tags: ["Python", "LangGraph", "PostgreSQL"],
      link: "https://github.com/adhuymarwadan/text2sql-aiagent",
      linkLabel: "View repo",
    },
    {
      title: "All News — Mobile News App",
      description:
        "A mobile news reader with authentication, bookmarks, reading history, and multi-language support — built full-stack with React Native and an Express/MongoDB backend.",
      image: project2Placeholder,
      tags: ["React Native", "Express", "MongoDB"],
      link: "https://github.com/adhuymarwadan/PROJECT-DPM-ALLNEWS",
      linkLabel: "View repo",
    },
    {
      title: "Employee Management System",
      description:
        "A mobile app for employee data CRUD and a to-do list, with an Express/MongoDB backend documented via Swagger.",
      image: project3Placeholder,
      tags: ["React Native", "Express", "Swagger API"],
      link: "https://github.com/adhuymarwadan/UAS-PRAKTIKUMDPM-FRONTEND",
      linkLabel: "View repo",
    },
    {
      title: "BikeStore — E-commerce Landing Page",
      description:
        "An e-commerce landing page for a bike shop, featuring product categories (Mountain, Road, Urban, Junior) with a static HTML/CSS design.",
      image: project4Placeholder,
      tags: ["HTML", "CSS"],
      link: "https://github.com/adhuymarwadan/bikestore-Raudahamani",
      linkLabel: "View repo",
    },
  ],
};
