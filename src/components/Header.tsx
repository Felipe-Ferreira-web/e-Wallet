import { Text, View } from "react-native";

export default function Header() {
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        backgroundColor: "lightgreen",
        width: "100%",
        maxHeight: "5%",
      }}
    >
      <Text
        style={{
          flex: 1,
          alignContent: "center",
        }}
      >
        Welcome to your E-Wallet!
      </Text>
    </View>
  );
}
