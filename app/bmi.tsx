import React from "react";
import {
  Alert,
  Image,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

export default function Bmi() {
  const [weight, setWeight] = React.useState("");
  const [height, setHeight] = React.useState("");
  const [result, setresult] = React.useState("0.00");
  const [resultText, setresultText] = React.useState("การแปลผล");

  // Reset
  const handleResetPress = () => {
    Keyboard.dismiss();
    setHeight("");
    setWeight("");
    setresult("");
    setresultText("");
  };
  // Cal
  const handleCalPress = () => {
    Keyboard.dismiss();

    if (weight.length == 0 || height.length == 0) {
      Alert.alert("คำเตือน", "กรุณาป้อนค่าน้ำหนักและส่วนสูงไม่เป็น 0");
      return;
    }
    if (weight == "0" || height == "0") {
      Alert.alert("คำเตือน", "กรุณาป้อนค่าน้ำหนักและส่วนสูงไม่เป็น 0");
      return;
    }

    let heightValue = parseFloat(height) / 100;
    let weightValue = parseFloat(weight);
    let bmiValue = weightValue / (heightValue * heightValue);
    setresult(bmiValue.toFixed(2));

    if (bmiValue < 18.5) {
      setresultText("ผอม");
    } else if (bmiValue < 23) {
      setresultText("ปกติ");
    } else if (bmiValue < 25) {
      setresultText("อ้วนเล็กน้อย");
    } else if (bmiValue < 30) {
      setresultText("อ้วนระดับ 1");
    } else {
      setresultText("อ้วนระดับ 2");
    }
  };

  return (
    <ScrollView>
      <TouchableWithoutFeedback>
        <View style={styles.container}>
          <Image
            source={require("../assets/images/bmi.png")}
            style={styles.imglogo}
          />
          <View style={styles.CardInput}>
            <Text style={styles.labelInput}> ป้อนน้ำหนัก</Text>
            <TextInput
              style={styles.textInput}
              keyboardType="numeric"
              value={weight}
              onChangeText={setWeight}
            />
            <View style={{ height: 20 }} />
            <Text style={styles.labelInput}> ป้อนส่วนสูง</Text>
            <TextInput
              style={styles.textInput}
              keyboardType="numeric"
              value={height}
              onChangeText={setHeight}
            />
            <View style={{ flexDirection: "row", marginTop: 30, gap: 12 }}>
              <TouchableOpacity
                style={styles.btnReset}
                onPress={handleResetPress}
              >
                <Text style={styles.textbtn}>รีเซ็ต</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.btnCalculate}
                onPress={handleCalPress}
              >
                <Text style={styles.textbtn}>คำนวณ</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.cardResult}>
            <Text
              style={{
                fontSize: 20,
                fontFamily: "Kanit_700Bold",
                color: "#ffffff",
              }}
            >
              BMI
            </Text>
            <Text
              style={{
                fontSize: 40,
                fontFamily: "Kanit_700Bold",
                color: "#ff0707",
              }}
            >
              0.00
            </Text>
            <Text
              style={{
                fontSize: 20,
                fontFamily: "Kanit_700Bold",
                color: "#ffffff",
              }}
            >
              ผล
            </Text>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  cardResult: {
    borderWidth: 1,
    width: "80%",
    marginTop: 50,
    alignItems: "center",
    backgroundColor: "#e665dfd2",
    borderRadius: 10,
    padding: 20,
  },
  textbtn: {
    fontFamily: "Kanit_400Regular",
    fontSize: 15,
    color: "#ffffff",
  },
  btnReset: {
    flex: 2,
    // borderWidth: 1,
    padding: 15,
    alignItems: "center",
    borderRadius: 8,
    backgroundColor: "#00ff00",
  },
  btnCalculate: {
    flex: 1,
    // borderWidth: 1,
    padding: 15,
    alignItems: "center",
    borderRadius: 8,
    backgroundColor: "#ff0000",
  },
  textInput: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#ffffff",
    padding: 10,
    borderRadius: 10,
  },
  labelInput: {
    fontFamily: "Kanit_400Regular",
    fontSize: 17,
    color: "white",
  },
  imglogo: { width: 120, height: 120, marginTop: 40 },
  container: {
    flex: 1,
    alignItems: "center",
  },
  CardInput: {
    backgroundColor: "#1a187c",
    width: "88%",
    padding: 20,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.2,
  },
});
