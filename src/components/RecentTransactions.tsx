import { globalStyles } from "@/styles/global";
import { Text, View } from "react-native";
import SpentItem from "./SpentItem";

export default function RecentTransactions() {
  return (
    <View style={{ marginTop: 30 }}>
      <Text style={globalStyles.sectionTitle}>Recent Transactions</Text>
      <SpentItem name="Transaction Name" value={20} date="Today" />
      <SpentItem name="Transaction Name" value={40} date="Today" />
      <SpentItem name="Transaction Name" value={60} date="Yesterday" />
    </View>
  );
}
