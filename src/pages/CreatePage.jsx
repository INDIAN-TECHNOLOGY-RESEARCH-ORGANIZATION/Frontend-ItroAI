import React, { useEffect, useRef, useState } from "react";

const CreatePage = () => {
  const [type, setType] = useState("creative");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [audience, setAudience] = useState("");
  const [output, setOutput] = useState("");
  const outputRef = useRef(null);

  const promptTemplates = {
    creative: `Act as a creative writing expert. Create [TITLE] that [DESCRIPTION]. Target audience: [AUDIENCE].\n\nRequirements:\n- Use vivid, engaging language\n- Include sensory details\n- Maintain consistent tone throughout\n- Ensure compelling narrative flow\n\nFormat: Provide the content with proper structure and engaging elements.`,
    technical: `Act as a technical documentation specialist. Create [TITLE] focusing on [DESCRIPTION]. Target audience: [AUDIENCE].\n\nRequirements:\n- Use clear, precise language\n- Include step-by-step instructions where applicable\n- Provide examples and code snippets if relevant\n- Ensure logical information hierarchy\n\nFormat: Well-structured document with headings, bullet points, and examples.`,
    business: `Act as a business communication expert. Create [TITLE] that [DESCRIPTION]. Target audience: [AUDIENCE].\n\nRequirements:\n- Use professional, clear language\n- Focus on actionable insights\n- Include relevant metrics or data points\n- Maintain appropriate business tone\n\nFormat: Professional document with executive summary and key points.`,
    educational: `Act as an educational content creator. Develop [TITLE] that [DESCRIPTION]. Target audience: [AUDIENCE].\n\nRequirements:\n- Use accessible, engaging language\n- Include learning objectives\n- Provide examples and practice opportunities\n- Structure for progressive understanding\n\nFormat: Educational content with clear sections and interactive elements.`,
    marketing: `Act as a marketing copywriting expert. Create [TITLE] that [DESCRIPTION]. Target audience: [AUDIENCE].\n\nRequirements:\n- Use persuasive, compelling language\n- Include clear value propositions\n- Focus on benefits over features\n- Include strong call-to-action\n\nFormat: Marketing copy optimized for engagement and conversion.`,
    code: `Act as a senior software developer. Create [TITLE] that [DESCRIPTION]. Target audience: [AUDIENCE].\n\nRequirements:\n- Write clean, well-commented code\n- Follow best practices and conventions\n- Include error handling where appropriate\n- Provide usage examples\n\nFormat: Complete code solution with documentation and examples.`,
    analysis: `Act as a data analysis expert. Create [TITLE] that [DESCRIPTION]. Target audience: [AUDIENCE].\n\nRequirements:\n- Use data-driven insights\n- Include relevant visualizations\n- Provide actionable recommendations\n- Support conclusions with evidence\n\nFormat: Comprehensive analysis with charts, insights, and recommendations.`,
    custom: `Create [TITLE] that [DESCRIPTION]. Target audience: [AUDIENCE].\n\nPlease ensure the output is well-structured, engaging, and meets the specific requirements outlined in the description.`
  };

  const generatePrompt = () => {
    if (!title || !description) {
      alert("Please fill in at least the title and description fields.");
      return;
    }
    const selected = promptTemplates[type] || promptTemplates.custom;
    const prompt = selected
      .replace("[TITLE]", title.toLowerCase())
      .replace("[DESCRIPTION]", description)
      .replace("[AUDIENCE]", audience || "general audience");

    setOutput(prompt);
    setTimeout(() => {
      outputRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="container">
      {/* <div className="header">
        <h1 className="title">ItroAI</h1>
         <p className="subtitle">Craft the perfect prompt with AI assistance</p> 
      </div> */}

      <div className="prompt-form">
        <div className="form-group">
          <label className="form-label" htmlFor="promptType">Prompt Type</label>
          <select className="form-select" id="promptType" value={type} onChange={e => setType(e.target.value)}>
             <option value="custom">Custom Prompt</option>
            <option value="creative">Creative Writing</option>
            <option value="technical">Video generation</option>
            <option value="business">Thumbnail Generation</option>
            <option value="educational">Educational Content</option>
            <option value="marketing">Marketing Copy</option>
            <option value="code">Code Generation</option>
            <option value="analysis">Data Analysis</option>
           
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="promptTitle">Title</label>
          <input type="text" className="form-input" id="promptTitle" value={title} onChange={e => setTitle(e.target.value)} placeholder="Enter a descriptive title for your prompt" />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="promptDescription">Description</label>
          <textarea className="form-textarea" id="promptDescription" value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe what you want to create..." />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="audience">Target Audience</label>
          <input type="text" className="form-input" id="audience" value={audience} onChange={e => setAudience(e.target.value)} placeholder="Who is this for?" />
        </div>

        <button className="generate-btn" onClick={generatePrompt}>Generate Enhanced Prompt</button>

        {output && (
          <div className="output-section" ref={outputRef}>
            <div className="output-title">Your Enhanced Prompt:</div>
            <div className="output-content">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreatePage;
