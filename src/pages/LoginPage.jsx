import React from "react";
const LoginPage = () => {
  return (
    <div className="login-wrapper">
      <div className="login-container">
        {/* Left Panel */}
        <div className="login-left">
          <div>
            <h2 className="welcome-heading">Welcome!</h2>
            <p className="sub-heading">To Our New Website.</p>
            <p className="description">
              We create new GenAI Explore the new world of AI
            </p>
          </div>
          <div className="social-icons">
            <i className="fab fa-facebook-f"></i>
            <i className="fab fa-twitter"></i>
            <i className="fab fa-linkedin-in"></i>
          </div>
        </div>

        {/* Right Panel */}
        <div className="login-right">
          <h2 className="signin-heading">Sign In</h2>

          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" />
          </div>

          <div className="options-row">
            <label>
              <input type="checkbox" />
              <span> Remember me</span>
            </label>
            <button className="link-btn">Forgot password?</button>
          </div>

          <button className="signin-btn">Sign In</button>

          <p className="signup-text">
            Don’t have an account?{" "}
            <span className="link-btn">Sign up</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
