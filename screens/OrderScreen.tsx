import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";

// ✅ Define order type
type Order = {
  id: string;
  title: string;
  date: string;
  status: string;
};

// ✅ Define navigation types
type RootStackParamList = {
  OrderScreen: undefined;
  OrderDetails: { order: Order };
  CartScreen:undefined;
};

type OrderScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "OrderScreen"
>;

// ✅ Sample orders
const sampleOrders: Order[] = [
  { id: "1", title: "Luxury Sofa Set", date: "2025-09-20", status: "Delivered" },
  { id: "2", title: "Modern Dining Table", date: "2025-09-25", status: "Shipped" },
  { id: "3", title: "Wooden Coffee Table", date: "2025-10-01", status: "Processing" },
];

export default function OrderScreen() {
  const [search, setSearch] = useState("");
  const navigation = useNavigation<OrderScreenNavigationProp>();

  const filteredOrders = sampleOrders.filter((order) =>
    order.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* 🔍 Search + Filter Row */}
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color="#6b7280" />
          <TextInput
            placeholder="Search your orders"
            placeholderTextColor="#9ca3af"
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
          />
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          <Ionicons name="filter-outline" size={20} color="#fff" />
          <Text style={styles.filterText}>Filter</Text>
        </TouchableOpacity>
      </View>

      {/* 📦 Orders List */}
      <FlatList
        data={filteredOrders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingVertical: 8 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.orderCard}
            onPress={() => navigation.navigate("OrderDetails", { order: item })}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.orderTitle}>{item.title}</Text>
              <Text style={styles.orderMeta}>Ordered on {item.date}</Text>
              <Text style={[styles.orderStatus, getStatusStyle(item.status)]}>
                {item.status}
              </Text>
            </View>
            <Ionicons name="chevron-forward-outline" size={20} color="#9ca3af" />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

// ✅ Status color handler
function getStatusStyle(status: string) {
  switch (status) {
    case "Delivered":
      return { color: "green" };
    case "Shipped":
      return { color: "#a87f5a" };
    case "Processing":
      return { color: "orange" };
    default:
      return { color: "#6b7280" };
  }
}

// ✅ Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  searchRow: {
    flexDirection: "row",
    marginBottom: 16,
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f3f4f6",
    borderRadius: 12,
    paddingHorizontal: 10,
    height: 44,
  },
  searchInput: {
    flex: 1,
    marginLeft: 6,
    fontSize: 14,
    color: "#111827",
  },
  filterBtn: {
    flexDirection: "row",
    backgroundColor: "#a87f5a",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
    paddingHorizontal: 12,
    height: 44,
  },
  filterText: {
    color: "#fff",
    fontSize: 14,
    marginLeft: 4,
  },
  orderCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
  },
  orderTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },
  orderMeta: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 2,
  },
  orderStatus: {
    fontSize: 13,
    marginTop: 4,
    fontWeight: "500",
  },
});
