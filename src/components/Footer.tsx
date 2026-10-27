import { Theme } from "@/components/theme/Theme";
import { StyleSheet, Text, View } from "react-native";

export default function Footer() {
  return (
    <View style={styles.footer_container}>
      <View style={styles.add_button}>
        <Text>New</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  footer_container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 1,
    maxHeight: 50,
    width: "100%",
    backgroundColor: Theme.colors.container_color,
  },
  add_button: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 15,
    backgroundColor: Theme.colors.primary,
    width: 50,
    height: 50,
    borderRadius: 30,
  },
});
