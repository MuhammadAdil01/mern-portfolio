import React from "react";
import "../styles/Projects.css";
import FolderOpenRoundedIcon from "@material-ui/icons/FolderOpenRounded";
import FadeInSection from "./FadeInSection";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Carousel from "react-bootstrap/Carousel";
import ExternalLinks from "./ExternalLinks";

class Projects extends React.Component {
  constructor() {
    super();
    this.state = {
      expanded: true,
      activeKey: "1",
    };
    this.handleSelect = this.handleSelect.bind(this);
  }
  handleSelect(eventKey) {
    this.setState({
      activeKey: eventKey,
    });
  }
  render() {
    const spotlightProjects = {
      Midday: {
        title: "midday",
        desc:
          "Forked and customized AI-powered business assistant platform for enterprise client.",
        techStack: "NEXT.JS, Node.js",
        open: "https://midday.ai",
        image: "/assets/midday.png",
      },
      TechTren: {
        title: "techtren",
        desc:
          "AI-powered financial assistant and investment platform with predictive pricing modules, OAuth trading integration, and real-time interactive charts for stock analysis.",
        techStack: "React.JS, NODE.JS, ",
        open: "https://www.techtren.com",
        image: "/assets/techtren.png",
      },
      FrontDeskPro: {
        title: "frontdeskpro",
        desc:
          "Voice-enabled AI agent system integrating ElevenLabs, Twilio, Deepgram, and OpenAI. Processes 500+ calls daily with 90% intent recognition accuracy.",
        techStack: " NEXT.JS, POSTGRESQL, ",
        open: "https://frontdeskpro.ai",
        image: "/assets/frontdeskpro.png",
      },
    };


    return (
      <div id="projects">
        <div className="section-header ">
          <span className="section-title">/ pet projects</span>
        </div>
        <Carousel>
          {Object.keys(spotlightProjects).map((key, i) => (
            <Carousel.Item key={i}>
              <img
                className="d-block w-100"
                src={spotlightProjects[key]["image"]}
                alt={key}
              // style={{ objectFit: "cover", border: '2px solid red' }}
              />
              <div className="caption-bg">
                <Carousel.Caption>
                  <h3>{spotlightProjects[key]["title"]}</h3>
                  <p>
                    {spotlightProjects[key]["desc"]}
                    <p className="techStack">
                      {spotlightProjects[key]["techStack"]}
                    </p>
                  </p>
                  <ExternalLinks
                    githubLink={spotlightProjects[key]["link"]}
                    openLink={spotlightProjects[key]["open"]}
                  ></ExternalLinks>
                </Carousel.Caption>
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>
    );
  }
}

export default Projects;