import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

type Order = {
  id: string;
  title: string;
  date: string;
  status: string;
};

type Params = {
  OrderDetails: { order: Order },
  Cart :undefined;
};

export default function OrderDetailsScreen() {
  const route = useRoute<RouteProp<Params, "OrderDetails">>();
  const { order } = route.params;

  const cancelOrder = () => {
    Alert.alert("Cancel Order", "Are you sure you want to cancel this order?", [
      { text: "No" },
      { text: "Yes", onPress: () => Alert.alert("Order Cancelled") },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{order.title}</Text>
      <Text style={styles.meta}>Ordered on: {order.date}</Text>
      <Text style={styles.meta}>Status: {order.status}</Text>

      <TouchableOpacity style={styles.cancelBtn} onPress={cancelOrder}>
        <Ionicons name="close-circle-outline" size={20} color="#fff" />
        <Text style={styles.cancelText}>Cancel Order</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 18, fontWeight: "700", color: "#111827", marginBottom: 6 },
  meta: { fontSize: 14, color: "#6b7280", marginBottom: 4 },
  cancelBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "red",
    borderRadius: 12,
    padding: 12,
    marginTop: 20,
    justifyContent: "center",
  },
  cancelText: { color: "#fff", fontWeight: "600", marginLeft: 6 },
});
