import { Transaction } from "@/storage/transactions";
import { StyleSheet, View } from "react-native";
import MetricCard from "./MetricCard";

type TransactionGridProps = {
  transactions: Transaction[];
};

export default function MetricGrid({ transactions }: TransactionGridProps) {
  const totals = transactions.reduce(
    (acc, transaction) => ({
      value: acc.value + transaction.value,
    }),
    { value: 0 },
  );

  return (
    <View style={styles.grid}>
      <MetricCard
        label="Spent this Month"
        value={`R$ ${totals.value}`}
        goal="R$2,000"
        color="#ff6b6b"
      />
      <MetricCard
        label="Spent Today"
        value="R$ 0"
        goal="R$150"
        color="#4ecdc4"
      />
      <MetricCard
        label="Types of Buys"
        value="R$ 0"
        goal="R$250"
        color="#ffd93d"
      />
      <MetricCard label="Saved" value="R$ 0" goal="R$0" color="#6bcb77" />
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
