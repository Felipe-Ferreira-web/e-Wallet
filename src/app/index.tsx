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
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <FlatList
        data={expenseData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View>
            <Text>{item.title}</Text>
            <Text>{item.id}</Text>
          </View>
        )}
      />
    </View>
  );
}
