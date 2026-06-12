import "../components/DataInformation.css";

const DataInformation = ({
  data,
  profile,
  onChange,
  onProfileChange,
  onUpload,
  // Skill props
  skills,
  onSkillChange,
  onAddSkill,
  onRemoveSkill,
  //   Language props
  languages,
  onLanguageChange,
  onAddLanguage,
  onRemoveLanguage,
  // Hobby props
  hobbies,
  onHobbiesChange,
  onAddHobbies,
  onRemoveHobbies,
  // workExperince props
  workExperince,
  addWorkExperince,
  handleWorkChange,
  removeWorkExperince,
  // educations props
  educations,
  addEducations,
  handleEducationChange,
  removeEducations,
}) => {
  return (
    <div>
      <div className="information-container">
        <div className="personal-information">
          <h2>Personal Information</h2>
          <input
            id="file-style"
            type="file"
            accept="image/*"
            onChange={onUpload}
          />
          <input
            type="text"
            name="name"
            value={data.name}
            onChange={onChange}
            placeholder="Your Name"
          />
          <input
            type="text"
            name="position"
            value={data.position}
            onChange={onChange}
            placeholder="Job Position"
          />
        </div>
        {/* End of personal-information div */}

        <div className="contact">
          <h2>Contact</h2>
          <input
            type="text"
            name="phoneNumber"
            value={data.phoneNumber}
            onChange={onChange}
            placeholder="Phone Number"
          />{" "}
          <input
            type="text"
            name="email"
            value={data.email}
            onChange={onChange}
            placeholder="Email"
          />{" "}
          <input
            type="text"
            name="address"
            value={data.address}
            onChange={onChange}
            placeholder="Address"
          />
        </div>
        {/* End of contact div */}

        <div className="skill-section">
          <h2>Skills</h2>
          {skills.map((skill, index) => (
            <div className="skill-list" key={index}>
              <input
                type="text"
                value={skill}
                onChange={(e) => onSkillChange(index, e.target.value)}
                placeholder="Skill"
              />
              <button
                className="btn-style"
                onClick={() => onRemoveSkill(index)}
              >
                X
              </button>
            </div>
          ))}
          <button className="add-btn" onClick={onAddSkill}>
            + Add Skill
          </button>
        </div>
        {/* End of skill-section div */}

        <div className="languageSection">
          <h2>Languages</h2>
          {languages.map((lang, index) => (
            <div className="lang-list" key={index}>
              <input
                type="text"
                value={lang}
                onChange={(e) => onLanguageChange(index, e.target.value)}
                placeholder="Language"
              />
              <button
                className="btn-style"
                onClick={() => onRemoveLanguage(index)}
              >
                X
              </button>
            </div>
          ))}
          <button className="add-btn" onClick={onAddLanguage}>
            + Add Language
          </button>
        </div>
        {/* End of languageSection div */}
        <div className="hobbiesSection">
          <h2>Hobbies</h2>
          {hobbies.map((hobbey, index) => (
            <div className="hobbies-list" key={index}>
              <input
                type="text"
                value={hobbey}
                onChange={(e) => onHobbiesChange(index, e.target.value)}
                placeholder="Hobbey"
              />
              <button
                className="btn-style"
                onClick={() => onRemoveHobbies(index)}
              >
                X
              </button>
            </div>
          ))}
          <button className="add-btn" onClick={onAddHobbies}>
            + Add Hobbey
          </button>
        </div>
        {/* End of hobbiesSection div */}
        <div className="profile">
          <h2>Profile</h2>
          <textarea
            name=""
            name="profile"
            value={profile}
            onChange={onProfileChange}
            placeholder="Profile"
          ></textarea>
        </div>

        {/* End of profile div */}
        <div className="workExperince">
          <h2>Work Experince</h2>
          {workExperince.map((work, index) => (
            <div className="style" key={index}>
              <div className="wrap-position-x">
                <input
                  type="text"
                  placeholder="Position"
                  value={work.position}
                  onChange={(e) =>
                    handleWorkChange(index, "position", e.target.value)
                  }
                />
                <button
                  className="btn-style"
                  onClick={() => removeWorkExperince(index)}
                >
                  X
                </button>
              </div>
              <input
                type="text"
                placeholder="Company"
                value={work.company}
                onChange={(e) =>
                  handleWorkChange(index, "company", e.target.value)
                }
              />
              <div className="start-and-end-date">
                <input
                  type="text"
                  placeholder="Start Date"
                  value={work.startDate}
                  onChange={(e) =>
                    handleWorkChange(index, "startDate", e.target.value)
                  }
                />
                <input
                  type="text"
                  placeholder="End Date"
                  value={work.endDate}
                  onChange={(e) =>
                    handleWorkChange(index, "endDate", e.target.value)
                  }
                />
              </div>
              <textarea
                placeholder="Discription"
                value={work.description}
                onChange={(e) =>
                  handleWorkChange(index, "description", e.target.value)
                }
              ></textarea>
            </div>
          ))}
          <button className="add-btn" onClick={addWorkExperince}>
            + Add Work Experince
          </button>
        </div>
        {/* End of workExperince div */}
        <div className="educations-section">
          <h2>Educations</h2>
          {educations.map((education, index) => (
            <div className="style" key={index}>
              <div className="wrap-position-x">
                <input
                  type="text"
                  placeholder="Degree"
                  value={education.degree}
                  onChange={(e) =>
                    handleEducationChange(index, "degree", e.target.value)
                  }
                />
                <button
                  className="btn-style"
                  onClick={() => removeEducations(index)}
                >
                  X
                </button>
              </div>
              <input
                type="text"
                value={education.university}
                onChange={(e) =>
                  handleEducationChange(index, "university", e.target.value)
                }
                placeholder="University"
              />
              <div className="start-and-end-date padding-style">
                <input
                  type="text"
                  value={education.startDate}
                  onChange={(e) =>
                    handleEducationChange(index, "startDate", e.target.value)
                  }
                  placeholder="Start Date"
                />
                <input
                  type="text"
                  value={education.endDate}
                  onChange={(e) =>
                    handleEducationChange(index, "endDate", e.target.value)
                  }
                  placeholder="End Date"
                />
              </div>
            </div>
          ))}
          <button className="add-btn" onClick={addEducations}>
            + Add Educations
          </button>
        </div>
        {/* End of educations-section div */}
      </div>
      {/* End of information-container div*/}
    </div>
  );
};

export default DataInformation;
