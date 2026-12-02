
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import {
  getMyOrders,
  Order,
} from "../services/orderService";

export default function MyOrdersScreen() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    try {
      const token = await AsyncStorage.getItem("access_token");

      if (!token) {
        Alert.alert("Login Required", "Please login first");
        router.push("/login" as any);
        return;
      }

      const result = await getMyOrders(token);
      setOrders(result);
    } catch (error: any) {
      Alert.alert("Error", error.message || "Unable to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#087EAB" />
        <Text style={styles.loadingText}>Loading orders...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Orders</Text>

      {orders.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyTitle}>No Orders Yet</Text>
          <Text style={styles.emptyText}>
            Your orders will appear here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 25 }}
          renderItem={({ item }: { item: Order }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                router.push({
                  pathname: "/order-details/[orderId]" as any,
                  params: { orderId: item.id },
                })
              }
            >
              <View style={styles.row}>
                <Text style={styles.orderId}>
                  Order #{item.id}
                </Text>
                <Text style={styles.status}>{item.status}</Text>
              </View>

              <Text style={styles.date}>
                {new Date(item.created_at).toLocaleDateString()}
              </Text>

              <Text style={styles.itemCount}>
                {item.items.length} item(s)
              </Text>

              <Text style={styles.total}>
                Total: ₹{item.total}
              </Text>

              <Text style={styles.viewDetails}>
                View Details →
              </Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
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
    marginBottom: 15,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderId: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#123B55",
    flex: 1,
  },
  status: {
    color: "#D18A00",
    fontWeight: "bold",
  },
  date: {
    color: "#888",
    marginTop: 10,
  },
  itemCount: {
    color: "#555",
    marginTop: 8,
  },
  total: {
    fontSize: 17,
    color: "#087EAB",
    fontWeight: "bold",
    marginTop: 12,
  },
  viewDetails: {
    color: "#087EAB",
    fontWeight: "600",
    marginTop: 12,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    color: "#777",
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#123B55",
  },
  emptyText: {
    color: "#777",
    marginTop: 8,
  },
});
