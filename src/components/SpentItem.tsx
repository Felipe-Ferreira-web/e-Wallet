import { StyleSheet, Text, View } from "react-native";

type SpentItemProps = {
  name: string;
  value: number;
  date: string;
};

export default function SpentItem({ name, value, date }: SpentItemProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.info}>
        {value},{date}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#16213e",
    borderRadius: 10,
    padding: 16,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#ffffff",
  },
  info: {
    fontSize: 13,
    color: "#a0a0b0",
    marginTop: 4,
  },
});
