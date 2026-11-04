import { globalStyles } from "@/styles/global";
import { Link } from "expo-router";
import { ScrollView, Text } from "react-native";
import HomeHeader from "../components/HomeHeader";

export default function HomeScreen() {
  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>MacroZone</Text>
      <HomeHeader />
      <Link href="/expenses" style={{ fontSize: 18, color: "#007bff" }}>
        See My Expenses
      </Link>
      <Link href="/newExpense" style={{ fontSize: 18, color: "#007bff" }}>
        Add New Expense
      </Link>
    </ScrollView>
  );
}
