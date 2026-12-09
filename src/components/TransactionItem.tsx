import { deleteTransaction } from "@/storage/transactions";
import { colors } from "@/styles/global";
import * as Haptics from "expo-haptics";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type TransactionItemProps = {
  id: string;
  title: string;
  value: number;
  createdAt: string;
  onDelete: () => void;
};

export default function TransactionItem({
  id,
  title,
  value,
  createdAt,
  onDelete,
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
      <Text style={styles.name}>• {title}</Text>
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
});
