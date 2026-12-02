import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";
import { useCart } from "../context/CartContext";

export default function CartScreen() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const deliveryCharge = cart.length > 0 ? 40 : 0;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>🐟 Mimisal Fish Market</Text>
        <Text style={styles.subtitle}>Your Seafood Cart</Text>
      </View>

      <ScrollView>
        {cart.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Your cart is empty.</Text>
            <TouchableOpacity
              style={styles.shopButton}
              onPress={() => router.replace("/home")}
            >
              <Text style={styles.shopButtonText}>Continue Shopping</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {cart.map((item) => (
              <View key={item.id} style={styles.cartCard}>
                <Image
                  source={item.image}
                  style={styles.productImage}
                  resizeMode="cover"
                />

                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{item.name}</Text>
                  <Text style={styles.price}>
                    ₹{item.price.toLocaleString("en-IN")} / kg
                  </Text>

                  <View style={styles.quantityContainer}>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                    >
                      <Text style={styles.quantityText}>−</Text>
                    </TouchableOpacity>

                    <Text style={styles.quantity}>{item.quantity}</Text>

                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                    >
                      <Text style={styles.quantityText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <TouchableOpacity
                  onPress={() => removeFromCart(item.id)}
                  accessibilityLabel={`Remove ${item.name} from cart`}
                >
                  <Text style={styles.remove}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}

            <View style={styles.summary}>
              <Text style={styles.summaryTitle}>Order Summary</Text>

              <View style={styles.summaryRow}>
                <Text>Subtotal</Text>
                <Text>₹{cartTotal.toLocaleString("en-IN")}</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text>Delivery Charge</Text>
                <Text>₹{deliveryCharge.toLocaleString("en-IN")}</Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.summaryRow}>
                <Text style={styles.totalText}>Total</Text>
                <Text style={styles.totalPrice}>
                  ₹{(cartTotal + deliveryCharge).toLocaleString("en-IN")}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.checkoutButton}
                onPress={() => router.push("/checkout" as any)}
              >
                <Text style={styles.checkoutText}>
                  Proceed to Checkout →
                </Text>
              </TouchableOpacity>
            </View>
          </>
        )}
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

        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>🛒</Text>
          <Text style={styles.activeText}>Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/profile")}
          style={styles.navItem}
        >
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navText}>Profile</Text>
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
    padding: 20,
    paddingTop: 50,
  },

  logo: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
  },

  subtitle: {
    color: "#BAE6FD",
    marginTop: 5,
  },

  cartCard: {
    backgroundColor: "#FFFFFF",
    margin: 12,
    padding: 15,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    elevation: 3,
  },

  productImage: {
    width: 72,
    height: 72,
    borderRadius: 8,
    marginRight: 15,
  },

  productInfo: {
    flex: 1,
  },

  productName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0C4A6E",
  },

  price: {
    color: "#0284C7",
    marginTop: 5,
  },

  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  quantityButton: {
    backgroundColor: "#E0F2FE",
    width: 30,
    height: 30,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },

  quantityText: {
    color: "#075985",
    fontWeight: "bold",
    fontSize: 20,
  },

  quantity: {
    marginHorizontal: 15,
    fontWeight: "bold",
  },

  remove: {
    color: "#EF4444",
    fontSize: 18,
    padding: 5,
  },

  emptyState: {
    alignItems: "center",
    padding: 32,
  },

  emptyText: {
    color: "#0C4A6E",
    fontSize: 16,
    marginBottom: 16,
  },

  shopButton: {
    backgroundColor: "#075985",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 8,
  },

  shopButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  summary: {
    backgroundColor: "#FFFFFF",
    margin: 12,
    padding: 20,
    borderRadius: 15,
  },

  summaryTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0C4A6E",
    marginBottom: 15,
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 8,
  },

  divider: {
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
    marginVertical: 10,
  },

  totalText: {
    fontSize: 17,
    fontWeight: "bold",
  },

  totalPrice: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0284C7",
  },

  checkoutButton: {
    backgroundColor: "#FACC15",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },

  checkoutText: {
    fontWeight: "bold",
    color: "#082F49",
    fontSize: 16,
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