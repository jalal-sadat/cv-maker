import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
  Font,
} from "@react-pdf/renderer";

Font.register({
  family: "Roboto",
  src: "https://fonts.gstatic.com/s/roboto/v20/KFOmCnqEu92Fr1Me5Q.ttf",
});

const cvPDF_Two = StyleSheet.create({
  page: {
    height: "100%",
    flexDirection: "column",
  },
  headerContainer: {
    paddingRight: 20,
    paddingLeft: 35,
    height: 150,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    color: "#fff",
  },
  mainContent: {
    flex: 1,
    flexDirection: "column",
  },
  subHeader: {
    paddingLeft: 20,
    lineHeight: 1,
  },
  nameStyle: {
    fontSize: 18,
    fontWeight: 900,
    paddingBottom: 5,
  },
  infoStyle: {
    fontSize: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 25,
    marginLeft: 40,
    marginRight: 40,
    marginBottom: 10,
    color: "#fff",
  },
  par: {
    color: "#fff",
    lineHeight: 1.3,
    marginLeft: 40,
    marginRight: 40,
    textAlign: "justify",
    fontSize: 12,
  },
  workContainer: {
    marginLeft: 40,
    marginRight: 40,
    marginBottom: 20,
    color: "#fff",
    display: "flex",
    flexDirection: "row",
  },
  year_company: {
    flex: 2,
    alignSelf: "start",
  },
  position_description: {
    flex: 6,
    color: "#fff",
    marginLeft: 25,
  },
  workTitle: {
    fontWeight: "bold",
    fontSize: 14,
  },
  description: {
    fontSize: 12,
    lineHeight: 1.3,
    marginTop: 5,
  },
  year: {
    fontSize: 14,
  },

  listContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 5,
    marginRight: 5,
    marginBottom: 5,
    marginLeft: 5,
  },
  list: {
    color: "#fff",
    fontSize: 12,
    marginLeft: 40,
    marginBottom: 5,
    width: "23%",
  },
});

const CVPDFTemplateTwo = ({ data }) => {
  return (
    <Document>
      <Page size="A4" style={cvPDF_Two.page}>
        {/* Start of HeaderContainer */}
        <View
          style={[
            cvPDF_Two.headerContainer,
            { backgroundColor: data.bgColorTwo },
          ]}
        >
          {data.image && (
            <Image
              src={data.image}
              style={{
                width: 100,
                height: 100,
                borderRadius: 50,
              }}
            />
          )}
          <View style={cvPDF_Two.subHeader}>
            <Text style={cvPDF_Two.nameStyle}>{data.name || "Your Name"} </Text>
            <Text style={cvPDF_Two.infoStyle}>{data.email || "Email"}</Text>
            <Text style={cvPDF_Two.infoStyle}>
              {data.phoneNumber || "Phone Number"}
            </Text>
            <Text style={cvPDF_Two.infoStyle}>{data.address || "Address"}</Text>
          </View>
        </View>
        {/* End of headerContainer View */}

        <View
          style={[cvPDF_Two.mainContent, { backgroundColor: data.bgColorOne }]}
        >
          <Text style={[cvPDF_Two.title, { backgroundColor: data.bgColorTwo }]}>
            Profile
          </Text>
          <Text style={cvPDF_Two.par}>{data.profile}</Text>
          {/* Start of workExperience */}
          <Text style={[cvPDF_Two.title, { backgroundColor: data.bgColorTwo }]}>
            Work Experience
          </Text>
          {data.workExperince?.map((work, index) => (
            <View style={cvPDF_Two.workContainer} key={index}>
              <View style={cvPDF_Two.year_company}>
                <Text style={cvPDF_Two.year}>
                  {work.startDate} - {work.endDate}
                </Text>
                <Text style={cvPDF_Two.year}>{work.company}</Text>
              </View>
              <View style={cvPDF_Two.position_description}>
                <Text style={cvPDF_Two.workTitle}>{work.position}</Text>
                <Text style={cvPDF_Two.description}>{work.description}</Text>
              </View>
            </View>
          ))}
          {/* End of workExperience */}
          {/* Start of educations  */}
          <Text style={[cvPDF_Two.title, { backgroundColor: data.bgColorTwo }]}>
            Educations
          </Text>
          {data.educations?.map((edu, index) => (
            <View style={cvPDF_Two.workContainer} key={index}>
              <View style={cvPDF_Two.year_company}>
                <Text style={cvPDF_Two.year}>
                  {edu.startDate} - {edu.endDate}
                </Text>
                <Text style={cvPDF_Two.year}>{edu.university}</Text>
              </View>
              <View style={cvPDF_Two.position_description}>
                <Text style={cvPDF_Two.workTitle}>{edu.degree}</Text>
              </View>
            </View>
          ))}
          {/* End of educations */}
          {/* Start of skill */}
          <Text style={[cvPDF_Two.title, { backgroundColor: data.bgColorTwo }]}>
            Skill
          </Text>
          <View style={cvPDF_Two.listContainer}>
            {data.skill?.map((skill, index) => (
              <Text style={cvPDF_Two.list} key={index}>
                • {skill}
              </Text>
            ))}
          </View>
          {/* End of skill */}
          {/* Start of language */}
          <Text style={[cvPDF_Two.title, { backgroundColor: data.bgColorTwo }]}>
            Language
          </Text>
          <View style={cvPDF_Two.listContainer}>
            {data.language?.map((lang, index) => (
              <Text style={cvPDF_Two.list} key={index}>
                • {lang}
              </Text>
            ))}
          </View>
          {/* End of language */}
          {/* Start of hobbey */}
          <Text style={[cvPDF_Two.title, { backgroundColor: data.bgColorTwo }]}>
            Hobbeis
          </Text>
          <View style={cvPDF_Two.listContainer}>
            {data.hobbies?.map((hobby, index) => (
              <Text style={cvPDF_Two.list} key={index}>
                • {hobby}
              </Text>
            ))}
          </View>
          {/* End of hobbey */}
        </View>
      </Page>
    </Document>
  );
};

export default CVPDFTemplateTwo;
