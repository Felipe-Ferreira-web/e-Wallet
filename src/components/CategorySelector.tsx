import { TransactionCategory } from "@/storage/transactions";
import { colors } from "@/styles/global";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type CategorySelectorProps = {
  selected: TransactionCategory | null;
  onSelect: (category: TransactionCategory | null) => void;
};

export default function CategorySelector({
  selected,
  onSelect,
}: CategorySelectorProps) {
  const handlePress = (category: TransactionCategory) => {
    onSelect(selected === category ? null : category);
  };

  return (
    <View style={styles.container}>
      <View style={styles.column}>
        <TouchableOpacity
          style={[
            styles.button,
            selected === "Mercado" && {
              backgroundColor: "#4CAF50",
              borderColor: "#4CAF50",
            },
          ]}
          onPress={() => handlePress("Mercado")}
        >
          <Ionicons
            name="cart-outline"
            size={18}
            color={selected === "Mercado" ? colors.text : "#4CAF50"}
          />
          <Text
            style={[styles.text, selected === "Mercado" && styles.textSelected]}
          >
            Mercado
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            selected === "Saúde" && {
              backgroundColor: "#F44336",
              borderColor: "#F44336",
            },
          ]}
          onPress={() => handlePress("Saúde")}
        >
          <Ionicons
            name="medkit-outline"
            size={18}
            color={selected === "Saúde" ? colors.text : "#F44336"}
          />
          <Text
            style={[styles.text, selected === "Saúde" && styles.textSelected]}
          >
            Saúde
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.column}>
        <TouchableOpacity
          style={[
            styles.button,
            selected === "Transporte" && {
              backgroundColor: "#2196F3",
              borderColor: "#2196F3",
            },
          ]}
          onPress={() => handlePress("Transporte")}
        >
          <Ionicons
            name="car-outline"
            size={18}
            color={selected === "Transporte" ? colors.text : "#2196F3"}
          />
          <Text
            style={[
              styles.text,
              selected === "Transporte" && styles.textSelected,
            ]}
          >
            Transporte
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            selected === "Alimentação" && {
              backgroundColor: "#FF9800",
              borderColor: "#FF9800",
            },
          ]}
          onPress={() => handlePress("Alimentação")}
        >
          <Ionicons
            name="fast-food-outline"
            size={18}
            color={selected === "Alimentação" ? colors.text : "#FF9800"}
          />
          <Text
            style={[
              styles.text,
              selected === "Alimentação" && styles.textSelected,
            ]}
          >
            Alimentação
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 10,
    marginVertical: 12,
  },
  column: {
    flex: 1,
    gap: 10,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.header,
    backgroundColor: colors.surface,
  },
  text: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textSecondary,
  },
  textSelected: {
    color: colors.text,
  },
});
