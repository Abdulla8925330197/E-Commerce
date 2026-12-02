import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function ProfileScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Account</Text>

      <View style={styles.card}>
        <Text style={styles.item}>👤 My Profile</Text>
        <Text style={styles.item}>📦 My Orders</Text>
        <Text style={styles.item}>❤️ Wishlist</Text>
        <Text style={styles.item}>📍 Addresses</Text>
        <Text style={styles.item}>⚙️ Settings</Text>
      </View>

      <TouchableOpacity
        style={styles.logout}
        onPress={() => navigation.replace("Login")}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    padding: 20,
  },

  title: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
  },

  item: {
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    fontSize: 16,
  },

  logout: {
    backgroundColor: "#DC2626",
    padding: 15,
    borderRadius: 8,
    marginTop: 25,
    alignItems: "center",
  },

  logoutText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});