import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";

type Item = {
  id: string;
  name: string;
  price: number;
};

const mockItems: Item[] = [
  { id: "1", name: "Module A", price: 500 },
  { id: "2", name: "Module B", price: 800 },
];

export default function QuoteBuilderScreen() {
  const [items] = useState<Item[]>(mockItems);
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Auto Quote Builder</Text>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.item}>{item.name} - ₹{item.price}</Text>
        )}
      />
      <Text style={styles.total}>Total: ₹{total}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  item: { fontSize: 16, paddingVertical: 4 },
  total: { fontSize: 18, fontWeight: "bold", marginTop: 20 },
});
