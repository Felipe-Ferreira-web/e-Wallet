import { Transaction } from "@/storage/transactions";
import { StyleSheet, View } from "react-native";
import MetricCard from "./MetricCard";

type TransactionGridProps = {
  transactions: Transaction[];
};

function getTotalForPeriod(
  transactions: Transaction[],
  date: Date,
  period: "month" | "day",
): number {
  const filteredTransactions = transactions.filter((transactions) => {
    const transactionDate = new Date(transactions.createdAt);

    if (period === "month") {
      return (
        transactionDate.getFullYear() === date.getFullYear() &&
        transactionDate.getMonth() === date.getMonth()
      );
    }

    return (
      transactionDate.getFullYear() === date.getFullYear() &&
      transactionDate.getMonth() === date.getMonth() &&
      transactionDate.getDate() === date.getDate()
    );
  });

  return filteredTransactions.reduce((totalValue, transaction) => {
    const total = totalValue + transaction.value;

    return total;
  }, 0);
}

export default function MetricGrid({ transactions }: TransactionGridProps) {
  return (
    <View style={styles.grid}>
      <MetricCard
        label="Spent this Month"
        value={`R$ ${getTotalForPeriod(transactions, new Date(), "month")}`}
        goal="R$2,000"
        color="#ff6b6b"
      />
      <MetricCard
        label="Spent Today"
        value={`R$ ${getTotalForPeriod(transactions, new Date(), "day")}`}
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
