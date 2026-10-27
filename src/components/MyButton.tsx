import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function MainButton() {
  return (
    <TouchableOpacity style={style.cont} onPress={() => console.log("pressed")}>
      <Text>MainButton</Text>
    </TouchableOpacity>
  );
}

const style = StyleSheet.create({
  cont: {
    height: 48,
    width: "10rem",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "blue",
    marginTop: 15,
  },
  titleText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffffff",
  },
});
