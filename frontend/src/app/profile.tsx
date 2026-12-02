import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
        <Text style={styles.headerSubtitle}>
          Mimisal Fish Market
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>👤</Text>
          </View>

          <Text style={styles.name}>Mohamed Abdulla</Text>

          <Text style={styles.email}>
            customer@example.com
          </Text>

          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editText}>
              ✏️ Edit Profile
            </Text>
          </TouchableOpacity>
        </View>

        {/* Menu */}
        <View style={styles.menuContainer}>
          <Text style={styles.menuHeading}>
            My Account
          </Text>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuIcon}>📦</Text>
            <Text style={styles.menuText}>My Orders</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuIcon}>📍</Text>
            <Text style={styles.menuText}>My Address</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuIcon}>💳</Text>
            <Text style={styles.menuText}>Payment Methods</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuIcon}>❤️</Text>
            <Text style={styles.menuText}>Wishlist</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Settings */}
        <View style={styles.menuContainer}>
          <Text style={styles.menuHeading}>
            Settings
          </Text>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuIcon}>🔔</Text>
            <Text style={styles.menuText}>Notifications</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuIcon}>❓</Text>
            <Text style={styles.menuText}>Help & Support</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuIcon}>ℹ️</Text>
            <Text style={styles.menuText}>About Us</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => router.replace("/login" as never)}
          >
            <Text style={styles.menuIcon}>🚪</Text>
            <Text style={styles.logoutText}>Logout</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>
          🐟 Mimisal Fish Market{"\n"}
          Freshness delivered to your doorstep
        </Text>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity
          onPress={() => router.replace("/home")}
          style={styles.navItem}
        >
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/cart")}
          style={styles.navItem}
        >
          <Text style={styles.navIcon}>🛒</Text>
          <Text style={styles.navText}>Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.activeText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0F9FF",
  },

  header: {
    backgroundColor: "#075985",
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  headerSubtitle: {
    color: "#BAE6FD",
    marginTop: 5,
  },

  profileCard: {
    backgroundColor: "#FFFFFF",
    margin: 15,
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
    elevation: 3,
  },

  avatar: {
    backgroundColor: "#E0F2FE",
    width: 85,
    height: 85,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    fontSize: 45,
  },

  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0C4A6E",
    marginTop: 15,
  },

  email: {
    color: "#64748B",
    marginTop: 5,
  },

  editButton: {
    backgroundColor: "#E0F2FE",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 15,
  },

  editText: {
    color: "#0369A1",
    fontWeight: "bold",
  },

  menuContainer: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 15,
    marginTop: 10,
    borderRadius: 15,
    padding: 10,
  },

  menuHeading: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#0C4A6E",
    padding: 10,
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },

  menuIcon: {
    fontSize: 20,
    marginRight: 15,
  },

  menuText: {
    flex: 1,
    color: "#334155",
    fontSize: 15,
  },

  logoutText: {
    flex: 1,
    color: "#EF4444",
    fontSize: 15,
  },

  arrow: {
    color: "#94A3B8",
    fontSize: 24,
  },

  footer: {
    textAlign: "center",
    color: "#64748B",
    marginVertical: 25,
    lineHeight: 22,
  },

  bottomNavigation: {
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 12,
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
  },

  navItem: {
    alignItems: "center",
    flex: 1,
  },

  navIcon: {
    fontSize: 22,
  },

  navText: {
    color: "#6B7280",
    fontSize: 12,
  },

  activeText: {
    color: "#0284C7",
    fontWeight: "bold",
    fontSize: 12,
  },
});