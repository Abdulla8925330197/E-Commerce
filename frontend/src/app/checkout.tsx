
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { createOrder } from "../services/orderService";

export default function CheckoutScreen() {
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    if (address.trim().length < 5) {
      Alert.alert("Error", "Enter a valid delivery address");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      Alert.alert("Error", "Enter a valid 10-digit phone number");
      return;
    }

    try {
      setLoading(true);

      const token = await AsyncStorage.getItem("access_token");

      if (!token) {
        Alert.alert("Login Required", "Please login first");
        router.push("/login" as any);
        return;
      }

      const order = await createOrder(
        token,
        address.trim(),
        phone
      );

      router.replace({
        pathname: "/order-success" as any,
        params: { orderId: order.id },
      });
    } catch (error: any) {
      Alert.alert(
        "Order Failed",
        error.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Checkout</Text>
      <Text style={styles.subtitle}>
        Enter your delivery details
      </Text>

      <Text style={styles.label}>Delivery Address</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your full address"
        value={address}
        onChangeText={setAddress}
        multiline
      />

      <Text style={styles.label}>Phone Number</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter 10-digit phone number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="number-pad"
        maxLength={10}
      />

      <View style={styles.paymentBox}>
        <Text style={styles.paymentTitle}>Payment Method</Text>
        <Text style={styles.paymentText}>
          Cash on Delivery (COD)
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handlePlaceOrder}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Place Order</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F8FA",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#123B55",
    marginTop: 20,
  },
  subtitle: {
    fontSize: 15,
    color: "#777",
    marginTop: 5,
    marginBottom: 25,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#123B55",
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#DDE5EA",
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    minHeight: 50,
  },
  paymentBox: {
    backgroundColor: "#E8F4FA",
    padding: 18,
    borderRadius: 12,
    marginTop: 25,
  },
  paymentTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#123B55",
  },
  paymentText: {
    fontSize: 14,
    color: "#345",
    marginTop: 8,
  },
  button: {
    backgroundColor: "#087EAB",
    padding: 17,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 30,
    marginBottom: 40,
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },
});
