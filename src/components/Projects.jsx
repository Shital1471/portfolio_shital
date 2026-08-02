import React, { useState, useRef } from "react";
import { Folder, Info, X, ExternalLink, Smartphone, Server, Globe } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

// Sub-component for individual project cards to track local mouse hover coordinates, spotlight glow, and 3D tilt
const ProjectCard = ({ project, onSelect }) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });

    // Normalized coordinates (-0.5 to 0.5)
    const normalizedX = (x / rect.width) - 0.5;
    const normalizedY = (y / rect.height) - 0.5;

    // Set maximum tilt angles (e.g. 10 degrees)
    const maxTilt = 8;
    setTilt({
      rotateX: -normalizedY * maxTilt, // Tilts on horizontal axis
      rotateY: normalizedX * maxTilt   // Tilts on vertical axis
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  // Render highly-detailed, animated CSS-based mockups representing each app
  const renderMockup = () => {
    if (project.category === "flutter") {
      return (
        <div className="device-phone">
          <div className="phone-notch"></div>
          <div className="phone-screen">
            <div className="phone-status-bar">
              <span>9:41</span>
              <div className="phone-status-icons">
                <span className="network-signal"></span>
                <span className="battery-level"></span>
              </div>
            </div>
            <div className="phone-app-content">
              {renderPhoneAppScreen(project.id)}
            </div>
            <div className="phone-home-indicator"></div>
          </div>
        </div>
      );
    } else {
      return (
        <div className="device-browser">
          <div className="browser-header">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
            <div className="browser-address">
              {project.id === "prohealth" ? "https://api.prohealth.com/v1" : "https://aichat.shital.dev"}
            </div>
          </div>
          <div className="browser-body">
            {renderBrowserAppScreen(project.id)}
          </div>
        </div>
      );
    }
  };

  // Custom interface screens rendered on the device mockups
  const renderPhoneAppScreen = (id) => {
    switch (id) {
      case "horocosmo":
        return (
          <div className="app-screen horocosmo-screen">
            <div className="constellation-bg"></div>
            <div className="screen-header">
              <span className="logo-text">HOROCOSMO</span>
              <span className="status-live animate-pulse">LIVE</span>
            </div>
            <div className="zodiac-circle">
              <div className="zodiac-center"></div>
              <div className="zodiac-pointer animate-spin-slow"></div>
            </div>
            <div className="consultant-bar">
              <div className="consultant-avatar">AP</div>
              <div className="consultant-info">
                <span className="consultant-name">Astro Arun Pandit</span>
                <span className="consultant-desc">Audio/Video Chat Connected</span>
              </div>
            </div>
          </div>
        );
      case "aahar":
        return (
          <div className="app-screen aahar-screen">
            <div className="screen-header">
              <span className="logo-text">AAHAR POS</span>
              <span className="terminal-id">POS #9021</span>
            </div>
            <div className="invoice-receipt">
              <div className="receipt-row"><span>Butter Chicken x1</span><span>₹280</span></div>
              <div className="receipt-row"><span>Garlic Naan x2</span><span>₹90</span></div>
              <div className="receipt-divider"></div>
              <div className="receipt-row total"><span>TOTAL</span><span>₹370</span></div>
            </div>
            <div className="payment-status">
              <div className="status-indicator success"></div>
              <span>PhonePe Linked</span>
            </div>
          </div>
        );
      case "whitetiger":
        return (
          <div className="app-screen whitetiger-screen">
            <div className="screen-header">
              <span className="logo-text">WHITE TIGER</span>
              <span className="status-alert">SECURE</span>
            </div>
            <div className="radar-grid">
              <div className="radar-sweep animate-radar"></div>
              <div className="radar-dot dot-1 animate-pulse"></div>
              <div className="radar-dot dot-2 animate-pulse"></div>
            </div>
            <div className="police-matrix">
              <span>GPS: 16.5448 N, 81.5126 E</span>
              <span>SUSPECT MATCH FOUND // SCAN OK</span>
            </div>
          </div>
        );
      case "ubuild":
        return (
          <div className="app-screen ubuild-screen">
            <div className="screen-header">
              <span className="logo-text">UBUILD</span>
            </div>
            <div className="materials-grid">
              <div className="material-card"><span>Cement</span><span className="price">₹420/bag</span></div>
              <div className="material-card"><span>Steel</span><span className="price">₹65k/ton</span></div>
            </div>
            <div className="vendor-badge">
              <span>Verified Builders: 148</span>
            </div>
          </div>
        );
      case "kadam":
        return (
          <div className="app-screen kadam-screen">
            <div className="screen-header">
              <span className="logo-text">KADAM JOBS</span>
              <span className="lang-toggle">हि / EN</span>
            </div>
            <div className="job-cards-list">
              <div className="mini-job-card">
                <span>Security Guard</span>
                <span className="badge-easy">Verify</span>
              </div>
              <div className="mini-job-card">
                <span>Delivery Partner</span>
                <span className="badge-easy">Apply</span>
              </div>
            </div>
          </div>
        );
      case "hyiginee":
        return (
          <div className="app-screen hyiginee-screen">
            <div className="screen-header">
              <span className="logo-text">HYIGINEE</span>
            </div>
            <div className="laundry-drum">
              <div className="inner-drum animate-spin-medium">
                <span className="bubble-1"></span>
                <span className="bubble-2"></span>
              </div>
            </div>
            <div className="order-tracker">
              <span>Washing Cycle... 68%</span>
            </div>
          </div>
        );
      default:
        return (
          <div className="app-screen">
            <div className="screen-header">
              <span className="logo-text">FLUTTER APP</span>
            </div>
          </div>
        );
    }
  };

  const renderBrowserAppScreen = (id) => {
    if (id === "prohealth") {
      return (
        <div className="browser-app-content prohealth-screen">
          <div className="dashboard-metrics">
            <div className="metric-box">
              <span className="metric-label">API REQUESTS</span>
              <span className="metric-val">1.2M/day</span>
            </div>
            <div className="metric-box">
              <span className="metric-label">LATENCY</span>
              <span className="metric-val text-green">14ms</span>
            </div>
          </div>
          <div className="endpoint-list">
            <div className="endpoint-item GET">
              <span className="method">GET</span>
              <span className="path">/api/v1/doctors</span>
              <span className="status">200</span>
            </div>
            <div className="endpoint-item POST">
              <span className="method">POST</span>
              <span className="path">/api/v1/booking</span>
              <span className="status">201</span>
            </div>
          </div>
        </div>
      );
    } else {
      return (
        <div className="browser-app-content aichatbot-screen">
          <div className="dashboard-metrics">
            <div className="metric-box">
              <span className="metric-label">ACTIVE AGENTS</span>
              <span className="metric-val">4 Nodes</span>
            </div>
            <div className="metric-box">
              <span className="metric-label">RAG RESPONSE</span>
              <span className="metric-val text-green">8ms</span>
            </div>
          </div>
          <div className="chatbot-mockup-body">
            <div className="mockup-chat-column">
              <div className="chat-msg user">Write a button</div>
              <div className="chat-msg bot">Done! Rendering...</div>
            </div>
            <div className="mockup-artifact-column">
              <div className="artifact-header">
                <span className="artifact-title">Artifact: Button</span>
              </div>
              <div className="artifact-preview">
                <div className="preview-btn">Interactive</div>
              </div>
            </div>
          </div>
        </div>
      );
    }
  };

  // Styling attributes for card 3D tilt transformation
  const tiltStyle = {
    transform: isHovered
      ? `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale3d(1.02, 1.02, 1.02)`
      : "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
    transition: isHovered ? "none" : "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.5s ease",
  };

  const isFlutter = project.category === "flutter";

  return (
    <div
      ref={cardRef}
      className={`project-card-wrapper ${isHovered ? "hovered" : ""} ${isFlutter ? "glow-cyan" : "glow-purple"}`}
      style={tiltStyle}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Dynamic Cursor Spotlight Overlay */}
      <div
        className="card-spotlight"
        style={{
          background: `radial-gradient(400px circle at ${coords.x}px ${coords.y}px, ${
            isFlutter ? "rgba(0, 240, 255, 0.12)" : "rgba(189, 0, 255, 0.12)"
          }, transparent 80%)`,
          opacity: isHovered ? 1 : 0,
        }}
      />

      <div className="card-glass-body">
        {/* Device Preview Mockup Area */}
        <div className="mockup-container">
          <div className="mockup-frame">
            {renderMockup()}
          </div>
        </div>

        {/* Info Layout */}
        <div className="project-card-details">
          <div className="category-header">
            <span className={`category-tag ${isFlutter ? "cyan" : "purple"}`}>
              {isFlutter ? <Smartphone size={12} /> : <Server size={12} />}
              {isFlutter ? "Flutter Mobile" : "Web & API Architecture"}
            </span>
            <span className="role-label">{project.role}</span>
          </div>

          <h3 className="project-title">{project.name}</h3>

          <p className="project-summary">{project.summary}</p>

          {/* Integrated Tech Badges */}
          <div className="tech-badges-container">
            {project.tech.slice(0, 4).map((techName, idx) => (
              <span key={idx} className="tech-badge">
                {techName}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="tech-badge-more">
                +{project.tech.length - 4} more
              </span>
            )}
          </div>

          {/* Action Spec Sheet Launch Button */}
          <button
            onClick={() => onSelect(project)}
            className={`spec-sheet-btn ${isFlutter ? "cyan" : "purple"}`}
          >
            Launch Specs <Info size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const projectsData = [
    {
      id: "aichatbot",
      name: "AI Chat Agent Orchestrator",
      category: "web-backend",
      role: "Full Stack & AI Developer",
      tech: [
        "Node.js",
        "Express",
        "LangGraph",
        "LangChain",
        "React 19",
        "Vite",
        "Tailwind CSS v4",
        "Qdrant Vector DB",
        "MongoDB",
        "Mongoose",
        "Redis",
        "Docker",
        "AWS ECS",
        "AWS ECR",
        "Amazon S3",
        "CloudFront CDN",
        "Razorpay API",
        "Firebase SDK",
        "Gemini API",
        "Groq",
        "OpenRouter",
        "GitHub Actions",
      ],
      summary:
        "Engineered a scalable microservices-based AI Chatbot platform featuring stateful multi-agent workflows, an interactive React 19 UI with a custom live-rendering 'Artifacts' panel, and fully automated AWS container deployment.",
      links: null,
      highlights: [
        "Microservices Architecture: Engineered a highly scalable microservice backend using Node.js and Express, orchestrating four dedicated services (Auth, Chat, Agent, Billing) behind a custom API Gateway proxy.",
        "Stateful AI Orchestration: Developed complex, stateful agentic workflows using LangGraph and LangChain, integrating LLM providers (Gemini, Groq, OpenRouter) with Qdrant Vector DB for advanced Retrieval-Augmented Generation (RAG).",
        "Modern Frontend Development: Designed and built an interactive conversational UI with React 19, Vite, and Tailwind CSS v4, featuring a custom Claude-like 'Artifacts' panel for live rendering of generated HTML/CSS/JS components.",
        "Docker Containerization: Containerized backend services using Docker, ensuring environment consistency and dependency isolation across development, staging, and production environments.",
        "AWS ECS & ECR Deployment: Configured automated GitHub Actions CI/CD workflows to build, tag, and push Docker images to Amazon ECR (Elastic Container Registry) and deploy them to Amazon ECS (Elastic Container Service) tasks.",
        "S3 & CloudFront CDN Hosting: Deployed the compiled React frontend application to Amazon S3 fronted by Amazon CloudFront for secure, low-latency global content delivery, incorporating automated cache invalidations on updates.",
        "Database & Caching Systems: Designed data models in MongoDB (using Mongoose ODM) to handle complex user data, and integrated a Redis caching layer via ioredis to optimize performance and handle session states.",
        "Payment & Auth Integrations: Embedded Razorpay API workflows for secure subscription checkout plans, alongside multi-service identity verification utilizing Firebase Admin SDK.",
      ],
    },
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
          "https://apps.apple.com/us/app/horocosmo-talk-to-astrologer/id6615077083",
      },
      highlights: [
        "Architected real-time chat, audio, and video consultation infrastructure using WebSockets and VideoSDK, contributing to a 50–60% increase in platform revenue.",
        "Developed high-performance consultation workflows enabling seamless transitions between chat, voice, and video sessions without disrupting user experience.",
        "Implemented intelligent deep-link notification routing, allowing users to navigate directly to chats, calls, wallet transactions, offers and consultation history.",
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
          "https://play.google.com/store/apps/details?id=hostbooks.com.neo",
          appStore:"https://apps.apple.com/in/app/hb-neo/id1645683871"
      },
      highlights: [
        "Design and implemented offline-first POS architecture with SQLite, reducing sync latency by 80% and sustaining continuous cashier operations.",
        "Engineered custom native Windows Method Channels, facilitating multi-window display synchronization for retail billing workflows.",
        "Built local-to-cloud transactional DB sync logic with conflicts resolution and automated thermal printing receipts and billing invoices.",
        "Integrated payment aggregators RazorPay POS and PhonePe POS to capture card/QR transactions.",
        "Integrated Swiggy and Zomato menu sync streams to manage online aggregator orders on the POS backend dashboard.",
        "Applied MVVM pattern, GetX state nodes, and local caching to sustain high performance under load.",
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
    "Redis",
    "Apache Kafka",
    "Firebase Cloud Messaging (FCM)",
    "RazorPay",
    "REST APIs",
    "JWT Authentication",
  ],
  summary:
    "Developed a scalable healthcare appointment management platform with practitioner scheduling, payment processing, Redis-based caching, Kafka-powered event processing, automated notifications, and real-time appointment lifecycle management.",

  links: null,

  highlights: [
    "Developed and maintained 80% of backend APIs using NestJS and TypeScript for appointment booking, practitioner management, and patient workflows.",

    "Designed appointment scheduling modules supporting doctor availability, time-slot management, booking validation, and conflict prevention.",

    "Implemented complete appointment lifecycle management including booking, rescheduling, cancellation, and appointment history tracking.",

    "Leveraged Redis caching to improve API response times and reduce database load for frequently accessed practitioner and appointment data.",

    "Utilized Apache Kafka for asynchronous event-driven processing of appointment updates, notification workflows, and background system operations.",

    "Integrated Firebase Cloud Messaging (FCM) to deliver automated notifications for appointment confirmations, reschedules, cancellations, and reminders.",

    "Built secure Razorpay payment integration for consultation payments and transaction verification.",

    "Developed PostgreSQL database schemas and optimized query performance for patient, practitioner, and appointment data.",

    "Implemented authentication, authorization, and secure API access mechanisms using JWT-based authentication.",

    "Collaborated with frontend teams to integrate secure REST APIs and ensure seamless appointment booking experiences."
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
      links: null,
      highlights: [
        "Developed camera scanning and image capture modules for criminal profile verification and field investigation processes.",
        "Implemented gallery upload functionality to compare and verify suspect records against stored profiles.",
        "Integrated real-time GPS tracking and geolocation services to capture and display accurate field locations.",
        "Built address-mapping workflows using location coordinates and geocoding services.",
        "Designed and implemented responsive investigation and reporting screens using Flutter.",
        "Structured the application using MVVM architecture and GetX state management for maintainability and performance.",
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
      links: {
          playStore:"https://play.google.com/store/apps/details?id=com.alstore.ubuild",
          appStore:"https://apps.apple.com/in/app/ubuild-simplify-construction/id6670595144",
      },
      highlights: [
        "Led development of 85% of the application and implemented major customer and vendor-facing features.",
        "Built supplier directories, contractor dashboards, portfolio galleries, and project showcase modules.",
        "Developed product browsing and purchasing workflows connecting customers with verified vendors.",
        "Integrated Cashfree payment gateway for secure online transactions and order processing.",
        "Implemented Google Sign-In and Apple Sign-In authentication systems.",
        "Utilized Riverpod for scalable state management across complex user journeys.",
      ],
    },
    {
      id: "kadam",
      name: "Kadam Job Portal",
      category: "flutter",
      role: "Flutter Developer",
      tech: ["Flutter", "Dart", "Firebase", "Riverpod", "Localization"],
      summary:
        "Built a blue-collar recruitment platform enabling job seekers to discover opportunities, complete dynamic registrations, and apply through localized experiences.",
      links: {
        playStore:
          "https://play.google.com/store/apps/details?id=com.kadam.app&hl=en_IN",
      },
      highlights: [
        "Developed dynamic registration workflows where form fields and requirements changed based on selected job categories.",
        "Implemented multilingual support with complete English and Hindi localization.",
        "Created job-specific profile management modules to streamline candidate onboarding.",
        "Integrated Firebase services for notifications and application support.",
        "Managed application state using Riverpod to ensure predictable data flow and maintainability.",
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
      summary:
        "Developed a complete laundry service ecosystem consisting of customer, delivery partner, and administrative platforms with order tracking, operations management, and multilingual support.",
      links: {
        playStore:
          "https://play.google.com/store/apps/details?id=com.hyginiee.main&hl=en",
        appStore: "https://apps.apple.com/in/app/hyginiee-the-laundry-solution/id6504293556",
      },
      highlights: [
        "Designed and implemented 60% of the customer and delivery partner mobile applications using Flutter.",
        "Built 60% of the administrative web portal using React JS for business operations and order management.",
        "Developed order placement, order tracking, pickup scheduling, and delivery management workflows.",
        "Implemented Provider-based state management architecture across multiple application modules.",
        "Created responsive dashboards and operational interfaces for administrators and delivery staff.",
      ],
    },
  ];

  const filteredProjects =
    filter === "all"
      ? projectsData
      : projectsData.filter((proj) => proj.category === filter);

  return (
    <section id="projects">
      {/* Dynamic Background Grid Decoration */}
      <div className="grid-overlay"></div>

      <div className="container">
        <ScrollReveal duration={800}>
          <h2 className="section-title gradient-text-cyan-purple">
            Product Launches
          </h2>
        </ScrollReveal>

        {/* Filter Navigation */}
        <ScrollReveal delay={150} duration={800}>
          <div className="filter-navigation-bar">
            <button
              onClick={() => setFilter("all")}
              className={`modern-filter-btn ${filter === "all" ? "active" : ""}`}
            >
              All Releases
              <span className="filter-count">{projectsData.length}</span>
            </button>
            <button
              onClick={() => setFilter("flutter")}
              className={`modern-filter-btn ${filter === "flutter" ? "active" : ""}`}
            >
              Mobile SDKs
              <span className="filter-count">
                {projectsData.filter((p) => p.category === "flutter").length}
              </span>
            </button>
            <button
              onClick={() => setFilter("web-backend")}
              className={`modern-filter-btn ${filter === "web-backend" ? "active" : ""}`}
            >
              API Architecture
              <span className="filter-count">
                {projectsData.filter((p) => p.category === "web-backend").length}
              </span>
            </button>
          </div>
        </ScrollReveal>

        {/* Dynamic Grid of Redesigned Projects */}
        <div className="redesigned-projects-grid">
          {filteredProjects.map((project, idx) => (
            <ScrollReveal
              key={project.id}
              delay={idx * 100}
              duration={900}
              direction="up"
              distance="40px"
              style={{ height: "100%" }}
            >
              <ProjectCard project={project} onSelect={setSelectedProject} />
            </ScrollReveal>
          ))}
        </div>

        {/* Enterprise Specs sheet details modal */}
        {selectedProject && (
          <div
            className="spec-sheet-modal-overlay"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className={`spec-sheet-modal-content ${
                selectedProject.category === "flutter" ? "border-cyan" : "border-purple"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="close-spec-modal"
              >
                <X size={24} />
              </button>

              <div className="modal-specs-header">
                <span className={`spec-status-pill ${selectedProject.category}`}>
                  {selectedProject.category === "flutter"
                    ? "Production Mobile Package"
                    : "Enterprise API Layer"}
                </span>
                <h3 className="modal-spec-title">{selectedProject.name}</h3>
                <div className="modal-role-pill">
                  <strong>Role Position:</strong> {selectedProject.role}
                </div>
              </div>

              {/* Action Links */}
              <div className="modal-links-bar">
                {selectedProject.links?.playStore && (
                  <a
                    href={selectedProject.links.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="spec-link-btn playstore"
                  >
                    Google Play <ExternalLink size={14} />
                  </a>
                )}
                {selectedProject.links?.appStore && (
                  <a
                    href={selectedProject.links.appStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="spec-link-btn appstore"
                  >
                    Apple Store  <ExternalLink size={14} />
                  </a>
                )}
                {selectedProject.visibility === "internal" && (
                  <div className="spec-badge-lock internal">
                    SECURED INTERNAL INFRASTRUCTURE
                  </div>
                )}
                {selectedProject.visibility === "backend" && (
                  <div className="spec-badge-lock backend">
                    BACKEND API ENVIRONMENT
                  </div>
                )}
              </div>

              {/* Specs parameters lists */}
              <div className="specs-details-grid">
                {/* Tech specifications */}
                <div className="spec-group">
                  <h4 className="spec-group-title">Integrations Matrix</h4>
                  <div className="specs-tags-grid">
                    {selectedProject.tech.map((t, idx) => (
                      <span key={idx} className="spec-tag-item">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Core metrics impact */}
                <div className="spec-group">
                  <h4 className="spec-group-title">Impact Metrics & Engineering Details</h4>
                  <ul className="spec-highlights-list">
                    {selectedProject.highlights.map((item, idx) => (
                      <li key={idx} className="spec-highlight-item">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        #projects {
          position: relative;
          overflow: hidden;
          background-color: #040409;
        }

        .grid-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: 
            linear-gradient(rgba(255, 255, 255, 0.01) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.01) 1px, transparent 1px);
          background-size: 50px 50px;
          pointer-events: none;
          z-index: 1;
        }

        .filter-navigation-bar {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 4rem;
          flex-wrap: wrap;
        }

        .modern-filter-btn {
          background: rgba(13, 13, 23, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.06);
          color: var(--text-secondary);
          padding: 0.6rem 1.4rem;
          border-radius: 30px;
          cursor: pointer;
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          backdrop-filter: blur(8px);
        }

        .modern-filter-btn:hover {
          border-color: var(--neon-cyan);
          color: #ffffff;
          box-shadow: 0 0 15px rgba(0, 240, 255, 0.1);
        }

        .modern-filter-btn.active {
          border-color: var(--neon-cyan);
          color: var(--neon-cyan);
          background: rgba(0, 240, 255, 0.06);
          box-shadow: 0 0 20px rgba(0, 240, 255, 0.15);
        }

        .filter-count {
          font-size: 0.75rem;
          background: rgba(255, 255, 255, 0.06);
          padding: 0.1rem 0.45rem;
          border-radius: 10px;
          font-family: var(--font-mono);
          color: var(--text-muted);
        }

        .modern-filter-btn.active .filter-count {
          background: rgba(0, 240, 255, 0.15);
          color: var(--neon-cyan);
        }

        .redesigned-projects-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          z-index: 2;
          position: relative;
        }

        @media (min-width: 768px) {
          .redesigned-projects-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .redesigned-projects-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        /* Project card styles */
        .project-card-wrapper {
          position: relative;
          border-radius: 16px;
          padding: 1.5px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%);
          height: 100%;
          overflow: hidden;
          transition: background 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        @keyframes gradient-spin {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .project-card-wrapper.hovered.glow-cyan {
          background: linear-gradient(270deg, var(--neon-cyan), var(--neon-purple), var(--neon-cyan));
          background-size: 200% 200%;
          animation: gradient-spin 3s ease infinite;
          box-shadow: 0 15px 40px rgba(0, 240, 255, 0.15);
        }

        .project-card-wrapper.hovered.glow-purple {
          background: linear-gradient(270deg, var(--neon-purple), var(--neon-cyan), var(--neon-purple));
          background-size: 200% 200%;
          animation: gradient-spin 3s ease infinite;
          box-shadow: 0 15px 40px rgba(189, 0, 255, 0.15);
        }

        .card-spotlight {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          pointer-events: none;
          z-index: 2;
          transition: opacity 0.3s ease;
        }

        .card-glass-body {
          background: rgba(10, 10, 18, 0.85);
          backdrop-filter: blur(12px);
          border-radius: 15px;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          padding: 1.5rem;
          z-index: 1;
        }

        /* Mockup Devices Styling */
        .mockup-container {
          background: rgba(0, 0, 0, 0.3);
          border-radius: 12px;
          padding: 1.5rem 0;
          margin-bottom: 1.5rem;
          display: flex;
          justify-content: center;
          align-items: center;
          border: 1px solid rgba(255, 255, 255, 0.02);
          overflow: hidden;
          height: 280px;
        }

        .mockup-frame {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
        }

        /* CSS Phone Mockup */
        .device-phone {
          width: 146px;
          height: 258px;
          background: #000000;
          border: 6px solid #141423;
          border-radius: 26px;
          position: relative;
          box-shadow: 0 12px 30px rgba(0,0,0,0.6);
          overflow: hidden;
          border-color: rgba(255,255,255,0.06);
          transition: border-color 0.3s ease;
        }
        .project-card-wrapper.hovered.glow-cyan .device-phone {
          border-color: rgba(0, 240, 255, 0.3);
        }
        .phone-notch {
          width: 52px;
          height: 12px;
          background: #141423;
          border-radius: 0 0 8px 8px;
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          z-index: 10;
        }
        .phone-screen {
          width: 100%;
          height: 100%;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .phone-status-bar {
          height: 18px;
          display: flex;
          justify-content: space-between;
          padding: 2px 10px 0;
          font-size: 7px;
          color: rgba(255, 255, 255, 0.6);
          font-family: var(--font-mono);
          z-index: 9;
        }
        .phone-status-icons {
          display: flex;
          align-items: center;
          gap: 2px;
        }
        .network-signal {
          width: 6px;
          height: 5px;
          background: currentColor;
          border-radius: 1px;
        }
        .battery-level {
          width: 9px;
          height: 5px;
          border: 1px solid currentColor;
          border-radius: 1px;
          position: relative;
        }
        .battery-level::after {
          content: '';
          position: absolute;
          right: -2px; top: 1px;
          width: 1px; height: 1px;
          background: currentColor;
        }
        .phone-app-content {
          flex-grow: 1;
          height: calc(100% - 18px);
          width: 100%;
          position: relative;
        }
        .phone-home-indicator {
          width: 44px;
          height: 3px;
          background: rgba(255,255,255,0.25);
          border-radius: 2px;
          position: absolute;
          bottom: 4px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 10;
        }

        /* Phone App Screens customized per project */
        .app-screen {
          width: 100%;
          height: 100%;
          background: #06060c;
          padding: 8px;
          display: flex;
          flex-direction: column;
          font-family: var(--font-heading);
          color: #ffffff;
        }
        .screen-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding-bottom: 4px;
          margin-bottom: 8px;
        }
        .logo-text {
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 0.05em;
        }
        .status-live {
          font-size: 6px;
          background: var(--neon-green);
          color: #000;
          padding: 1px 3px;
          border-radius: 2px;
          font-weight: bold;
        }
        
        /* Horocosmo screen details */
        .horocosmo-screen {
          background: radial-gradient(circle at center, #1b0a3a 0%, #06060c 100%);
        }
        .constellation-bg {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          opacity: 0.15;
          background-image: 
            radial-gradient(white 1px, transparent 0),
            radial-gradient(white 1px, transparent 0);
          background-size: 16px 16px;
          background-position: 0 0, 8px 8px;
        }
        .zodiac-circle {
          width: 90px;
          height: 90px;
          border: 1px dashed rgba(0, 240, 255, 0.25);
          border-radius: 50%;
          margin: 12px auto;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .zodiac-center {
          width: 14px;
          height: 14px;
          background: var(--neon-cyan);
          border-radius: 50%;
          box-shadow: 0 0 10px var(--neon-cyan);
        }
        .zodiac-pointer {
          position: absolute;
          width: 100%;
          height: 100%;
          border-top: 1px solid rgba(189, 0, 255, 0.4);
          transform-origin: center;
        }
        .animate-spin-slow {
          animation: rotate-ring 12s infinite linear;
        }
        .consultant-bar {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 6px;
          padding: 4px;
          display: flex;
          align-items: center;
          gap: 4px;
          margin-top: auto;
          margin-bottom: 4px;
        }
        .consultant-avatar {
          width: 16px;
          height: 16px;
          background: var(--neon-purple);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 6px;
          font-weight: bold;
        }
        .consultant-info {
          display: flex;
          flex-direction: column;
          text-align: left;
        }
        .consultant-name {
          font-size: 7px;
          font-weight: 600;
          line-height: 1;
        }
        .consultant-desc {
          font-size: 5px;
          color: var(--text-secondary);
        }

        /* Aahar Screen */
        .aahar-screen {
          background: #07070b;
        }
        .terminal-id {
          font-size: 5px;
          color: var(--text-muted);
          font-family: var(--font-mono);
        }
        .invoice-receipt {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.04);
          border-radius: 6px;
          padding: 8px 6px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .receipt-row {
          display: flex;
          justify-content: space-between;
          font-size: 7px;
          font-family: var(--font-mono);
          color: var(--text-secondary);
        }
        .receipt-divider {
          border-bottom: 1px dashed rgba(255,255,255,0.1);
          margin: 2px 0;
        }
        .receipt-row.total {
          font-weight: bold;
          color: #ffffff;
          font-size: 8px;
        }
        .payment-status {
          margin-top: auto;
          margin-bottom: 4px;
          background: rgba(57, 255, 20, 0.05);
          border: 1px solid rgba(57, 255, 20, 0.2);
          border-radius: 6px;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          font-size: 7px;
          color: var(--neon-green);
        }
        .status-indicator.success {
          width: 4px;
          height: 4px;
          background: var(--neon-green);
          border-radius: 50%;
          box-shadow: 0 0 5px var(--neon-green);
        }

        /* White tiger screen */
        .whitetiger-screen {
          background: #030a05;
        }
        .status-alert {
          font-size: 6px;
          border: 1px solid var(--neon-cyan);
          color: var(--neon-cyan);
          padding: 0px 3px;
          border-radius: 2px;
        }
        .radar-grid {
          width: 80px;
          height: 80px;
          border: 1px solid rgba(57, 255, 20, 0.15);
          border-radius: 50%;
          margin: 12px auto;
          position: relative;
          background-image: 
            linear-gradient(rgba(57, 255, 20, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(57, 255, 20, 0.05) 1px, transparent 1px);
          background-size: 10px 10px;
          overflow: hidden;
        }
        .radar-sweep {
          position: absolute;
          width: 100%;
          height: 100%;
          background: conic-gradient(from 0deg, rgba(57, 255, 20, 0.15) 0deg, transparent 90deg);
          transform-origin: center;
        }
        .animate-radar {
          animation: rotate-ring 4s infinite linear;
        }
        .radar-dot {
          position: absolute;
          width: 4px;
          height: 4px;
          background: #39ff14;
          border-radius: 50%;
          box-shadow: 0 0 8px #39ff14;
        }
        .radar-dot.dot-1 { top: 30%; left: 60%; }
        .radar-dot.dot-2 { top: 70%; left: 20%; }
        .police-matrix {
          margin-top: auto;
          margin-bottom: 4px;
          font-family: var(--font-mono);
          font-size: 5.5px;
          color: rgba(57, 255, 20, 0.8);
          display: flex;
          flex-direction: column;
          gap: 2px;
          text-align: left;
        }

        /* Ubuild app screen */
        .ubuild-screen {
          background: #0a0a0f;
        }
        .materials-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px;
          margin-top: 10px;
        }
        .material-card {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 4px;
          padding: 6px;
          display: flex;
          flex-direction: column;
          text-align: left;
          font-size: 7px;
        }
        .material-card .price {
          color: var(--neon-cyan);
          font-size: 6px;
          margin-top: 2px;
        }
        .vendor-badge {
          margin-top: auto;
          margin-bottom: 4px;
          background: rgba(255, 107, 0, 0.05);
          border: 1px solid rgba(255, 107, 0, 0.2);
          padding: 4px;
          border-radius: 4px;
          font-size: 7px;
          color: var(--neon-orange);
        }

        /* Kadam app screen */
        .kadam-screen {
          background: #050811;
        }
        .lang-toggle {
          font-size: 5px;
          background: rgba(255,255,255,0.06);
          padding: 1px 3px;
          border-radius: 3px;
          color: var(--text-secondary);
        }
        .job-cards-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
          margin-top: 10px;
        }
        .mini-job-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 4px;
          padding: 6px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 7px;
          text-align: left;
        }
        .badge-easy {
          font-size: 5px;
          background: rgba(0, 240, 255, 0.1);
          color: var(--neon-cyan);
          padding: 1px 4px;
          border-radius: 2px;
          font-weight: bold;
        }

        /* Hyiginee app screen */
        .hyiginee-screen {
          background: #06090e;
        }
        .laundry-drum {
          width: 70px;
          height: 70px;
          border: 3px solid rgba(255,255,255,0.05);
          border-radius: 50%;
          margin: 10px auto;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }
        .inner-drum {
          width: 50px;
          height: 50px;
          border: 1px dashed var(--neon-cyan);
          border-radius: 50%;
          position: relative;
        }
        .inner-drum span {
          position: absolute;
          background: rgba(0, 240, 255, 0.3);
          border-radius: 50%;
        }
        .bubble-1 { width: 6px; height: 6px; top: 20%; left: 30%; }
        .bubble-2 { width: 8px; height: 8px; bottom: 15%; right: 25%; }
        .animate-spin-medium {
          animation: rotate-ring 6s infinite linear;
        }
        .order-tracker {
          margin-top: auto;
          margin-bottom: 4px;
          font-size: 6.5px;
          color: var(--neon-cyan);
        }

        /* Browser Mockup (Web backend) */
        .device-browser {
          width: 220px;
          height: 152px;
          background: #040409;
          border: 1.5px solid rgba(255,255,255,0.06);
          border-radius: 10px;
          box-shadow: 0 12px 30px rgba(0,0,0,0.6);
          overflow: hidden;
          transition: border-color 0.3s ease;
        }
        .project-card-wrapper.hovered.glow-purple .device-browser {
          border-color: rgba(189, 0, 255, 0.3);
        }
        .browser-header {
          height: 20px;
          background: #0d0d18;
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 0 8px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        .browser-header .dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
        }
        .browser-header .dot.red { background: #ff5f56; }
        .browser-header .dot.yellow { background: #ffbd2e; }
        .browser-header .dot.green { background: #27c93f; }
        .browser-address {
          font-family: var(--font-mono);
          font-size: 7px;
          color: var(--text-secondary);
          background: rgba(255,255,255,0.04);
          padding: 1px 6px;
          border-radius: 3px;
          margin-left: 8px;
          flex-grow: 1;
          text-align: left;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .browser-body {
          height: calc(100% - 20px);
          background: #05050b;
          padding: 8px;
          font-family: var(--font-mono);
          color: #a9b2c3;
        }
        .browser-app-content {
          height: 100%;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .dashboard-metrics {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px;
        }
        .metric-box {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.04);
          border-radius: 4px;
          padding: 4px;
          display: flex;
          flex-direction: column;
          text-align: left;
        }
        .metric-label {
          font-size: 5px;
          color: var(--text-muted);
        }
        .metric-val {
          font-size: 9px;
          font-weight: bold;
          color: #ffffff;
        }
        .metric-val.text-green {
          color: var(--neon-green);
        }
        .endpoint-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
          margin-top: auto;
          margin-bottom: 2px;
        }
        .endpoint-item {
          background: rgba(255,255,255,0.01);
          border: 1px solid rgba(255,255,255,0.03);
          border-radius: 4px;
          padding: 3px 6px;
          display: flex;
          justify-content: space-between;
          font-size: 6px;
          align-items: center;
        }
        .endpoint-item.GET .method { color: var(--neon-cyan); }
        .endpoint-item.POST .method { color: var(--neon-purple); }
        .endpoint-item .status {
          background: rgba(57, 255, 20, 0.1);
          color: var(--neon-green);
          padding: 0 3px;
          border-radius: 2px;
        }

        /* AI Chatbot Mockup Styles */
        .aichatbot-screen {
          background: #06060c;
        }
        .chatbot-mockup-body {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 6px;
          flex-grow: 1;
          height: calc(100% - 32px);
          overflow: hidden;
          margin-top: 2px;
        }
        .mockup-chat-column {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 4px;
          padding: 4px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          justify-content: flex-end;
          min-width: 0;
        }
        .chat-msg {
          font-size: 5px;
          padding: 3px 5px;
          border-radius: 4px;
          max-width: 90%;
          line-height: 1.2;
          word-break: break-word;
        }
        .chat-msg.user {
          background: rgba(0, 240, 255, 0.1);
          color: var(--neon-cyan);
          align-self: flex-end;
        }
        .chat-msg.bot {
          background: rgba(189, 0, 255, 0.1);
          color: var(--neon-purple);
          align-self: flex-start;
        }
        .mockup-artifact-column {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(189, 0, 255, 0.2);
          border-radius: 4px;
          padding: 4px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 0;
        }
        .artifact-header {
          display: flex;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 2px;
        }
        .artifact-title {
          font-size: 4.5px;
          font-weight: bold;
          color: var(--neon-purple);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .artifact-preview {
          flex-grow: 1;
          background: #020205;
          border-radius: 3px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }
        .preview-btn {
          font-size: 4px;
          background: linear-gradient(135deg, var(--neon-purple), var(--neon-cyan));
          color: #ffffff;
          padding: 2px 5px;
          border-radius: 3px;
          font-weight: bold;
          animation: pulse-slow 2s infinite ease-in-out;
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.8; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }

        /* Card descriptions and text styling */
        .project-card-details {
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          text-align: left;
        }

        .category-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
        }

        .category-tag {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 0.2rem 0.5rem;
          border-radius: 4px;
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          font-weight: 600;
        }

        .category-tag.cyan {
          background: rgba(0, 240, 255, 0.05);
          border: 1px solid rgba(0, 240, 255, 0.2);
          color: var(--neon-cyan);
        }

        .category-tag.purple {
          background: rgba(189, 0, 255, 0.05);
          border: 1px solid rgba(189, 0, 255, 0.2);
          color: var(--neon-purple);
        }

        .role-label {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .project-title {
          font-size: 1.25rem;
          color: #ffffff;
          margin-bottom: 0.5rem;
          font-family: var(--font-heading);
          line-height: 1.3;
        }

        .project-summary {
          font-size: 0.88rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 1.25rem;
          flex-grow: 1;
        }

        .tech-badges-container {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-bottom: 1.25rem;
        }

        .tech-badge {
          font-size: 0.72rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          color: var(--text-secondary);
          padding: 0.15rem 0.45rem;
          border-radius: 4px;
          transition: all 0.2s ease;
        }

        .project-card-wrapper:hover .tech-badge {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.1);
          color: #ffffff;
          transform: translateY(-1px);
        }

        .tech-badge-more {
          font-size: 0.72rem;
          color: var(--text-muted);
          align-self: center;
        }

        .spec-sheet-btn {
          width: 100%;
          justify-content: center;
          padding: 0.6rem 1rem;
          font-size: 0.8rem;
          border-radius: 6px;
          border: 1px solid;
          background: transparent;
          font-family: var(--font-heading);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .spec-sheet-btn.cyan {
          color: var(--neon-cyan);
          border-color: rgba(0, 240, 255, 0.25);
        }
        .spec-sheet-btn.cyan:hover {
          color: #ffffff;
          border-color: var(--neon-cyan);
          background: rgba(0, 240, 255, 0.1);
          box-shadow: 0 0 15px rgba(0, 240, 255, 0.25);
        }

        .spec-sheet-btn.purple {
          color: var(--neon-purple);
          border-color: rgba(189, 0, 255, 0.25);
        }
        .spec-sheet-btn.purple:hover {
          color: #ffffff;
          border-color: var(--neon-purple);
          background: rgba(189, 0, 255, 0.1);
          box-shadow: 0 0 15px rgba(189, 0, 255, 0.25);
        }

        /* Modal Specifications Sheet style */
        .spec-sheet-modal-overlay {
          position: fixed;
          top: 0; left: 0;
          width: 100%; height: 100%;
          background: rgba(3, 3, 6, 0.9);
          backdrop-filter: blur(10px);
          z-index: 120;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }

        .spec-sheet-modal-content {
          background: #06060e;
          width: 100%;
          max-width: 750px;
          max-height: 90vh;
          overflow-y: auto;
          border-radius: 16px;
          border: 1px solid;
          padding: 2.5rem;
          position: relative;
          text-align: left;
          box-shadow: 0 20px 50px rgba(0,0,0,0.8);
        }

        .spec-sheet-modal-content.border-cyan {
          border-color: var(--neon-cyan);
          box-shadow: 0 0 35px rgba(0, 240, 255, 0.15);
        }
        .spec-sheet-modal-content.border-purple {
          border-color: var(--neon-purple);
          box-shadow: 0 0 35px rgba(189, 0, 255, 0.15);
        }

        .close-spec-modal {
          position: absolute;
          top: 1.5rem; right: 1.5rem;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .close-spec-modal:hover {
          color: #ffffff;
          transform: rotate(90deg);
        }

        .modal-specs-header {
          margin-bottom: 2rem;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          padding-bottom: 1.5rem;
        }

        .spec-status-pill {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          padding: 0.2rem 0.6rem;
          border-radius: 4px;
          display: inline-block;
          margin-bottom: 0.75rem;
          font-weight: 600;
        }
        .spec-status-pill.flutter {
          background: rgba(0, 240, 255, 0.08);
          color: var(--neon-cyan);
          border: 1px solid rgba(0, 240, 255, 0.2);
        }
        .spec-status-pill.web-backend {
          background: rgba(189, 0, 255, 0.08);
          color: var(--neon-purple);
          border: 1px solid rgba(189, 0, 255, 0.2);
        }

        .modal-spec-title {
          font-size: 1.85rem;
          color: #ffffff;
          font-family: var(--font-heading);
          margin-bottom: 0.75rem;
        }

        .modal-role-pill {
          display: inline-block;
          font-size: 0.9rem;
          color: #ffffff;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.05);
          padding: 0.4rem 0.8rem;
          border-radius: 6px;
        }

        .modal-links-bar {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 2rem;
        }

        .spec-link-btn {
          font-family: var(--font-heading);
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 600;
          padding: 0.6rem 1.25rem;
          border-radius: 6px;
          border: 1px solid;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
        }
        .spec-link-btn.playstore {
          color: var(--neon-cyan);
          border-color: rgba(0, 240, 255, 0.3);
        }
        .spec-link-btn.playstore:hover {
          background: rgba(0, 240, 255, 0.08);
          border-color: var(--neon-cyan);
          box-shadow: 0 0 12px rgba(0, 240, 255, 0.2);
        }
        .spec-link-btn.appstore {
          color: var(--neon-purple);
          border-color: rgba(189, 0, 255, 0.3);
        }
        .spec-link-btn.appstore:hover {
          background: rgba(189, 0, 255, 0.08);
          border-color: var(--neon-purple);
          box-shadow: 0 0 12px rgba(189, 0, 255, 0.2);
        }

        .spec-badge-lock {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          padding: 0.6rem 1.25rem;
          border-radius: 6px;
          border: 1px solid;
          font-weight: 600;
        }
        .spec-badge-lock.internal {
          color: #f59e0b;
          border-color: rgba(245, 158, 11, 0.25);
          background: rgba(245, 158, 11, 0.04);
        }
        .spec-badge-lock.backend {
          color: #22c55e;
          border-color: rgba(34, 197, 94, 0.25);
          background: rgba(34, 197, 94, 0.04);
        }

        .specs-details-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }

        .spec-group-title {
          font-size: 0.95rem;
          color: #ffffff;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          margin-bottom: 1rem;
          border-left: 3px solid var(--neon-cyan);
          padding-left: 0.5rem;
        }
        .border-purple .spec-group-title {
          border-left-color: var(--neon-purple);
        }

        .specs-tags-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .spec-tag-item {
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: #ffffff;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          padding: 0.25rem 0.6rem;
          border-radius: 4px;
        }

        .spec-highlights-list {
          padding-left: 1.2rem;
          color: var(--text-secondary);
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          font-size: 0.92rem;
        }
        .spec-highlight-item {
          line-height: 1.6;
        }

        @keyframes rotate-ring {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Projects;
