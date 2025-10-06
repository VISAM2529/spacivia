/// screens/CartScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

/**
 * NOTE:
 * This component expects your navigator to have a screen named "Orders".
 * If your navigator uses a different name, change navigation.navigate("Orders") accordingly.
 */

type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

const initialCart: CartItem[] = [
  { id: "1", name: "Luxury Sofa", price: 19999, image: "https://picsum.photos/300/200?random=1", quantity: 1 },
  { id: "2", name: "Wooden Center Table", price: 8499, image: "https://picsum.photos/300/200?random=2", quantity: 1 },
  { id: "3", name: "Velvet Armchair", price: 9999, image: "https://picsum.photos/300/200?random=3", quantity: 2 },
];

export default function CartScreen({ navigation }: any) {
  const [cart, setCart] = useState<CartItem[]>(initialCart);

  const increaseQty = (id: string) =>
    setCart((prev) => prev.map((it) => (it.id === id ? { ...it, quantity: it.quantity + 1 } : it)));

  const decreaseQty = (id: string) =>
    setCart((prev) =>
      prev.map((it) => (it.id === id && it.quantity > 1 ? { ...it, quantity: it.quantity - 1 } : it))
    );

  const subtotal = cart.reduce((sum, it) => sum + it.price * it.quantity, 0);

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.cardBody}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>₹ {item.price.toLocaleString()}</Text>

        <View style={styles.qtyRow}>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => decreaseQty(item.id)}>
            <Ionicons name="remove-outline" size={18} color="#6b7280" />
          </TouchableOpacity>

          <Text style={styles.qtyText}>{item.quantity}</Text>

          <TouchableOpacity style={styles.qtyBtn} onPress={() => increaseQty(item.id)}>
            <Ionicons name="add-outline" size={18} color="#6b7280" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Cart</Text>
        <Ionicons name="bag-handle-outline" size={22} color="#a87f5a" />
      </View>

      <FlatList
        data={cart}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}
      />

      <View style={styles.checkoutBar}>
        <View>
          <Text style={styles.subLabel}>Subtotal</Text>
          <Text style={styles.subValue}>₹ {subtotal.toLocaleString()}</Text>
        </View>

        <TouchableOpacity
          style={styles.checkoutBtn}
          activeOpacity={0.85}
          onPress={() => navigation.navigate("OrderDetails")}
        >
          <Text style={styles.checkoutText}>Proceed to Checkout</Text>
          <Ionicons name="arrow-forward-outline" size={16} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ffffff" },

  header: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  headerTitle: { fontSize: 20, fontWeight: "600", color: "#111827" },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginVertical: 10,
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: "#f0f0f0",
  },
  image: { width: 88, height: 88, borderRadius: 10 },
  cardBody: { flex: 1, marginLeft: 12, justifyContent: "center" },
  name: { fontSize: 15, fontWeight: "600", color: "#111827" },
  price: { marginTop: 6, color: "#a87f5a", fontWeight: "700" },

  qtyRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  qtyBtn: {
    width: 34,
    height: 34,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e6e6e6",
    alignItems: "center",
    justifyContent: "center",
  },
  qtyText: { marginHorizontal: 12, fontSize: 15, fontWeight: "600", color: "#111827" },

  checkoutBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#fff",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  subLabel: { color: "#6b7280", fontSize: 13 },
  subValue: { fontSize: 16, fontWeight: "700", color: "#111827" },

  checkoutBtn: {
    backgroundColor: "#a87f5a",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  checkoutText: { color: "#fff", fontWeight: "700", marginRight: 8 },
});
