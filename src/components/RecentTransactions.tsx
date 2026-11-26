import { Transaction } from "@/storage/transactions";
import { globalStyles } from "@/styles/global";
import { Text, View } from "react-native";
import SpentItem from "./SpentItem";

type RecentTransactionsProps = {
  transactions: Transaction[];
};

export default function RecentTransactions({
  transactions,
}: RecentTransactionsProps) {
  return (
    <View style={{ marginTop: 30 }}>
      <Text style={globalStyles.sectionTitle}>Recent Transactions</Text>
      {transactions.length === 0 ? (
        <Text style={globalStyles.empty}>No transactions registered yet.</Text>
      ) : (
        transactions
          .slice(0, 5)
          .map((transaction) => (
            <SpentItem
              key={transaction.id}
              name={transaction.title}
              value={transaction.value}
            />
          ))
      )}
    </View>
  );
}
