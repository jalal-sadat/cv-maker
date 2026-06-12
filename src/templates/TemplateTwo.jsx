import "../templates/TemplateTwo.css";

const TemplateTwo = ({ cvInformation }) => {
  return (
    <div className="template-two-container">
      <div
        style={{ backgroundColor: cvInformation.bgColorTwo }}
        className="top-content"
      >
        <img src={cvInformation.image} alt="profile-image" />
        <div className="personal-information">
          <h2>{cvInformation.name || "Your Name"}</h2>
          <p>{cvInformation.position}</p>
          <div className="contact-information">
            <p>{cvInformation.email || "Email"}</p>
            <p>{cvInformation.phoneNumber || "Phone Number"}</p>
            <p>{cvInformation.address || "Address"}</p>
          </div>
        </div>
        {/* End of personal-information div */}
      </div>
      {/* End of top-content div */}
      <div
        style={{ backgroundColor: cvInformation.bgColorOne }}
        className="bottom-content"
      >
        <div className="profile">
          <h3 style={{ backgroundColor: cvInformation.bgColorTwo }}>
            About Me
          </h3>
          <p>{cvInformation.profile}</p>
        </div>
        {/* End of profile div */}
        <div className="work-experince">
          <h3 style={{ backgroundColor: cvInformation.bgColorTwo }}>
            Work Experince
          </h3>
          {cvInformation.workExperince.map((work, index) => (
            <div className="work-container" key={index}>
              <div className="work-year">
                <p>
                  {work.startDate} - {work.endDate}
                </p>
                <p>{work.company}</p>
              </div>
              <div className="work-title-descriptoin">
                <p className="title">{work.position}</p>
                <p>{work.description}</p>
              </div>
            </div>
          ))}
        </div>
        {/* End of work-experince div */}
        <div className="educations">
          <h3 style={{ backgroundColor: cvInformation.bgColorTwo }}>
            Educations
          </h3>
          {cvInformation.educations.map((edu, index) => (
            <div className="eductaion-container" key={index}>
              <div className="edu-year">
                <p>
                  {edu.startDate} - {edu.endDate}
                </p>
                <p>{edu.university}</p>
              </div>
              <div>
                <p className="title">{edu.degree}</p>
              </div>
            </div>
          ))}
        </div>
        {/* End of educations div */}
        <div className="skill">
          <h3 style={{ backgroundColor: cvInformation.bgColorTwo }}>Skills</h3>
          <ul className="list-style">
            {cvInformation.skill.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
        {/* End of skill div */}

        <div className="language">
          <h3 style={{ backgroundColor: cvInformation.bgColorTwo }}>
            Language
          </h3>
          <ul className="list-style">
            {cvInformation.language.map((lang, index) => (
              <li key={index}>{lang}</li>
            ))}
          </ul>
        </div>
        {/* End of language div */}
        <div className="hobby">
          <h3 style={{ backgroundColor: cvInformation.bgColorTwo }}>Hobbies</h3>
          <ul className="list-style">
            {cvInformation.hobbies.map((hobbey, index) => (
              <li key={index}>{hobbey}</li>
            ))}
          </ul>
        </div>
        {/* End of hobbies div */}
      </div>

      {/* End of bottom-content div */}
    </div>
    // End of template-two-container div
  );
};

export default TemplateTwo;
