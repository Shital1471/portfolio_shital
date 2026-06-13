import React, { useState } from "react";
import { Folder, Info, X, ExternalLink } from "lucide-react";

const Projects = () => {
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const projectsData = [
    {
      id: "horocosmo",
      name: "Horocosmo (Astro Arun Pandit)",
      category: "flutter",
      role: "Flutter Developer",
      tech: [
        "Flutter",
        "Dart",
        "WebSocket",
        "Kotlin",
        "Swift",
        "Video SDK",
        "BLoC",
        "MVVM",
        "Firebase",
        "REST APIs",
        "Method Channels",
        "FCM",
      ],
      summary:
        "Developed and optimized a large-scale astrology consultation platform featuring real-time chat, audio/video calling, intelligent notification systems, and in-app commerce, significantly increasing revenue, engagement, and user retention.",

      links: {
        playStore:
          "https://play.google.com/store/apps/details?id=com.astroarunpandit.horocosmo",
        appStore:
          "https://apps.apple.com/in/app/horocosmo-astro-arun-pandit/id6477148560",
      },

      highlights: [
        "Architected real-time chat, audio, and video consultation infrastructure using WebSockets and VideoSDK, contributing to a 50–60% increase in platform revenue.",

        "Developed high-performance consultation workflows enabling seamless transitions between chat, voice, and video sessions without disrupting user experience.",

        "Implemented intelligent deep-link notification routing, allowing users to navigate directly to chats, calls, wallet transactions, offers and consultation history",

        "Designed a smart notification delivery system using Firebase Cloud Messaging with custom payload handling, improving user re-engagement and session recovery rates.",

        "Engineered native Android (Kotlin) and iOS (Swift) background services through Method Channels for persistent call monitoring, user presence tracking, and session continuity.",

        "Built real-time astrologer availability and online presence tracking, enabling instant consultation matching and reducing user wait times.",

        "Implemented local notification scheduling and foreground/background notification handling to ensure timely consultation reminders and engagement campaigns.",

        "Created an in-app e-commerce module allowing users to purchase recommended remedies and products during live consultations without interrupting active sessions.",

        "Utilized BLoC architecture and MVVM principles to maintain scalable, testable, and maintainable code across complex real-time features.",

        "Optimized API integrations, caching strategies, and state management, resulting in faster screen loading and improved application responsiveness.",

        "Collaborated closely with backend, product, and design teams to deliver scalable features supporting thousands of daily active users.",
      ],
    },
    {
      id: "aahar",
      name: "Aahar POS (HostBooks)",
      category: "flutter",
      role: "Flutter Developer",
      tech: [
        "Flutter",
        "Dart",
        "SQLite",
        "MVVM",
        "GetX",
        "BLoC",
        "REST APIs",
        "Windows",
        "Android",
        "iOS",
        "PDF Generation",
        "Thermal Printing",
      ],

      summary:
        "Developed a cross-platform Point of Sale (POS) solution for Windows, Android, and iOS with offline-first architecture, high-performance SQLite data management, cloud synchronization, payment integration, and multi-window billing workflows.",

      links: {
        playStore:
          "https://play.google.com/store/apps/details?id=com.hostbooks.aaharpos",
      },

      highlights: [
        "Designed and implemented an offline-first POS architecture using SQLite, enabling uninterrupted billing and transaction processing even during network outages.",

        "Engineered complex SQLite database schemas, query optimization, indexing strategies, and local caching mechanisms to significantly improve transaction processing performance.",

        "Developed complete transaction lifecycle management, including sales, billing, inventory updates, customer records, and synchronization workflows.",

        "Built secure local-to-cloud data synchronization modules to ensure reliable backup and consistency of business transactions across devices.",

        "Implemented thermal printer integration for instant receipt printing and automated PDF invoice generation for customer billing.",

        "Integrated PhonePe payment solutions to support fast and secure QR-based digital payment processing.",

        "Developed a custom multi-window architecture for the Windows application, enabling parallel billing operations and improved cashier productivity.",

        "Created dynamic dashboard and settings modules allowing businesses to configure POS behavior, billing preferences, tax settings, user permissions, and operational workflows.",

        "Built comprehensive user management and role-based access control features to support administrators, managers, and cashier-level permissions.",

        "Optimized large-scale local database operations and background synchronization processes, ensuring smooth performance across Windows, Android, and iOS platforms.",

        "Collaborated with product, backend, and QA teams to deliver scalable POS features tailored for restaurants and retail businesses.",

        "Maintained clean architecture using MVVM, GetX, and BLoC patterns, ensuring scalability, maintainability, and efficient state management.",
      ],
    },
    {
      id: "prohealth",
      name: "Pro Health - Doctor Appointment",
      category: "web-backend",
      role: "Backend Developer",
      visibility: "backend",
      tech: [
        "NestJS",
        "TypeScript",
        "PostgreSQL",
        "Firebase Cloud Messaging (FCM)",
        "RazorPay",
        "REST APIs",
        "JWT Authentication",
      ],

      summary:
        "Developed a scalable healthcare appointment management platform with practitioner scheduling, payment processing, automated notifications, and real-time appointment lifecycle management.",

      links: null,

      highlights: [
        "Developed and maintained 80% of backend APIs using NestJS and TypeScript for appointment booking, practitioner management, and patient workflows.",

        "Designed appointment scheduling modules supporting doctor availability, time-slot management, booking validation, and conflict prevention.",

        "Implemented complete appointment lifecycle management including booking, rescheduling, cancellation, and appointment history tracking.",

        "Integrated Firebase Cloud Messaging (FCM) to deliver automated notifications for appointment confirmations, reschedules, cancellations, and reminders.",

        "Built secure Razorpay payment integration for consultation payments and transaction verification.",

        "Developed PostgreSQL database schemas and optimized query performance for patient, practitioner, and appointment data.",

        "Implemented authentication, authorization, and secure API access mechanisms.",

        "Collaborated closely with frontend developers to define API contracts and ensure seamless application integration.",
      ],
    },
    {
      id: "whitetiger",
      name: "White-Tiger APP (Eluru Police)",
      category: "flutter",
      role: "Flutter Developer",
      visibility: "internal",
      tech: [
        "Flutter",
        "Dart",
        "MVVM",
        "GetX",
        "Google Maps",
        "Location Services",
        "Camera",
        "REST APIs",
      ],

      summary:
        "Built a law-enforcement mobile application enabling criminal profile verification, location tracking, field investigations, and real-time reporting workflows.",

      links:null,

      highlights: [
        "Developed camera scanning and image capture modules for criminal profile verification and field investigation processes.",

        "Implemented gallery upload functionality to compare and verify suspect records against stored profiles.",

        "Integrated real-time GPS tracking and geolocation services to capture and display accurate field locations.",

        "Built address-mapping workflows using location coordinates and geocoding services.",

        "Designed and implemented responsive investigation and reporting screens using Flutter.",

        "Structured the application using MVVM architecture and GetX state management for maintainability and performance.",

        "Integrated backend APIs for secure retrieval and submission of investigation-related data.",
      ],
    },
    {
      id: "ubuild",
      name: "Ubuild App",
      category: "flutter",
      role: "Flutter Developer",

      tech: [
        "Flutter",
        "Dart",
        "Riverpod",
        "MVVM",
        "Cashfree",
        "Firebase",
        "Google Sign-In",
        "Apple Sign-In",
        "REST APIs",
      ],

      summary:
        "Developed a construction marketplace platform connecting suppliers, contractors, and customers through vendor discovery, project management, and secure payment solutions.",

      links: null,

      highlights: [
        "Led development of 85% of the application and implemented major customer and vendor-facing features.",

        "Built supplier directories, contractor dashboards, portfolio galleries, and project showcase modules.",

        "Developed product browsing and purchasing workflows connecting customers with verified vendors.",

        "Integrated Cashfree payment gateway for secure online transactions and order processing.",

        "Implemented Google Sign-In and Apple Sign-In authentication systems.",

        "Utilized Riverpod for scalable state management across complex user journeys.",

        "Integrated Firebase Crashlytics and Analytics to improve application stability and monitor production issues.",

        "Collaborated with backend teams to integrate APIs supporting vendor management, project listings, and transactions.",

        "Designed responsive UI experiences for both Android and iOS platforms.",
      ],
    },
    {
      id: "kadam",
      name: "Kadam Job Portal",
      category: "flutter",
      role: "Flutter Developer",

      tech: ["Flutter", "Dart", "Firebase", "Riverpod", "Localization"],

      links: {
        playStore:
          "https://play.google.com/store/apps/details?id=com.kadam.bluecollar",
      },

      summary:
        "Built a blue-collar recruitment platform enabling job seekers to discover opportunities, complete dynamic registrations, and apply through localized experiences.",

      highlights: [
        "Developed dynamic registration workflows where form fields and requirements changed based on selected job categories.",

        "Implemented multilingual support with complete English and Hindi localization.",

        "Created job-specific profile management modules to streamline candidate onboarding.",

        "Integrated Firebase services for notifications and application support.",

        "Managed application state using Riverpod to ensure predictable data flow and maintainability.",

        "Collaborated with backend teams to integrate APIs supporting job listings, candidate profiles, and applications.",

        "Optimized user onboarding flows to improve registration completion rates.",
      ],
    },
    {
      id: "hyiginee",
      name: "Hyiginee Laundry Portal",
      category: "flutter",
      role: "Application Developer",

      tech: [
        "Flutter",
        "Dart",
        "React JS",
        "Provider",
        "Firebase",
        "REST APIs",
      ],

      links: {
        playStore:
          "https://play.google.com/store/apps/details?id=com.hyiginee.client",
        appStore: "https://apps.apple.com/app/hyiginee",
      },

      summary:
        "Developed a complete laundry service ecosystem consisting of customer, delivery partner, and administrative platforms with order tracking, operations management, and multilingual support.",

      highlights: [
        "Designed and implemented 60% of the customer and delivery partner mobile applications using Flutter.",

        "Built 60% of the administrative web portal using React JS for business operations and order management.",

        "Developed order placement, order tracking, pickup scheduling, and delivery management workflows.",

        "Implemented Provider-based state management architecture across multiple application modules.",

        "Created responsive dashboards and operational interfaces for administrators and delivery staff.",

        "Built multilingual support to improve accessibility for diverse user groups.",

        "Integrated Firebase services including push notifications, analytics, and performance monitoring.",

        "Developed reusable UI components and custom Flutter widgets to accelerate development speed.",

        "Collaborated with designers and backend teams to deliver production-ready features across mobile and web platforms.",
      ],
    },
  ];

  const filteredProjects =
    filter === "all"
      ? projectsData
      : projectsData.filter((proj) => proj.category === filter);

  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-title gradient-text-cyan-purple">
          Featured Works
        </h2>

        {/* Filter Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "0.75rem",
            marginBottom: "3.5rem",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => setFilter("all")}
            className={`filter-btn ${filter === "all" ? "active" : ""}`}
          >
            All Projects ({projectsData.length})
          </button>
          <button
            onClick={() => setFilter("flutter")}
            className={`filter-btn ${filter === "flutter" ? "active" : ""}`}
          >
            Flutter Mobile (
            {projectsData.filter((p) => p.category === "flutter").length})
          </button>
          <button
            onClick={() => setFilter("web-backend")}
            className={`filter-btn ${filter === "web-backend" ? "active" : ""}`}
          >
            Web & Backend (
            {projectsData.filter((p) => p.category === "web-backend").length})
          </button>
        </div>

        {/* Grid of Projects */}
        <div
          className="grid-cols-1 grid-cols-2 grid-cols-3"
          style={{ gap: "2rem" }}
          id="projects-grid"
        >
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`glass-glow-${project.category === "flutter" ? "cyan" : "purple"}`}
              style={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
                padding: "1.75rem",
                borderRadius: "12px",
                textAlign: "left",
                boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
              }}
            >
              {/* Folder Icon / Tag */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "1.25rem",
                  color:
                    project.category === "flutter"
                      ? "var(--neon-cyan)"
                      : "var(--neon-purple)",
                }}
              >
                <Folder size={32} />
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontFamily: "var(--font-mono)",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    padding: "0.2rem 0.6rem",
                    border: "1px solid currentColor",
                    borderRadius: "4px",
                    opacity: 0.8,
                  }}
                >
                  {project.category === "flutter" ? "Flutter" : "Backend API"}
                </span>
              </div>

              {/* Title */}
              <h3
                style={{
                  fontSize: "1.3rem",
                  color: "#ffffff",
                  fontFamily: "var(--font-heading)",
                  marginBottom: "0.75rem",
                  lineHeight: "1.3",
                }}
              >
                {project.name}
              </h3>

              {/* Summary (Card brief description) */}
              <p
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "0.92rem",
                  lineHeight: "1.55",
                  marginBottom: "1.5rem",
                  flexGrow: 1,
                }}
              >
                {project.summary}
              </p>

              {/* Tags Preview */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.4rem",
                  marginBottom: "1.5rem",
                }}
              >
                {project.tech.slice(0, 3).map((t, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: "0.75rem",
                      background: "rgba(255, 255, 255, 0.03)",
                      border: "1px solid rgba(255, 255, 255, 0.05)",
                      padding: "0.15rem 0.5rem",
                      borderRadius: "4px",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {t}
                  </span>
                ))}
                {project.tech.length > 3 && (
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--text-muted)",
                      alignSelf: "center",
                    }}
                  >
                    +{project.tech.length - 3} more
                  </span>
                )}
              </div>

              {/* Action */}
              <button
                onClick={() => setSelectedProject(project)}
                className="cyber-button"
                style={{
                  width: "100%",
                  justifyContent: "center",
                  padding: "0.6rem 1rem",
                  fontSize: "0.85rem",
                  borderColor:
                    project.category === "flutter"
                      ? "var(--neon-cyan)"
                      : "var(--neon-purple)",
                  color:
                    project.category === "flutter"
                      ? "var(--neon-cyan)"
                      : "var(--neon-purple)",
                  boxShadow: "none",
                }}
              >
                Inspect Specs & Store Links <Info size={14} />
              </button>
            </div>
          ))}
        </div>

        {/* Dynamic Detail Modal */}
        {selectedProject && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(5, 5, 8, 0.85)",
              backdropFilter: "blur(8px)",
              zIndex: 110,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1.5rem",
            }}
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="glass"
              style={{
                width: "100%",
                maxWidth: "700px",
                maxHeight: "90vh",
                overflowY: "auto",
                border:
                  selectedProject.category === "flutter"
                    ? "1px solid var(--neon-cyan)"
                    : "1px solid var(--neon-purple)",
                boxShadow:
                  selectedProject.category === "flutter"
                    ? "0 0 30px rgba(0, 240, 255, 0.15)"
                    : "0 0 30px rgba(189, 0, 255, 0.15)",
                padding: "2rem",
                position: "relative",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                style={{
                  position: "absolute",
                  top: "1.5rem",
                  right: "1.5rem",
                  background: "transparent",
                  border: "none",
                  color: "var(--text-secondary)",
                  cursor: "pointer",
                  padding: "0.2rem",
                  transition: "var(--transition-fast)",
                }}
                className="modal-close-btn"
              >
                <X size={24} />
              </button>

              {/* Category label */}
              <span
                style={{
                  fontSize: "0.75rem",
                  fontFamily: "var(--font-mono)",
                  color:
                    selectedProject.category === "flutter"
                      ? "var(--neon-cyan)"
                      : "var(--neon-purple)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  display: "inline-block",
                  marginBottom: "0.5rem",
                }}
              >
                {selectedProject.category === "flutter"
                  ? "Flutter Cross-Platform App"
                  : "Full Stack Web & API"}
              </span>

              {/* Project Title */}
              <h3
                style={{
                  fontSize: "1.75rem",
                  color: "#ffffff",
                  fontFamily: "var(--font-heading)",
                  marginBottom: "1rem",
                  paddingRight: "2rem",
                }}
              >
                {selectedProject.name}
              </h3>

              {/* Developer Role Info */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  fontSize: "0.95rem",
                  color: "#ffffff",
                  marginBottom: "1.25rem",
                  background: "rgba(255,255,255,0.03)",
                  padding: "0.5rem 1rem",
                  borderRadius: "6px",
                  borderLeft: `3px solid ${selectedProject.category === "flutter" ? "var(--neon-cyan)" : "var(--neon-purple)"}`,
                }}
              >
                <span style={{ fontWeight: 600 }}>My Role:</span>{" "}
                {selectedProject.role}
              </div>

              {/* App Store / Play Store Links / Fallbacks */}
              {/* Project Access & Store Links */}

              <div
                style={{
                  display: "flex",
                  gap: "0.75rem",
                  marginBottom: "1.75rem",
                  flexWrap: "wrap",
                }}
              >
                {selectedProject.links?.playStore && (
                  <a
                    href={selectedProject.links.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cyber-button"
                    style={{
                      fontSize: "0.8rem",
                      padding: "0.55rem 1rem",
                      borderRadius: "6px",
                      color: "var(--neon-cyan)",
                      borderColor: "var(--neon-cyan)",
                    }}
                  >
                    View Android App
                    <ExternalLink size={14} />
                  </a>
                )}

                {selectedProject.links?.appStore && (
                  <a
                    href={selectedProject.links.appStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cyber-button cyber-button-purple"
                    style={{
                      fontSize: "0.8rem",
                      padding: "0.55rem 1rem",
                      borderRadius: "6px",
                      color: "var(--neon-purple)",
                      borderColor: "var(--neon-purple)",
                    }}
                  >
                    View iOS App
                    <ExternalLink size={14} />
                  </a>
                )}

                {selectedProject.visibility === "internal" && (
                  <div
                    className="cyber-button"
                    style={{
                      cursor: "default",
                      borderRadius: "6px",
                      color: "#f59e0b",
                      borderColor: "#f59e0b",
                    }}
                  >
                    Internal Government Project
                  </div>
                )}

                {selectedProject.visibility === "backend" && (
                  <div
                    className="cyber-button"
                    style={{
                      cursor: "default",
                      borderRadius: "6px",
                      color: "#22c55e",
                      borderColor: "#22c55e",
                    }}
                  >
                    Backend APIs & Architecture
                  </div>
                )}

                {selectedProject.visibility === "case-study" && (
                  <div
                    className="cyber-button"
                    style={{
                      cursor: "default",
                      borderRadius: "6px",
                      color: "#8b5cf6",
                      borderColor: "#8b5cf6",
                    }}
                  >
                    Private Client Project
                  </div>
                )}
              </div>

              {/* Tech Stack Tags Grid */}
              <div style={{ marginBottom: "2rem" }}>
                <h4
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--text-primary)",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    marginBottom: "0.75rem",
                  }}
                >
                  Integrated Technologies
                </h4>
                <div
                  style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}
                >
                  {selectedProject.tech.map((t, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: "0.8rem",
                        fontFamily: "var(--font-mono)",
                        background:
                          selectedProject.category === "flutter"
                            ? "rgba(0, 240, 255, 0.05)"
                            : "rgba(189, 0, 255, 0.05)",
                        border:
                          selectedProject.category === "flutter"
                            ? "1px solid rgba(0, 240, 255, 0.15)"
                            : "1px solid rgba(189, 0, 255, 0.15)",
                        color:
                          selectedProject.category === "flutter"
                            ? "var(--neon-cyan)"
                            : "var(--neon-purple)",
                        padding: "0.2rem 0.6rem",
                        borderRadius: "4px",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Contributions list */}
              <div>
                <h4
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--text-primary)",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    marginBottom: "0.75rem",
                  }}
                >
                  Core Contributions & Impact
                </h4>
                <ul
                  style={{
                    paddingLeft: "1.25rem",
                    color: "var(--text-secondary)",
                    fontSize: "0.95rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.75rem",
                  }}
                >
                  {selectedProject.highlights.map((item, idx) => (
                    <li key={idx} style={{ lineHeight: "1.6" }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Embedded Styles */}
      <style>{`
        .filter-btn {
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--text-secondary);
          padding: 0.6rem 1.25rem;
          border-radius: 4px;
          cursor: pointer;
          font-family: var(--font-heading);
          font-weight: 500;
          font-size: 0.9rem;
          transition: var(--transition-fast);
        }
        .filter-btn:hover {
          color: #ffffff;
          border-color: var(--neon-cyan);
        }
        .filter-btn.active {
          border-color: var(--neon-cyan);
          color: var(--neon-cyan);
          background: rgba(0, 240, 255, 0.05);
          box-shadow: 0 0 10px rgba(0, 240, 255, 0.1);
        }
        .modal-close-btn:hover {
          color: #ffffff !important;
          transform: rotate(90deg);
        }
        @media (min-width: 768px) {
          #projects-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (min-width: 1024px) {
          #projects-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
