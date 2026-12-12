import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";

interface ProjectItem {
  title: string;
  description: string;
  technologies: string[];
  demoLink?: string;
  githubLink?: string;
  imageUrl?: string;
  imagePosition?: string;
  videoUrl?: string;
}

function PersonalProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [videoModal, setVideoModal] = useState<string | null>(null);

  // Close video modal on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setVideoModal(null);
      }
    };
    if (videoModal) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [videoModal]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: "-50px" }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const personalProjects: ProjectItem[] = [
    {
      title: "Waypoint",
      description:
        "Personal trip planner for discovering places, saving notes, and organizing day-by-day itineraries. Combines Google Places search and synchronized map markers with Clerk authentication, a Go API, and PostgreSQL persistence.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Go",
        "PostgreSQL",
        "Clerk",
        "Google Maps API",
        "Google Places API",
      ],
      githubLink: "https://github.com/thomxsnguyen/waypoint",
      imageUrl: "/waymo.png",
      imagePosition: "object-top",
    },
    {
      title: "Package Risk Engine",
      description:
        "Analyzes npm packages for known vulnerabilities, release history, and dependency risks. Uses distributed Go workers and PostgreSQL to process package audits, with a React dashboard for exploring findings, tracking crawl progress, and reviewing risk evidence.",
      technologies: ["Go", "PostgreSQL", "React"],
      githubLink: "https://github.com/thomxsnguyen/dependecy-graph-auditor",
      imageUrl: "/dependency_graph_auditor.png",
      imagePosition: "object-top",
    },
    {
      title: "PC Diagnostic",
      description:
        "Cross-platform system monitor for real-time CPU, memory, storage, network, thermal, and fan telemetry. Includes threshold-based alerts and on-demand AI diagnostics that turn live system data into actionable troubleshooting recommendations.",
      technologies: [
        "Python",
        "CrewAI",
        "Rich",
        "psutil",
        "PyInstaller",
        "macOS",
        "Windows",
      ],
      githubLink: "https://github.com/thomxsnguyen/pc_diagnostic",
      imageUrl: "/pc_diagnostic.png",
      videoUrl: "/pc-diagnostic-demo.mp4",
      imagePosition: "object-top",
    },
    {
      title: "ArtistShuffler",
      description:
        "Full-stack Spotify playlist generator with Flask backend, React/TypeScript frontend, OAuth 2.0 auth, and real-time artist search via Spotipy API.",
      technologies: [
        "React",
        "TypeScript",
        "Flask",
        "Tailwind CSS",
        "Vite",
        "Spotify API",
      ],
      githubLink: "https://github.com/thomxsnguyen/ArtistBlender",
      imageUrl: "/artistblender.png",
      videoUrl: "/artistshuffler-demo.mp4",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className={`min-h-screen w-full max-w-6xl mx-auto px-4 md:px-6 pt-24 md:pt-32 pb-24 md:pb-48 overflow-x-hidden transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-neutral-400 hover:text-neutral-100 transition-colors mb-8"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        back
      </Link>

      {/* Section Header */}
      <div className="text-left mb-12 md:mb-16">
        <h2
          className="text-4xl md:text-5xl font-light text-neutral-100 mb-4"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          personal projects
        </h2>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        {personalProjects.map((project, index) => (
          <div
            key={index}
            className="group relative backdrop-blur-md bg-neutral-900/60 rounded-xl shadow-md border border-neutral-800 overflow-hidden hover:border-neutral-700 transition-all duration-300"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            {/* Project Image */}
            {project.imageUrl && (
              <div className="relative w-full h-48 md:h-56 bg-neutral-800 overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className={`w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500 ${project.imagePosition || "object-center"}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/90 via-transparent to-transparent"></div>
              </div>
            )}

            {/* Project Content */}
            <div className="p-5 md:p-6">
              <h3
                className="text-lg md:text-xl font-light text-neutral-100 mb-3 transition-colors duration-300"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {project.title}
              </h3>

              <p
                className="text-sm md:text-base text-neutral-400 mb-4 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {project.description}
              </p>

              {project.technologies.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2.5 py-1 bg-neutral-800 text-neutral-400 text-xs font-medium rounded-md border border-neutral-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex gap-3 pt-2">
                {project.videoUrl ? (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setVideoModal(project.videoUrl!);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-neutral-100 text-neutral-900 text-sm font-medium rounded-lg hover:bg-white transition-all duration-300"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    Watch Demo
                  </button>
                ) : project.demoLink ? (
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-neutral-100 text-neutral-900 text-sm font-medium rounded-lg hover:bg-white transition-all duration-300"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                    Live Demo
                  </a>
                ) : null}
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${
                      project.demoLink || project.videoUrl ? "" : "flex-1"
                    } inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-neutral-700 text-neutral-300 text-sm font-medium rounded-lg hover:bg-neutral-800 hover:text-neutral-100 transition-all duration-300`}
                  >
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.91 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    View Code
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Video Modal */}
      {videoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={() => setVideoModal(null)}
        >
          <div className="relative w-full max-w-5xl mx-4">
            {/* Close Button */}
            <button
              onClick={() => setVideoModal(null)}
              aria-label="Close demo"
              className="absolute -top-12 right-0 p-2 text-neutral-400 hover:text-white transition-colors"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            {/* Video */}
            <video
              src={videoModal}
              className="w-full rounded-lg shadow-2xl"
              controls
              playsInline
              autoPlay
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </section>
  );
}

export default PersonalProjects;
