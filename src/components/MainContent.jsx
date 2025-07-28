import React from "react";
import StepsTimeline from "./StepsTimeline";
import FlipCard from "./flipCard";
const features = [
  {
    icon: "🎥",
    title: "Text to Video",
    description: "Transform any text into engaging video content with AI-generated visuals and voiceovers",
  },
  {
    icon: "🎙️",
    title: "AI Voice Cloning",
    description: "Clone your voice or create custom AI voices for consistent brand messaging",
  },
  {
    icon: "🌍",
    title: "Multi-Language Support",
    description: "Create videos in 80+ languages with native-sounding AI voices",
  },
  {
    icon: "🎨",
    title: "AI Avatars",
    description: "Add realistic AI avatars to your videos without needing to be on camera",
  },
  {
    icon: "⚡",
    title: "Instant Generation",
    description: "Create professional videos in minutes, not hours or days",
  },
  {
    icon: "📱",
    title: "Social Media Ready",
    description: "Optimize videos for YouTube, TikTok, Instagram, and other platforms",
  },
];


const MainContent = () => (
  <>
    {/* Animated Background */}
    <div className="animated-bg">
      <div className="glow-orb glow-orb-1"></div>
      <div className="glow-orb glow-orb-2"></div>
      <div className="glow-orb glow-orb-3"></div>
      <div className="glow-orb glow-orb-4"></div>
      <div className="glow-orb glow-orb-5"></div>
    </div>

    {/* Hero Section */}
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Transform Text into Stunning Videos with AI</h1>
        <p className="hero-subtitle">
          Create professional videos in minutes with our advanced AI technology. No editing skills required.
        </p>
        <div className="hero-buttons">
          <a href="#start" className="btn-primary">Create Your First Video</a>
        </div>
      </div>
      <div className="hero-video">
        <div className="video-container">
          <video autoPlay muted loop>
            <source
              src="https://cdn.pixabay.com/vimeo/461849159/earth-44122.mp4?width=1280&hash=82d1f26b6dc8c5ba1b3dd3e4e5c5d3f3e5a12b3e"
              type="video/mp4"
            />
          </video>
          <div className="video-overlay">
            <div className="play-button">▶</div>
          </div>
        </div>
      </div>
    </section>

    {/* Replaced Steps Section with Animated Timeline */}
    <StepsTimeline />

      <FlipCard/>

    {/* Video Showcase */}
    <section className="showcase-section">
      <h2 className="section-title">See ItroAI in Action</h2>
      <div className="showcase-grid">
        <div className="showcase-item">
          <div className="showcase-video">
            <video muted loop>
              <source
                src="https://cdn.pixabay.com/vimeo/478200659/typing-52866.mp4?width=640&hash=b4c4f1a3e2d1c9b8a7f6e5d4c3b2a1f0e9d8c7b6"
                type="video/mp4"
              />
            </video>
            <div className="showcase-overlay">
              <div className="play-button">▶</div>
            </div>
          </div>
          <h3>Educational Content</h3>
          <p>Create engaging educational videos for courses and training</p>
        </div>
        <div className="showcase-item">
          <div className="showcase-video">
            <video muted loop>
              <source
                src="https://cdn.pixabay.com/vimeo/461849159/earth-44122.mp4?width=640&hash=82d1f26b6dc8c5ba1b3dd3e4e5c5d3f3e5a12b3e"
                type="video/mp4"
              />
            </video>
            <div className="showcase-overlay">
              <div className="play-button">▶</div>
            </div>
          </div>
          <h3>Marketing Videos</h3>
          <p>Generate compelling marketing content for your products</p>
        </div>
        <div className="showcase-item">
          <div className="showcase-video">
            <video muted loop>
              <source
                src="https://cdn.pixabay.com/vimeo/478200659/typing-52866.mp4?width=640&hash=b4c4f1a3e2d1c9b8a7f6e5d4c3b2a1f0e9d8c7b6"
                type="video/mp4"
              />
            </video>
            <div className="showcase-overlay">
              <div className="play-button">▶</div>
            </div>
          </div>
          <h3>Social Media</h3>
          <p>Create viral-ready content for all social platforms</p>
        </div>
      </div>
    </section>

    {/* Trust Section */}
    <section className="trust-section">
      <p className="trust-text">Trusted by over 100,000 creators worldwide</p>
      <div className="trust-logos">
        <div className="trust-logo">Netflix</div>
        <div className="trust-logo">YouTube</div>
        <div className="trust-logo">TikTok</div>
        <div className="trust-logo">Instagram</div>
        <div className="trust-logo">LinkedIn</div>
      </div>
    </section>

    {/* Stats Section */}
    <section className="stats-section">
      <div className="stats-grid">
        <div className="stat-item">
          <div className="stat-number">2M+</div>
          <div className="stat-label">Videos Created</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">100K+</div>
          <div className="stat-label">Happy Creators</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">80+</div>
          <div className="stat-label">Languages</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">99.9%</div>
          <div className="stat-label">Uptime</div>
        </div>
      </div>
    </section>

    {/* CTA Section */}
    <section className="cta-section">
      <div className="cta-content">
        <h2>Ready to Create Amazing Videos?</h2>
        <p>Join thousands of creators who are already using ItroAI to transform their content</p>
        <a href="#signup" className="btn-cta">Start Creating Now</a>
      </div>
    </section>
  </>
);

export default MainContent;
