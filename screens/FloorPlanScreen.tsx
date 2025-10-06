import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function FloorPlanScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Floor Plan & 3D Visualizer</Text>
      <Text style={styles.text}>
        Upload plan, drag/drop modules, and visualize in 2D/3D.
      </Text>
      <Button title="Go to Quotations" onPress={() => navigation.navigate("Quotations")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  text: { fontSize: 16, textAlign: "center", marginBottom: 20 },
});
