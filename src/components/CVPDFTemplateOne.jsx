import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
  Font,
} from "@react-pdf/renderer";

// // Register fonts (optional)
Font.register({
  family: "Roboto",
  src: "https://fonts.gstatic.com/s/roboto/v20/KFOmCnqEu92Fr1Me5Q.ttf",
});

const styles = StyleSheet.create({
  page: {
    flexDirection: "row",
    padding: 0,
  },
  leftPanel: {
    width: "35%",
    padding: 20,
    color: "white",
  },
  headerSection: {
    justifyContent: "center",
    alignItems: "center",
  },
  rightPanel: {
    width: "65%",
    padding: 20,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
    textAlign: "center",
  },
  position: {
    fontSize: 12,
    textAlign: "center",
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    paddingBottom: 3,
    marginTop: 15,
    marginBottom: 8,
  },
  text: {
    fontSize: 12,
    marginBottom: 5,
    lineHeight: 1.4,
  },
  skillItem: {
    fontSize: 12,
    marginBottom: 3,
  },
  workTitle: {
    fontSize: 13,
    fontWeight: "bold",
    marginTop: 10,
  },
  startAndEndDate: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});

const CVPDFTemplateOne = ({ data }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Left Panel */}
      <View style={[styles.leftPanel, { backgroundColor: data.bgColorOne }]}>
        <View style={styles.headerSection}>
          {data.image && (
            <Image
              src={data.image}
              style={{
                width: 100,
                height: 100,
                borderRadius: 50,
                marginBottom: 15,
              }}
            />
          )}

          <Text style={styles.name}>{data.name || "Your Name"}</Text>
          <Text style={styles.position}>{data.position}</Text>
        </View>
        <Text style={styles.sectionTitle}>CONTACT</Text>
        <Text style={styles.text}>{data.phoneNumber}</Text>
        <Text style={styles.text}>{data.email}</Text>
        <Text style={styles.text}>{data.address}</Text>

        <Text style={styles.sectionTitle}>SKILLS</Text>
        {data.skill?.map(
          (skill, i) =>
            skill && (
              <Text key={i} style={styles.skillItem}>
                • {skill}
              </Text>
            ),
        )}

        <Text style={styles.sectionTitle}>LANGUAGES</Text>
        {data.language?.map(
          (lang, i) =>
            lang && (
              <Text key={i} style={styles.text}>
                • {lang}
              </Text>
            ),
        )}

        <Text style={styles.sectionTitle}>HOBBIES</Text>
        {data.hobbies?.map(
          (hobby, i) =>
            hobby && (
              <Text key={i} style={styles.text}>
                • {hobby}
              </Text>
            ),
        )}
      </View>

      {/* Right Panel */}
      <View style={[styles.rightPanel, { backgroundColor: data.bgColorTwo }]}>
        <Text style={styles.sectionTitle}>ABOUT ME</Text>
        <Text style={styles.text}>{data.profile}</Text>

        <Text style={styles.sectionTitle}>WORK EXPERIENCE</Text>
        {data.workExperince?.map((work, i) => (
          <View key={i}>
            <Text style={styles.workTitle}>{work.position}</Text>
            <View style={styles.startAndEndDate}>
              <Text style={styles.text}>{work.company}</Text>
              <Text style={styles.text}>
                {work.startDate} - {work.endDate}
              </Text>
            </View>
            <Text style={styles.text}>{work.description}</Text>
          </View>
        ))}

        <Text style={styles.sectionTitle}>EDUCATION</Text>
        {data.educations?.map((edu, i) => (
          <View key={i}>
            <Text style={styles.workTitle}>{edu.degree}</Text>
            <View style={styles.startAndEndDate}>
              <Text style={styles.text}>{edu.university}</Text>

              <Text style={styles.text}>
                {edu.startDate} - {edu.endDate}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </Page>
  </Document>
);

export default CVPDFTemplateOne;
