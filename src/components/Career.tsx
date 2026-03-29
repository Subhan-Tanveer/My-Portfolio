import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend Developer & AI Integration</h4>
                <h5>Global Age, Lahore</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Built modern, responsive UIs using React & Next.js. Enhanced websites with
              AI-powered chatbots, personalized content, and real-time analytics using NLP
              and generative AI to make user interactions smarter and more engaging.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>GoHighLevel & CRM Systems Specialist</h4>
                <h5>Ubuildit, United States</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Architected GHL sales funnels and CRM pipelines to automate lead tracking and
              marketing workflows. Engineered multi-channel outreach (Email/SMS/VM) and integrated
              real-time analytics, turning manual processes into set-and-forget revenue systems.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Automation Specialist</h4>
                <h5>AI Agent Employee, United States</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Developing 24/7 autonomous AI agents for customer support and appointment booking
              across SMS and social media. Integrating complex AI models into web interfaces —
              from autonomous simulations to predictive analytics — to scale business operations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
