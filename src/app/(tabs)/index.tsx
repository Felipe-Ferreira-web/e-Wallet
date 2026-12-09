import HomeHeader from "@/components/HomeHeader";
import MetricGrid from "@/components/MetricGrid";
import RecentTransactions from "@/components/RecentTransactions";
import ReminderToggle from "@/components/ReminderToggle";
import { getTransactions, Transaction } from "@/storage/transactions";
import { globalStyles } from "@/styles/global";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, Text } from "react-native";

export default function HomeScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const loadTransactions = async () => {
    const data = await getTransactions();
    setTransactions(data);
    console.log("Loaded transactions:", data);
  };

  useFocusEffect(
    useCallback(() => {
      loadTransactions();
    }, []),
  );

  return (
    <ScrollView
      style={globalStyles.container}
      contentContainerStyle={{ paddingBottom: 70 }}
    >
      <Text style={globalStyles.title}>E-Wallet</Text>
      <HomeHeader />
      <MetricGrid transactions={transactions} />
      <ReminderToggle />
      <RecentTransactions
        transactions={transactions}
        onDelete={loadTransactions}
      />
    </ScrollView>
  );
}
