import React from "react";
import "./experience.css";

const Experience = () => {

  const experienceData = [
    {
      role: "Software Developer – CRM Systems",
      duration: "2024 - Present",
      description: [
        "Worked on CRM-based Lead Management System (LMS POS) to manage and track customer leads.",
        "Developed RESTful APIs using PHP (CodeIgniter) for lead creation and management.",
        "Implemented backend logic for customer data and workflow processing.",
        "Optimized MySQL database queries to improve system performance.",
        "Built CRUD modules for lead and customer management.",
        "Integrated APIs with Angular and React frontend applications.",
        "Ensured secure data handling with authentication and validation.",
        "Improved CRM features and fixed bugs to enhance system stability."
      ]
    }
  ];

  return (
    <div className="experience" id="experience">

      <div className="experience-title">
        <h1>Experience</h1>
      </div>

      <div className="experience-container">

        {experienceData.map((exp, index) => (
          <div className="experience-card" key={index}>

            <h2>{exp.role}</h2>
            <span className="duration">{exp.duration}</span>

            <ul>
              {exp.description.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Experience;