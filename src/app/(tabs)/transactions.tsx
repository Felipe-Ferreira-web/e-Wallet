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

export const CATEGORY_STYLE = {
  Mercado: { color: "#4CAF50", icon: "cart-outline" },
  Saúde: { color: "#F44336", icon: "medkit-outline" },
  Transporte: { color: "#2196F3", icon: "car-outline" },
  Alimentação: { color: "#FF9800", icon: "fast-food-outline" },
} as const;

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
              category={transaction.category}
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
