import { StyleSheet, View } from "react-native";
import MetricCard from "./MetricCard";

export default function MetricGrid() {
  return (
    <View style={styles.grid}>
      <MetricCard
        label="Expended this Month"
        value="R$0"
        goal="R$2,000"
        color="#ff6b6b"
      />
      <MetricCard
        label="Expended Today"
        value="R$0"
        goal="R$150"
        color="#4ecdc4"
      />
      <MetricCard
        label="Types of Buys"
        value="R$0"
        goal="R$250"
        color="#ffd93d"
      />
      <MetricCard label="Saved" value="R$0" goal="0" color="#6bcb77" />
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
});
