import Header from "@/components/Header";
import MyButton from "@/components/MyButton";
import { Theme } from "@/components/theme/Theme";
import { FlatList, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const expenseData = [
    {
      id: 1,
      title: "Expense 1",
      isPaid: false,
    },
    {
      id: 2,
      title: "Expense 2",
      isPaid: false,
    },
    {
      id: 3,
      title: "Expense 3",
      isPaid: true,
    },
  ];

  return (
    <View style={styles.main_container}>
      <Header />
      <View style={styles.header}>
        <MyButton />
        <FlatList
          data={expenseData}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.list}>
              <Text>{item.title}</Text>
            </View>
          )}
        />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  main_container: {
    backgroundColor: Theme.colors.background,
    width: "100%",
    height: "100%",
  },
  header: {
    flex: 1,
    backgroundColor: Theme.colors.background,
    margin: 20,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  list: {
    minHeight: "100%",
  },
});
