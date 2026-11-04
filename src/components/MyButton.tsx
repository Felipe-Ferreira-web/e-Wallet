import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function MainButton(props: any) {
  const router = useRouter();

  return (
    <TouchableOpacity onPress={() => props.click}>
      <View style={styles.cont}>
        <Text>{props.name}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cont: {
    height: 48,
    width: "10rem",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "blue",
    marginTop: 15,
  },
});
