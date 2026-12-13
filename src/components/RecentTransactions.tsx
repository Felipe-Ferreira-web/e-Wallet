import { Transaction } from "@/storage/transactions";
import { StyleSheet, Text, View } from "react-native";
import TransactionItem from "./TransactionItem";

type RecentTransactionsProps = {
  transactions: Transaction[];
  onDelete: () => void;
};

export default function RecentTransactions({
  transactions,
  onDelete,
}: RecentTransactionsProps) {
  return (
    <View style={{ marginTop: 30 }}>
      <Text style={styles.sectionTitle}>Recent Transactions</Text>
      {transactions.length === 0 ? (
        <Text style={styles.empty}>No transactions registered yet.</Text>
      ) : (
        transactions
          .slice(0, 5)
          .map((transaction) => (
            <TransactionItem
              key={transaction.id}
              id={transaction.id}
              title={transaction.title}
              value={transaction.value}
              category={transaction.category}
              createdAt={transaction.createdAt}
              onDelete={onDelete}
            />
          ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: 16,
  },
  empty: {
    color: "#a0a0b0",
    fontSize: 14,
  },
});
