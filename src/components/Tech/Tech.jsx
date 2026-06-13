import React from "react";
import "./Tech.css";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPhp,
  FaGitAlt
} from "react-icons/fa";

import {
  SiMysql,
  SiMongodb,
  SiPostman,
  SiCodeigniter,
  SiNodedotjs
} from "react-icons/si";

const Tech = () => {

  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "HTML", icon: <FaHtml5 />, percent: 90 },
        { name: "CSS", icon: <FaCss3Alt />, percent: 85 },
        { name: "JavaScript", icon: <FaJs />, percent: 80 },
        { name: "React", icon: <FaReact />, percent: 75 }
      ]
    },

    {
      title: "Backend",
      skills: [
        { name: "Node.js", icon: <SiNodedotjs />, percent: 80 },
        { name: "PHP", icon: <FaPhp />, percent: 90 },
        { name: "CodeIgniter", icon: <SiCodeigniter />, percent: 85 },
        { name: "REST API", icon: <FaPhp />, percent: 80 }
      ]
    },
        {
      title: "Tools",
      skills: [
        { name: "Git", icon: <FaGitAlt />, percent: 80 },
        { name: "Postman", icon: <SiPostman />, percent: 85 },
        { name: "Windsurf", icon: <FaJs />, percent: 75 },
        { name: "VS Code", icon: <FaJs />, percent: 75 },
      ]
    },

    {
      title: "Database",
      skills: [
        { name: "MySQL", icon: <SiMysql />, percent: 90 },
        { name: "MongoDB", icon: <SiMongodb />, percent: 75 }
      ]
    }


  ];

  return (
    <div id="tech" className="tech">

      <div className="tech-title">
        <h1>Technical Skills</h1>
        <p>Technologies I have worked with</p>
      </div>

      {skillCategories.map((category, index) => (
        <div key={index} className="tech-category">

          <h2 className="category-title">{category.title}</h2>

          <div className="tech-container">

            {category.skills.map((skill, i) => (
              <div key={i} className="tech-card">

                <div className="icon">{skill.icon}</div>

                <h3>{skill.name}</h3>

                <div className="progress-bar">
                  <div
                    className="progress"
                    style={{ width: `${skill.percent}%` }}
                  ></div>
                </div>

              </div>
            ))}

          </div>
        </div>
      ))}

    </div>
  );
};

export default Tech;