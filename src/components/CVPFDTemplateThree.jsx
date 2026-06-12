import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from "@react-pdf/renderer";

const cvThree = StyleSheet.create({
  page: {
    flexDirection: "column",
    height: "100%",
  },

  topContainer: {
    paddingLeft: 50,
    height: 150,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    color: "#fff",
  },
  bottomContainer: {
    flexDirection: "row",
    flex: 1,
  },
});

const CVPFDTemplateThree = ({ data }) => {
  return (
    <Document>
      <Page size={"A4"} style={cvThree.page}>
        {/* Start of topContainer View */}
        <View
          style={[cvThree.topContainer, { backgroundColor: data.bgColorOne }]}
        >
          <View>
            <Text style={{ fontWeight: "bold", fontSize: 22 }}>
              {data.name || "Your Name"}
            </Text>
            <Text
              style={{
                color: "#e98f09",
                paddingTop: 5,
                paddingLeft: 50,
                fontSize: 12,
              }}
            >
              {data.position}
            </Text>
          </View>
          {data.image && (
            <Image
              src={data.image}
              style={{
                width: 100,
                height: 100,
                borderRadius: 50,
                marginRight: 100,
                borderTop: "2px solid green",
              }}
            />
          )}
        </View>
        {/* End of topContainer View */}
        {/* Start of bottom View */}
        <View
          style={[
            cvThree.bottomContainer,
            { backgroundColor: data.bgColorTwo, paddingTop: 15 },
          ]}
        >
          {/* Start of Left Panel View */}
          <View style={{ paddingRight: 30, paddingLeft: 30, width: "50%" }}>
            {/* Start of Profile */}
            <Text
              style={{ fontWeight: "bold", fontSize: 16, paddingBottom: 5 }}
            >
              About Me
            </Text>
            {data.profile && (
              <Text
                style={{ textAlign: "justify", lineHeight: 1.4, fontSize: 12 }}
              >
                {data.profile}
              </Text>
            )}
            {/* End of Profile */}
            {/* Start of Education */}
            <Text
              style={{
                fontWeight: "bold",
                fontSize: 16,
                paddingTop: 10,
                paddingBottom: 8,
              }}
            >
              Educations
            </Text>
            {data.educations?.map((edu, index) => (
              <View style={{ paddingBottom: 10 }} key={index}>
                <Text style={{ fontSize: 12, fontWeight: "bold" }}>
                  {edu.university}
                </Text>
                <Text style={{ fontSize: 12 }}>
                  {edu.startDate} - {edu.endDate}
                </Text>
                <Text style={{ fontSize: 12 }}>{edu.degree}</Text>
              </View>
            ))}
            {/* End of Education */}
            {/* Start of Languages */}
            <Text
              style={{
                fontWeight: "bold",
                fontSize: 16,
                paddingTop: 10,
                paddingBottom: 8,
              }}
            >
              Languages
            </Text>
            {data.language?.map((lang, index) => (
              <View key={index}>
                <Text style={{ fontSize: 12 }}>• {lang}</Text>
              </View>
            ))}
            {/* End of Languages */}
            {/* Start of Contact */}
            <Text
              style={{
                fontWeight: "bold",
                fontSize: 16,
                paddingTop: 10,
                paddingBottom: 8,
              }}
            >
              Contact
            </Text>
            <Text style={{ paddingBottom: 3, fontSize: 12 }}>
              {data.phoneNumber}
            </Text>
            <Text style={{ paddingBottom: 3, fontSize: 12 }}>{data.email}</Text>
            <Text style={{ fontSize: 12 }}>{data.address}</Text>
            {/* End of Contact */}
          </View>
          {/* End of Left Panel View */}
          {/* Start of Right Panel View */}
          <View style={{ paddingRight: 30, paddingLeft: 60, width: "50%" }}>
            {/* Start of Work Experience */}
            <Text
              style={{ fontWeight: "bold", fontSize: 16, paddingBottom: 5 }}
            >
              Work Experience
            </Text>
            {data.workExperince?.map((work, index) => (
              <View style={{ paddingBottom: 10 }} key={index}>
                <Text
                  style={{ paddingTop: 10, fontSize: 12, fontWeight: "bold" }}
                >
                  {work.position}
                </Text>
                <Text style={{ fontSize: 12 }}>{work.company}</Text>
                <Text
                  style={{
                    lineHeight: 1.4,
                    textAlign: "justify",
                    paddingTop: 10,
                    fontSize: 12,
                  }}
                >
                  {work.description}
                </Text>
              </View>
            ))}
            {/* End of Work Expeience */}
            {/* Start of Skills */}
            <Text
              style={{
                fontWeight: "bold",
                fontSize: 16,
                paddingTop: 10,
                paddingBottom: 8,
              }}
            >
              Skills
            </Text>
            {data.skill?.map((skill, index) => (
              <View key={index}>
                <Text style={{ fontSize: 12 }}> • {skill}</Text>
              </View>
            ))}
            {/* End of Skills */}
            {/* Start of Hobbies */}
            <Text
              style={{
                fontWeight: "bold",
                fontSize: 16,
                paddingTop: 10,
                paddingBottom: 8,
              }}
            >
              Hobbies
            </Text>
            {data.hobbies?.map((hobby, index) => (
              <View key={index}>
                <Text style={{ fontSize: 12 }}> • {hobby}</Text>
              </View>
            ))}
            {/* End of Hobbies */}
          </View>
          {/* End of Right Panel View */}
        </View>
        {/* End of Bottom View */}
      </Page>
    </Document>
  );
};

export default CVPFDTemplateThree;
