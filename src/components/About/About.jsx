import React from 'react';
import "./About.css";

import shri from '../../assets/shri.svg';
// import Shri1 from '../../assets/Shri1.jpeg';
import Shri1 from '../../assets/ns.jpeg';

const About = () => {
  return (
    <div id='about' className='about'>
        <div className='about-title'>
            <h1>About Me</h1>
        </div>

        <div className='about-sections'>

            <div className='about-left'>
                <img src={Shri1} alt="Shri Hari Bala N" className='img-about'/>
            </div>

            <div className='about-right'>

                <div className='about-para'>
                    <p>
                        I am a passionate Backend Software Engineer based in Chennai, Tamil Nadu, with 1.6 years of professional experience as a Software Engineer at Tecdata IT Service Private Limited. I specialize in designing and developing robust, scalable, and high-performance server-side applications that ensure smooth system operations and seamless integration with frontend platforms.

                        I have hands-on experience working with PHP (CodeIgniter 3), Node.js, RESTful APIs, MySQL, MongoDB / AWS DocumentDB, and AWS services such as SQS and Athena. I am skilled in building secure APIs, handling large datasets, optimizing database queries, and integrating cloud-based solutions to improve application performance and reliability.

                        I enjoy solving complex backend problems, writing clean and maintainable code, and continuously learning new technologies to deliver efficient and scalable software solutions.
                    </p>
                </div>

                <div className='about-skills'>
                    <div className='about-skill'><p>HTML & CSS</p><hr style={{width: "90%"}}/></div>
                    <div className='about-skill'><p>PHP CI3</p><hr style={{width: "90%"}}/></div>
                    <div className='about-skill'><p>MySQL</p><hr style={{width: "90%"}}/></div>
                    <div className='about-skill'><p>React JS</p><hr style={{width: "50%"}}/></div>
                    <div className='about-skill'><p>Node JS</p><hr style={{width: "50%"}}/></div>
                </div>

            </div>

        </div>

        <div className='about-achivements'>
            <div className='about-achivement'>
                <h1>1.6+</h1>
                <p>YEARS OF EXPERIENCE</p>
            </div>

            <hr />

            <div className='about-achivement'>
                <h1>3+</h1>
                <p>PROJECT COMPLETED</p>
            </div>
        </div>

    </div>
  )
}

export default About