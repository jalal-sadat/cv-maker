import { useState } from "react";
import jalal from '../assets/image/jalalSadat.png';

export const useCVData = ()=>{
     const [data, setData] = useState({
    name: "",
    position: "",
    phoneNumber: "",
    email: "",
    address: "",
  });
   const [workExperince, setWorkExperince] = useState([
    {
      position: "",
      company: "",
      location: "",
      startDate: "",
      endDate: "",
      description: "",
    },
  ]);
  const [educations, setEducations] = useState([
      {
        university: "",
        degree: "",
        startDate: "",
        endDate: "",
      },
    ]);
    
      const [profile, setProfile] = useState("");
      const [image, setImage] = useState(jalal);
      const [skill, setSkill] = useState([""]);
      const [language, setLanguage] = useState([""]);
      const [hobbies, setHobbies] = useState([""]);
    
  const addSkill = () => setSkill([...skill, ""]);
  const addLanguage = () => setLanguage([...language, ""]);
  const addHobby = () => setHobbies([...hobbies, ""]);

  const addEducations = () => {
    setEducations([
      ...educations,
      {
        university: "",
        degree: "",
        startDate: "",
        endDate: "",
      },
    ]);
  };

  const addWorkExperince = () => {
    setWorkExperince([
      ...workExperince,
      {
        position: "",
        company: "",
        location: "",
        startDate: "",
        endDate: "",
        description: "",
      },
    ]);
  };

  const handleEducationChange = (index, field, value) => {
    const updated = [...educations];
    updated[index] = { ...updated[index], [field]: value };
    setEducations(updated);
  };

  const removeEducations = (index) => {
    setEducations(educations.filter((_, i) => i !== index));
  };

  const handleWorkChange = (index, field, value) => {
    const updated = [...workExperince];
    updated[index] = { ...updated[index], [field]: value };
    setWorkExperince(updated);
  };

  const removeWorkExperince = (index) => {
    setWorkExperince(workExperince.filter((_, i) => i !== index));
  };
  const handleSkillChange = (index, value) => {
    const updated = [...skill];
    updated[index] = value;
    setSkill(updated);
  };

  const handleLanguageChange = (index, value) => {
    const updated = [...language];
    updated[index] = value;
    setLanguage(updated);
  };

  const handleHobbyChange = (index, value) => {
    const updated = [...hobbies];
    updated[index] = value;
    setHobbies(updated);
  };

  const removeSkill = (index) =>
    setSkill(skill.filter((_, idx) => idx !== index));
  const removeLanguage = (index) =>
    setLanguage(language.filter((_, idx) => idx !== index));
  const removeHobbies = (index) =>
    setHobbies(hobbies.filter((_, idx) => idx !== index));

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const imageURL = URL.createObjectURL(file);
    setImage(imageURL);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };
  const handleProfileChange = (e) => {
    setProfile(e.target.value);
  };

  return{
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
  }

}