import "./Skills.css";
import {
  FaGithub,
    FaMobileAlt,
      FaDatabase,
        FaGlobe,
          FaCamera,
            FaUserTie,
            } from "react-icons/fa";

            function Skills() {

              const skills = [
                  {
                        icon: <FaGithub />,
                              title: "Git Version Control",
                                    text: "Experience using Git and GitHub for version control."
                                        },

                                            {
                                                  icon: <FaMobileAlt />,
                                                        title: "App Design",
                                                              text: "Building responsive mobile-first user interfaces."
                                                                  },

                                                                      {
                                                                            icon: <FaDatabase />,
                                                                                  title: "Backend Development",
                                                                                        text: "Creating APIs and working with databases."
                                                                                            },

                                                                                                {
                                                                                                      icon: <FaGlobe />,
                                                                                                            title: "Web Development",
                                                                                                                  text: "Modern websites using React and JavaScript."
                                                                                                                      },

                                                                                                                          {
                                                                                                                                icon: <FaCamera />,
                                                                                                                                      title: "Photography",
                                                                                                                                            text: "Creative visual storytelling and editing."
                                                                                                                                                },

                                                                                                                                                    {
                                                                                                                                                          icon: <FaUserTie />,
                                                                                                                                                                title: "Freelancing",
                                                                                                                                                                      text: "Delivering projects professionally for clients."
                                                                                                                                                                          }

                                                                                                                                                                            ];

                                                                                                                                                                              return (

                                                                                                                                                                                  <section className="skills" id="skills">

                                                                                                                                                                                        <h5>Services</h5>

                                                                                                                                                                                              <h2>Skill-Set</h2>

                                                                                                                                                                                                    <div className="skill-grid">

                                                                                                                                                                                                            {skills.map((item, index) => (

                                                                                                                                                                                                                      <div className="card" key={index}>

                                                                                                                                                                                                                                  <div className="icon">
                                                                                                                                                                                                                                                {item.icon}
                                                                                                                                                                                                                                                            </div>

                                                                                                                                                                                                                                                                        <h3>{item.title}</h3>

                                                                                                                                                                                                                                                                                    <p>{item.text}</p>

                                                                                                                                                                                                                                                                                              </div>

                                                                                                                                                                                                                                                                                                      ))}

                                                                                                                                                                                                                                                                                                            </div>

                                                                                                                                                                                                                                                                                                                </section>

                                                                                                                                                                                                                                                                                                                  );
                                                                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                                                                  export default Skills;