import { StyleSheet, Text, View } from "react-native";

export default function Header() {
  return (
    <View style={styles.background}>
      <Text style={styles.font}>Welcome to your E-Wallet!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "lightblue",
    width: "100%",
    maxHeight: "4rem",
    marginBottom: 50,
  },
  font: {
    flex: 1,
    alignContent: "center",
    color: "#ffff",
  },
});
