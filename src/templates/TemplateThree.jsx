import "../templates/TemplateThree.css";

const TemplateThree = ({ cvInformation }) => {
  return (
    <div className="template-three-container">
      <div
        style={{
          background: cvInformation.bgColorOne,
        }}
        className="top"
      >
        <div>
          <h1>{cvInformation.name || "Your Name"}</h1>
          <p id="position-style">{cvInformation.position}</p>
        </div>
        <img
          style={{ border: `2px solid ${cvInformation.bgColorThree}` }}
          id="style-border"
          src={cvInformation.image}
          alt="profile"
        />
      </div>
      <div style={{ background: cvInformation.bgColorTwo }} className="bottom">
        <div className="left-container">
          <div className="Profile">
            <h2 className="h2-titles">About Me</h2>
            <p>{cvInformation.profile}</p>
          </div>
          {/* End of profile div */}
          <div className="educations">
            <h2 className="h2-titles">Educations</h2>
            {cvInformation.educations.map((edu, index) => (
              <div className="container-style" key={index}>
                <p className="subtitle">{edu.university}</p>
                <p
                  style={{ color: cvInformation.bgColorThree }}
                  className="date-style"
                >
                  {edu.startDate} - {edu.endDate}
                </p>
                <p>{edu.degree}</p>
              </div>
            ))}
          </div>
          {/* End of educations div */}
          <div className="languages-section">
            <h2 className="h2-titles">Languages</h2>
            <ul className="lang-style">
              {cvInformation.language.map((lang, index) => (
                <li key={index}>{lang}</li>
              ))}
            </ul>
          </div>
          {/* End of language-section div */}
          <div className="contact">
            <h2 className="h2-titles">Contact</h2>
            <p>{cvInformation.phoneNumber || "Phone Number"}</p>
            <p>{cvInformation.email || "Email"}</p>
            <p>{cvInformation.address || "Address"}</p>
          </div>
          {/* End of contact div */}
        </div>
        {/* End of left-container */}
        <div className="right-container">
          <div className="experince ">
            <h2 className="h2-titles">Work Experince</h2>
            {cvInformation.workExperince.map((work, index) => (
              <div className="container-style" key={index}>
                <p className="subtitle">{work.position}</p>
                <p>{work.company}</p>
                <p
                  style={{ color: cvInformation.bgColorThree }}
                  className="date-style"
                >
                  {work.startDate} - {work.endDate}
                </p>
                <div>
                  <p className="description-style">{work.description}</p>
                </div>
              </div>
            ))}
          </div>
          {/* End of experince div */}
          <div className="skill">
            <h2 className="h2-titles">Skills</h2>
            <ul className="skill-style">
              {cvInformation.skill.map((skill, index) => (
                <li key={index}>{skill}</li>
              ))}
            </ul>
          </div>
          {/* End of skill div */}
          <div className="hobbey-section">
            <h2 className="h2-titles">Hobbies</h2>
            <ul className="hobby-style">
              {cvInformation.hobbies.map((hobbey, index) => (
                <li key={index}>{hobbey}</li>
              ))}
            </ul>
          </div>
        </div>
        {/* End of right-container */}
      </div>
      {/* End of bottom div */}
    </div>
    // End of template-three-container div
  );
};

export default TemplateThree;
