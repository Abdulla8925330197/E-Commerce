
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";

export default function OrderSuccessScreen() {
  const { orderId } = useLocalSearchParams<{
    orderId: string;
  }>();

  return (
    <View style={styles.container}>
      <Text style={styles.successIcon}>✓</Text>

      <Text style={styles.title}>Order Placed!</Text>

      <Text style={styles.message}>
        Your order has been placed successfully.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Order ID</Text>
        <Text style={styles.orderId}>
          {orderId || "Not available"}
        </Text>

        <Text style={styles.label}>Payment Method</Text>
        <Text style={styles.value}>Cash on Delivery</Text>

        <Text style={styles.label}>Order Status</Text>
        <Text style={styles.pending}>Pending</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.replace("/my-order")}
      >
        <Text style={styles.buttonText}>View My Orders</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.replace("/")}
      >
        <Text style={styles.homeText}>Continue Shopping</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F8FA",
    justifyContent: "center",
    alignItems: "center",
    padding: 22,
  },
  successIcon: {
    fontSize: 55,
    color: "#fff",
    backgroundColor: "#159B65",
    width: 90,
    height: 90,
    textAlign: "center",
    textAlignVertical: "center",
    borderRadius: 50,
    overflow: "hidden",
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#123B55",
    marginTop: 20,
  },
  message: {
    color: "#777",
    fontSize: 15,
    marginTop: 10,
    textAlign: "center",
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 14,
    marginTop: 30,
  },
  label: {
    color: "#888",
    marginTop: 12,
    fontSize: 13,
  },
  orderId: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#123B55",
    marginTop: 5,
  },
  value: {
    fontSize: 15,
    color: "#123B55",
    marginTop: 5,
  },
  pending: {
    color: "#D18A00",
    fontWeight: "bold",
    marginTop: 5,
  },
  button: {
    backgroundColor: "#087EAB",
    width: "100%",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 30,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  homeText: {
    color: "#087EAB",
    marginTop: 20,
    fontWeight: "600",
  },
});
