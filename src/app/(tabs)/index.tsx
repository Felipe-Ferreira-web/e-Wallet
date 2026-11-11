import HomeHeader from "@/components/HomeHeader";
import MetricGrid from "@/components/MetricGrid";
import RecentTransactions from "@/components/RecentTransactions";
import { globalStyles } from "@/styles/global";
import { ScrollView, Text } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>E-Wallet</Text>
      <HomeHeader />
      <MetricGrid />
      <RecentTransactions />
    </ScrollView>
  );
}
