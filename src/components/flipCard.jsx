import React, { useState } from "react";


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

const FeaturesFlip = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleMouseEnter = (index) => {
    setActiveIndex(index);
  };

  const handleMouseLeave = () => {
    setActiveIndex(null);
  };

  return (
    <section className="features-section">
      <h2 className="section-title">Powerful AI Features</h2>
      <div className="features-grid">
        {features.map((feature, index) => (
          <div
            key={index}
            className="flip-card"
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
          >
            <div className={`flip-card-inner ${activeIndex === index ? "flipped" : ""}`}>
              <div className="flip-card-front">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
              <div className="flip-card-back">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <p className="back-note">Explore more soon!</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesFlip;
