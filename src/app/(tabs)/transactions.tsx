import TransactionItem from "@/components/TransactionItem";
import {
  clearAllTransactions,
  getTransactions,
  Transaction,
} from "@/storage/transactions";
import { globalStyles } from "@/styles/global";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function TransactionScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const loadTransactions = async () => {
    const data = await getTransactions();
    setTransactions(data);
  };

  const handleClearAll = async () => {
    await clearAllTransactions();
    loadTransactions();
  };

  useFocusEffect(
    useCallback(() => {
      loadTransactions();
    }, []),
  );

  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>All Transactions</Text>
      <TouchableOpacity onPress={handleClearAll}>
        <Text style={styles.clearButton}>Clear All</Text>
      </TouchableOpacity>
      <View style={{ marginTop: 30 }}>
        {transactions.length === 0 ? (
          <Text style={globalStyles.empty}>No Transactions logged yet!</Text>
        ) : (
          transactions.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              id={transaction.id}
              title={transaction.title}
              value={transaction.value}
              createdAt={transaction.createdAt}
              onDelete={loadTransactions}
            />
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = {
  clearButton: {
    color: "red",
    fontSize: 16,
  },
};
