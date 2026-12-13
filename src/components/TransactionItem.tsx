import { CATEGORY_STYLE } from "@/app/(tabs)/transactions";
import { deleteTransaction, TransactionCategory } from "@/storage/transactions";
import { colors } from "@/styles/global";
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type TransactionItemProps = {
  id: string;
  title: string;
  value: number;
  createdAt: string;
  onDelete: () => void;
  category: TransactionCategory;
};

export default function TransactionItem({
  id,
  title,
  value,
  createdAt,
  onDelete,
  category,
}: TransactionItemProps) {
  const handleLongPress = () => {
    Alert.alert(
      "Delete Transaction",
      `Are you sure you want to delete "${title}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await deleteTransaction(id);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            onDelete();
          },
        },
      ],
    );
  };

  return (
    <TouchableOpacity style={styles.container} onLongPress={handleLongPress}>
      <View style={styles.title_row}>
        <Text style={styles.name}>• {title}</Text>
        <View style={styles.category_line}>
          <Text style={styles.category}>{category}</Text>
          <Ionicons
            name={CATEGORY_STYLE[category].icon}
            color={CATEGORY_STYLE[category].color}
            size={16}
          />
        </View>
      </View>
      <View style={styles.infos}>
        <Text style={styles.info}> R$ {value}</Text>
        <Text style={styles.info}>
          {new Date(createdAt).toLocaleString("en-US")}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: 10,
    padding: 16,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  infos: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  info: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
  },
  title_row: {
    flex: 1,
    flexDirection: "row",
    gap: 2,
    justifyContent: "space-around",
  },
  category: {
    flex: 1,
    flexDirection: "row",
    textAlign: "end",
    fontSize: 13,
    color: colors.textSecondary,
  },
  category_line: {
    flex: 1,
    flexDirection: "row",
    marginTop: 4,
    alignItems: "center",
    gap: 12,
  },
});
