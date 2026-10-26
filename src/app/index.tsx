import Header from "@/components/Header";
import MyButton from "@/components/MyButton";
import { FlatList, Text, View } from "react-native";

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
    <View
      style={{
        backgroundColor: "gray",
        width: "100%",
        height: "100%",
      }}
    >
      <Header />
      <View
        style={{
          flex: 1,
          backgroundColor: "#ffffff",
          margin: 20,
          borderRadius: 15,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <MyButton />
        <FlatList
          data={expenseData}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View
              style={{
                minHeight: "100%",
              }}
            >
              <Text>{item.title}</Text>
            </View>
          )}
        />
      </View>
    </View>
  );
}
