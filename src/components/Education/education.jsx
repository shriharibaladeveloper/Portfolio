  import React from "react";
  import "./education.css";

  const Education = () => {
    return (
      <div className="education" id="education">

        <div className="education-title">
          <h1>Education</h1>
          <p>My academic journey</p>
        </div>

        <div className="timeline">

          <div className="timeline-item">
            <div className="timeline-dot"></div>

            <div className="timeline-content">
              <h2>B.Sc Computer Science</h2>
              <h3>AYYA NADAR JANAKI AMMAL COLLEGE</h3>
              <span>2019 – 2022</span>
              <p>Completed Bachelor of Science in Computer Science and developed strong foundations in programming, databases and software development.</p>
            </div>
          </div>


          <div className="timeline-item">
            <div className="timeline-dot"></div>

            <div className="timeline-content">
              <h2>Higher Secondary</h2>
              <h3>K.M.K.A Matric Hr Sec School</h3>
              <span>2017 – 2019</span>
              <p>Completed Higher Secondary education with focus on mathematics and computer science subjects.</p>
            </div>
          </div>

        </div>

      </div>
    );
  };

  export default Education;