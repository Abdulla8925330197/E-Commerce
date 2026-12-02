
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  getOrderById,
  Order,
} from "../../services/orderService";

export default function OrderDetailsScreen() {
  const { orderId } = useLocalSearchParams<{
    orderId: string;
  }>();

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrder = async () => {
      try {
        if (!orderId) {
          throw new Error("Order ID is missing");
        }

        const token = await AsyncStorage.getItem("access_token");

        if (!token) {
          throw new Error("Please login first");
        }

        const result = await getOrderById(token, orderId);
        setOrder(result);
      } catch (error: any) {
        Alert.alert(
          "Error",
          error.message || "Unable to load order"
        );
      } finally {
        setLoading(false);
      }
    };

    loadOrder();
  }, [orderId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#087EAB" />
        <Text style={styles.loadingText}>Loading order...</Text>
      </View>
    );
  }

  if (!order) {
    return (
      <View style={styles.center}>
        <Text>Order details not available.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Order Details</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Order ID</Text>
        <Text style={styles.value}>{order.id}</Text>

        <Text style={styles.label}>Order Status</Text>
        <Text style={styles.status}>{order.status}</Text>

        <Text style={styles.label}>Payment Method</Text>
        <Text style={styles.value}>{order.payment_method}</Text>

        <Text style={styles.label}>Payment Status</Text>
        <Text style={styles.value}>{order.payment_status}</Text>
      </View>

      <Text style={styles.sectionTitle}>Ordered Items</Text>

      {order.items.map((item: Order["items"][number], index: number) => (
        <View key={`${item.product_id}-${index}`} style={styles.itemCard}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemText}>
            ₹{item.price} × {item.quantity}
          </Text>
          <Text style={styles.itemTotal}>
            ₹{item.item_total}
          </Text>
        </View>
      ))}

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Price Summary</Text>

        <View style={styles.priceRow}>
          <Text>Subtotal</Text>
          <Text>₹{order.subtotal}</Text>
        </View>

        <View style={styles.priceRow}>
          <Text>Delivery Charge</Text>
          <Text>₹{order.delivery_charge}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.priceRow}>
          <Text style={styles.grandTotal}>Total</Text>
          <Text style={styles.grandTotal}>₹{order.total}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Delivery Details</Text>

        <Text style={styles.label}>Address</Text>
        <Text style={styles.value}>{order.delivery_address}</Text>

        <Text style={styles.label}>Phone</Text>
        <Text style={styles.value}>{order.phone}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F8FA",
    padding: 18,
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#123B55",
    marginTop: 20,
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 13,
    marginBottom: 16,
  },
  label: {
    color: "#888",
    fontSize: 13,
    marginTop: 12,
  },
  value: {
    color: "#123B55",
    fontSize: 15,
    fontWeight: "600",
    marginTop: 5,
  },
  status: {
    color: "#D18A00",
    fontWeight: "bold",
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#123B55",
    marginBottom: 12,
  },
  itemCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#123B55",
  },
  itemText: {
    color: "#777",
    marginTop: 7,
  },
  itemTotal: {
    color: "#087EAB",
    fontWeight: "bold",
    marginTop: 8,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginTop: 15,
  },
  grandTotal: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#087EAB",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    color: "#777",
  },
});
