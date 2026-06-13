import React, { useState } from "react";
import "./Services.css";
import Service_data from "../../assets/service_data";

const Services = () => {

  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleReadMore = (index) => {
    if (expandedIndex === index) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(index);
    }
  };

  return (
    <div id="services" className="services">

      <div className="services-title">
        <h1>My Services</h1>
        <p>What I can do for you</p>
      </div>

      <div className="services-container">

        {Service_data.map((service, index) => {

          const isOpen = expandedIndex === index;

          return (
            <div key={index} className="services-format">

              <h3>{service.s_no}</h3>

              <h2>{service.s_name}</h2>

              <p>{service.s_desc}</p>

              {isOpen && (
                <div className="services-more">
                  <p>{service.s_full}</p>
                </div>
              )}

              <div
                className="services-readmore"
                onClick={() => toggleReadMore(index)}
              >
                {isOpen ? "Show Less" : "Read More"}
              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
};

export default Services;