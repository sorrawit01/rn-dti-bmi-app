import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
export default function Index() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/bmi");
    }, 3000);
    return () => clearTimeout(timer);
  });

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/bmi.png")}
        style={{ width: 200, height: 300 }}
      />
      <Text style={[styles.appname, { fontSize: 40 }]}>BMI Calculator</Text>
      <Text style={[styles.appname, { fontSize: 30 }]}>คำนวณ Bmi</Text>
      <ActivityIndicator
        size="large"
        color="#ffffff"
        style={{ marginTop: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1a187c",
  },
  appname: {
    fontSize: 30,
    fontWeight: "bold",
  },
});
