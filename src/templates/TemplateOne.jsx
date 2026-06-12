import "../templates/TemplateOne.css";

const TemplateOne = ({ cvInformation }) => {
  return (
    <>
      <div className="container">
        <div
          style={{ backgroundColor: cvInformation.bgColorOne }}
          className="left"
        >
          <div className="image-name">
            {<img src={cvInformation.image} alt="Profile" />}
            <div className="info-field">
              <h2>{cvInformation.name || "Your Name"}</h2>
              <p>{cvInformation.position}</p>
            </div>
          </div>
          {/* End of image-name div */}
          <div className="personal-information">
            <h2>CONTACT</h2>
            <p>{cvInformation.phoneNumber || "Phone Number"}</p>
            <p>{cvInformation.email || "Email"}</p>
            <p>{cvInformation.address || "Address"}</p>
          </div>
          {/* End of personal-information div */}
          <div className="skills">
            <h2>SKILLS</h2>
            <ul>
              {cvInformation.skill.map(
                (skill, index) => skill && <li key={index}>{skill}</li>,
              )}
            </ul>
          </div>
          {/* End of skills div */}
          <div className="languages">
            <h2>LANGUAGES</h2>
            <ul>
              {cvInformation.language.map(
                (lang, index) => lang && <li key={index}>{lang}</li>,
              )}
            </ul>
          </div>
          {/* End of languages div */}
          <div className="hobbies">
            <h2>HOBBIES</h2>
            <ul>
              {cvInformation.hobbies.map(
                (hobbey, index) => hobbey && <li key={index}>{hobbey}</li>,
              )}
            </ul>
          </div>
          {/* End of hobbies div */}
        </div>
        {/* End of left div */}
        <div
          style={{ backgroundColor: cvInformation.bgColorTwo }}
          className="right"
        >
          <div className="profile">
            <h2>ABOUT ME</h2>
            <p>{cvInformation.profile}</p>
          </div>
          {/* End of profile div */}
          <div className="work-experince">
            <h2>WORK EXPERINCE</h2>
            {cvInformation.workExperince.map((work, index) => (
              <div key={index}>
                <p id="position">{work.position}</p>
                <div className="work-year">
                  <p>{work.company}</p>
                  <p>
                    {work.startDate} - {work.endDate}
                  </p>
                </div>
                <p>{work.description}</p>
              </div>
            ))}
          </div>
          {/* End of work-experince div */}
          <div className="educations">
            <h2>EDUCATIONS</h2>
            {cvInformation.educations.map((education, index) => (
              <div key={index}>
                <p id="position">{education.degree}</p>
                <div className="university-year">
                  <p>{education.university}</p>

                  <p>
                    {education.startDate} - {education.endDate}
                  </p>
                </div>
              </div>
            ))}
          </div>
          {/* End of Educations div */}
        </div>
        {/* End of right div */}
      </div>
      {/* End of container div */}
    </>
  );
};

export default TemplateOne;
