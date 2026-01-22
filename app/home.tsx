import { Image, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* Card Profile */}
      <View style={styles.card}>
        {/* Avatar */}
        <Image
          source={require("../assets/images/logo.png")}
          style={styles.avatar}
        />

        {/* Name */}
        <Text style={styles.name}>Phạm Hoài Nam</Text>
        <Text style={styles.subtitle}>Sinh viên Công nghệ thông tin</Text>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Info */}
        <Text style={styles.info}>🏫 HCMUTE</Text>
        <Text style={styles.info}>💻 Ngành: Công nghệ thông tin</Text>
        <Text style={styles.info}>✨ Sở thích: Code & sáng tạo</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EAF2F8",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: "85%",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",

    // Shadow Android
    elevation: 5,

    // Shadow iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },

  name: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2C3E50",
  },

  subtitle: {
    fontSize: 16,
    color: "#7F8C8D",
    marginBottom: 15,
  },

  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "#ECF0F1",
    marginVertical: 15,
  },

  info: {
    fontSize: 16,
    color: "#34495E",
    marginBottom: 8,
  },
});
