import Footer from "@/components/Footer";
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
    <View style={styles.root}>
      <Header />
      <MyButton />
      <View style={styles.main_container}>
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
      <Footer />
    </View>
  );
}
const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: "center",
    backgroundColor: Theme.colors.background,
    width: "100%",
    height: "100%",
  },
  main_container: {
    flex: 1,
    backgroundColor: Theme.colors.container_color,
    width: "85%",
    marginVertical: 25,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  list: {
    minHeight: "100%",
  },
});
