import TemplateOne from "../templates/TemplateOne";
import TemplateTwo from "../templates/TemplateTwo";
import TemplateThree from "../templates/TemplateThree";
import DataInformation from "./DataInformation";
import { useState, useEffect } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import CVPDFTemplateOne from "../components/CVPDFTemplateOne";
import CVPDFTemplateTwo from "../components/CVPDFTemplateTwo";
import CVPFDTemplateThree from "../components/CVPFDTemplateThree";
import "../components/MainComponent.css";
import { DEFAULT_COLOR, COLOR_OPTIONS } from "../constant/colorOption";
import { lightenColor, darkenColor } from "../utils/colorUtils";
import { useCVData } from "../hooks/useCVData";
import template_01_Pic from "../assets/image/template-01.png";
import template_02_Pic from "../assets/image/template-02.png";
import template_03_Pic from "../assets/image/template-03.png";
const MainComponents = ({ check }) => {
  const pdfTemplate = [CVPDFTemplateOne, CVPDFTemplateTwo, CVPFDTemplateThree];
  const {
    // Data
    data,
    workExperince,
    educations,
    profile,
    image,
    skill,
    language,
    hobbies,

    // Basic handlers
    handleChange,
    handleUpload,
    handleProfileChange,

    // Language handlers
    addLanguage,
    handleLanguageChange,
    removeLanguage,

    // Skill handlers
    addSkill,
    removeSkill,
    handleSkillChange,

    // Hobby handlers
    addHobby,
    removeHobbies,
    handleHobbyChange,

    // Work handlers
    addWorkExperince,
    removeWorkExperince,
    handleWorkChange,

    // Education handlers
    addEducations,
    removeEducations,
    handleEducationChange,
  } = useCVData();
  const [cvOpen, setCvOpen] = useState(false);
  const [themeColor, setThemeColor] = useState(DEFAULT_COLOR);
  const [showColorPlates, setShowColorPlates] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeTemplate, setActiveTemplate] = useState(0);
  const [pdfKey, setPdfKey] = useState(0);

  // Use the useEffect hook for dowonloading the latest version of PDF:
  useEffect(() => {
    const timer = setTimeout(() => {
      setPdfKey((prev) => prev + 1);
    }, 300);
    return () => clearTimeout(timer);
  }, [
    data,
    profile,
    skill,
    language,
    hobbies,
    workExperince,
    educations,
    image,
    themeColor,
  ]);

  const templates = [
    {
      id: 0,
      label: template_01_Pic,
      content: (
        <TemplateOne
          cvInformation={{
            ...data,
            skill,
            language,
            hobbies,
            image,
            profile,
            workExperince,
            educations,
            bgColorOne: darkenColor(themeColor, 20),
            bgColorTwo: lightenColor(themeColor, 50),
          }}
        />
      ),
    },
    {
      id: 1,
      label: template_02_Pic,

      content: (
        <TemplateTwo
          cvInformation={{
            ...data,
            skill,
            language,
            hobbies,
            image,
            profile,
            workExperince,
            educations,
            bgColorOne: darkenColor(themeColor, 20),
            bgColorTwo: lightenColor(themeColor, 50),
          }}
        />
      ),
    },
    {
      id: 2,
      label: template_03_Pic,
      content: (
        <TemplateThree
          cvInformation={{
            ...data,
            skill,
            language,
            hobbies,
            image,
            profile,
            workExperince,
            educations,
            bgColorOne: darkenColor(themeColor, 20),
            bgColorTwo: lightenColor(themeColor, 50),
            bgColorThree: lightenColor(themeColor, 1),
          }}
        />
      ),
    },
  ];

  const handleTab = (temp) => {
    setActiveTemplate(temp);
    setOpen(true);
  };
  const handleBack = () => {
    setOpen(false);
  };

  const handleCvOpen = () => {
    setCvOpen(true);
  };
  const handleCvClose = () => {
    setCvOpen(false);
  };

  console.log(check);

  return (
    <>
      <div className="content-section">
        {!open && (
          <div>
            <h1>Build Your Professional Resume in Real Time</h1>
            <p>
              Edit your CV and see every change instantly with a live preview.
              Customize colors, switch between templates, and export a clean,
              job-ready PDF in seconds.
            </p>
            <ul>
              <li>Live Preview</li>
              <li>3 Professoinal Templates</li>
              <li>Color Customization (30+ themes)</li>
              <li>Export to PDF</li>
            </ul>
          </div>
        )}

        <div className="template-Picture-container">
          {!open &&
            templates.map((template) => (
              <img
                key={template.id}
                onClick={() => handleTab(template.id)}
                className="template-pic"
                src={template.label}
              />
            ))}
        </div>
      </div>
      {open && (
        <div className="two-part">
          <div className="left-panel">
            <button className="back-btn btn" onClick={handleBack}>
              ← Back to Templates
            </button>
            <button
              className="theme-btn btn"
              onClick={() => setShowColorPlates(!showColorPlates)}
            >
              {showColorPlates ? "Close Theme" : "Open Theme"}
            </button>
            {/* handle for preview of cv */}

            {check && (
              <button className="show-btn btn" onClick={() => handleCvOpen()}>
                show demo
              </button>
            )}

            <PDFDownloadLink
              key={pdfKey}
              document={(() => {
                const PDFTemplate = pdfTemplate[activeTemplate];
                return (
                  <PDFTemplate
                    data={{
                      ...data,
                      image,
                      profile,
                      skill,
                      language,
                      hobbies,
                      workExperince,
                      educations,
                      bgColorOne: darkenColor(themeColor, 20),
                      bgColorTwo: lightenColor(themeColor, 50),
                    }}
                  />
                );
              })()}
              fileName={`${data.name || "CV"}_Resume.pdf`}
            >
              {({ loading }) => (
                <button className="download-btn btn">
                  {loading ? "Generating PDF..." : " Download PDF"}
                </button>
              )}
            </PDFDownloadLink>

            {showColorPlates && (
              <div className="color-palette">
                <h3>Background Color</h3>
                <div className="color-options">
                  {COLOR_OPTIONS.map((color, index) => (
                    <button
                      key={index}
                      style={{
                        backgroundColor: color,
                        width: "20px",
                        height: "25px",
                        borderRadius: "50%",
                        marginRight: "5px",
                        cursor: "pointer",
                        border: "none",
                      }}
                      onClick={() => setThemeColor(color)}
                    />
                  ))}
                </div>
              </div>
            )}

            <DataInformation
              data={data}
              image={image}
              onChange={handleChange}
              onUpload={handleUpload}
              profile={profile}
              onProfileChange={handleProfileChange}
              // Pass Skill props
              skills={skill}
              onSkillChange={handleSkillChange}
              onAddSkill={addSkill}
              onRemoveSkill={removeSkill}
              // Pass Language props
              languages={language}
              onLanguageChange={handleLanguageChange}
              onAddLanguage={addLanguage}
              onRemoveLanguage={removeLanguage}
              // Pass Hobby prop
              hobbies={hobbies}
              onHobbiesChange={handleHobbyChange}
              onAddHobbies={addHobby}
              onRemoveHobbies={removeHobbies}
              // Pass Work Experince prop
              workExperince={workExperince}
              addWorkExperince={addWorkExperince}
              handleWorkChange={handleWorkChange}
              removeWorkExperince={removeWorkExperince}
              // Pass educations prop
              educations={educations}
              addEducations={addEducations}
              handleEducationChange={handleEducationChange}
              removeEducations={removeEducations}
            />
          </div>
          {check ? (
            cvOpen && (
              <div className="cv-handler">
                <p className="close-btn btn" onClick={() => handleCvClose()}>
                  Close
                </p>
                {templates[activeTemplate].content}
              </div>
            )
          ) : (
            <div className="right-panel">
              {templates[activeTemplate].content}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default MainComponents;
