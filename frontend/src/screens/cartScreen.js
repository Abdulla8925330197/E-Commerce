import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function CartScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Shopping Cart</Text>

      <Text style={styles.empty}>
        Your cart is currently empty.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.buttonText}>Continue Shopping</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 25,
    fontWeight: "bold",
  },

  empty: {
    marginTop: 20,
    color: "#6B7280",
  },

  button: {
    backgroundColor: "#FF9900",
    padding: 15,
    borderRadius: 8,
    marginTop: 25,
  },

  buttonText: {
    fontWeight: "bold",
  },
});