import { Theme } from "@/components/theme/Theme";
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
    backgroundColor: Theme.colors.header,
    width: "100%",
    maxHeight: "4rem",
  },
  font: {
    flex: 1,
    alignContent: "center",
    color: "#ffff",
  },
});
