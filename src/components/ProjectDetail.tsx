import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import projects from "../data/projectsData";
import { MdArrowOutward, MdArrowBack } from "react-icons/md";
import "./styles/ProjectDetail.css";

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);

  const allImages = project
    ? [project.image, ...(project.extraImages || [])]
    : [];
  const [activeImage, setActiveImage] = useState(0);

  const goBack = () => {
    window.location.href = "/";
  };

  if (!project) {
    return (
      <div className="pd-notfound">
        <h2>Project not found</h2>
        <button onClick={() => navigate("/")}>Go Back</button>
      </div>
    );
  }

  const handleThumb = (index: number) => {
    setActiveImage(index);
  };

  return (
    <div className="pd-page">
      <div className="pd-container">
        <button className="pd-back" onClick={goBack}>
          <MdArrowBack /> Back
        </button>

        <div className="pd-header">
          <span className="pd-number">{project.number}</span>
          <div>
            <h1 className="pd-title">{project.title}</h1>
            <p className="pd-category">{project.category}</p>
          </div>
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer" className="pd-link">
              View Project <MdArrowOutward />
            </a>
          )}
        </div>

        {/* Main image */}
        <img
          src={allImages[activeImage]}
          alt={project.title}
          className="pd-image"
        />

        {/* Thumbnail strip — only shown if there are extra images */}
        {allImages.length > 1 && (
          <div className="pd-thumbs">
            {allImages.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`preview ${i + 1}`}
                className={`pd-thumb ${activeImage === i ? "pd-thumb-active" : ""}`}
                onClick={() => handleThumb(i)}
              />
            ))}
          </div>
        )}

        {/* Side-by-side videos */}
        {project.videos && project.videos.length > 0 && (
          <div className="pd-videos">
            {project.videos.map((v, i) => (
              v.sideImage ? (
                <div className="pd-video-side" key={i}>
                  <div className="pd-video-side-box">
                    <img src={v.sideImage} alt="project visual" className="pd-video-side-img" />
                  </div>
                  <div className="pd-video-side-box">
                    <video
                      src={v.src}
                      controls
                      muted
                      playsInline
                      autoPlay
                      loop
                      className="pd-video"
                      ref={(el) => { if (el) el.playbackRate = v.speed ?? (i === 1 ? 3.5 : 2.5); }}
                    />
                    <p className="pd-video-label">{v.label}</p>
                  </div>
                </div>
              ) : (
                <div className="pd-video-box" key={i}>
                  <video
                    src={v.src}
                    controls
                    muted
                    playsInline
                    autoPlay
                    loop
                    className="pd-video"
                    style={v.contain ? { objectFit: "contain", background: "#000" } : undefined}
                    ref={(el) => { if (el) el.playbackRate = v.speed ?? (i === 1 ? 3.5 : 2.5); }}
                  />
                  <p className="pd-video-label">{v.label}</p>
                </div>
              )
            ))}
          </div>
        )}

        <div className="pd-grid">
          <div className="pd-section">
            <h3>Overview</h3>
            <p>{project.overview}</p>
          </div>

          <div className="pd-section">
            <h3>The Problem</h3>
            <p>{project.problem}</p>
          </div>

          <div className="pd-section">
            <h3>The Solution</h3>
            <p>{project.solution}</p>
          </div>

          <div className="pd-section">
            <h3>Tech Stack</h3>
            <div className="pd-tags">
              {project.techStack.map((tech) => (
                <span key={tech} className="pd-tag">{tech}</span>
              ))}
            </div>
          </div>
        </div>

        {/* AI Tools grid */}
        {project.aiTools && project.aiTools.length > 0 && (
          <div className="pd-aitools">
            <h3>AI Tools Built Into This Project</h3>
            <div className="pd-aitools-grid">
              {project.aiTools.map((tool) => (
                <div className="pd-aitool-card" key={tool.name}>
                  <span className="pd-aitool-icon" style={{ backgroundColor: tool.color + "22", border: `1px solid ${tool.color}44` }}>
                    {tool.icon}
                  </span>
                  <div>
                    <h4 style={{ color: tool.color }}>{tool.name}</h4>
                    <p>{tool.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* How to use section */}
        {project.howToUse && project.howToUse.length > 0 && (
          <div className="pd-howto">
            <h3>How To Use</h3>
            <div className="pd-howto-grid">
              {project.howToUse.map((panel, i) => (
                <div className="pd-howto-panel" key={i}>
                  <img src={panel.image} alt={`how to use ${i + 1}`} className="pd-howto-img" />
                  <div className="pd-howto-steps">
                    {panel.steps.map((step) => (
                      <div className="pd-howto-step" key={step.title}>
                        <span className="pd-howto-icon" style={{ backgroundColor: step.color + "22", border: `1px solid ${step.color}44` }}>
                          {step.icon}
                        </span>
                        <div>
                          <h4 style={{ color: step.color }}>{step.title}</h4>
                          <p>{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pd-highlights">
          <h3>Key Highlights</h3>
          <ul>
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>

        {project.client && (
          <div className="pd-client">
            <h3>About the Client</h3>
            <h4>{project.client.name}</h4>
            <p>{project.client.description}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetail;
