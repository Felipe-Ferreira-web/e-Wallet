import { StyleSheet, Text, View } from "react-native";

type ExpenseItemProps = {
  name: string;
  value: number;
  type: string;
  date: string;
};

export default function ExpenseItem({
  name,
  value,
  type,
  date,
}: ExpenseItemProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.infos}>
        R${value} • {type} • {date}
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
  infos: {
    fontSize: 13,
    color: "#a0a0b0",
    marginTop: 4,
  },
});
