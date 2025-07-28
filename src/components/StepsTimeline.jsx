import React from "react";


const steps = [
  {
    title: "Input Your Content",
    description: "Start with text, scripts, blog posts, or product descriptions",
    icon: "📝",
    date: "Step 1",
  },
  {
    title: "Choose AI Voice",
    description: "Select from 1000+ ultra-realistic AI voices in 80+ languages",
    icon: "🎤",
    date: "Step 2",
  },
  {
    title: "AI Generates Visuals",
    description: "Our AI creates stunning visuals or choose from millions of stock media",
    icon: "🎬",
    date: "Step 3",
  },
  {
    title: "Download & Share",
    description: "Preview, edit, and export your professional video in HD quality",
    icon: "⬇️",
    date: "Step 4",
  },
];

const Timeline = () => {
  return (
    <div className="timeline-wrapper">
      <h2 className="timeline-title">Create Videos in 4 Simple Steps</h2>
      <div className="timeline">
        {steps.map((step, index) => (
          <div className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`} key={index}>
            <div className="timeline-content">
              <div className="timeline-icon">{step.icon}</div>
              <div className="timeline-date">{step.date}</div>
              <h3 className="timeline-heading">{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
