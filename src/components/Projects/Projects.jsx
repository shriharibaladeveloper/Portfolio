import React from "react";
import "./Projects.css";
import { motion } from "framer-motion";

const Projects = () => {

  const projectData = [

    {
      title: "Customer Relationship Management (CRM)",
      points: [
        "Integrated Predictive and Progressive Dialer systems to automate outbound calling workflows.",
        "Designed intelligent lead routing based on agent availability and campaign priority.",
        "Developed high-performance REST APIs for managing large-scale lead and dialer data.",
        "Implemented AWS SQS queue-based processing for dialer triggers and background jobs.",
        "Integrated Redis caching layer to improve API response times and real-time synchronization.",
        "Built analytics modules to track lead flow, agent productivity and campaign performance."
      ],
      tech: "PHP (CodeIgniter 3) • MySQL • REST APIs • AWS SQS • Redis • JavaScript"
    },

    {
      title: "Lead Management System (LMS)",
      points: [
        "Developed scalable LMS modules for Motor, Health, and Mutual Fund lead management.",
        "Integrated Auto Dialer system for automated outbound calling workflows.",
        "Optimized complex MySQL queries and indexing strategies reducing report generation time by ~40%.",
        "Designed AWS SQS queue-based processing for dialer triggers and lead allocation.",
        "Implemented Redis caching to reduce repeated database hits and improve system performance.",
        "Improved system reliability by debugging performance bottlenecks and restructuring database operations."
      ],
      tech: "PHP (CodeIgniter 3) • MySQL • AWS SQS • Redis • REST APIs • JavaScript"
    },

    {
      title: "POS System (Policy Issuance Platform)",
      points: [
        "Developed POS modules for policy issuance and premium calculation.",
        "Built secure backend services for policy lifecycle management.",
        "Implemented transaction tracking and compliance workflows.",
        "Optimized backend queries improving data retrieval speed and system responsiveness."
      ],
      tech: "PHP (CodeIgniter 3) • MySQL • REST APIs • JavaScript"
    }

  ];

  return (
    <section id="projects" className="projects">

      <div className="projects-title">
        <h1>My Projects</h1>
      </div>

      <div className="timeline">

        {projectData.map((project, index) => (

          <motion.div
            key={index}
            className="timeline-item"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >

            <div className="timeline-dot"></div>

            <div className="timeline-content">

              <h2>{project.title}</h2>

              <ul>
                {project.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>

              <div className="tech-stack">
                {project.tech}
              </div>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
};

export default Projects;