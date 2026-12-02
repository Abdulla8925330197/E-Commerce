
import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function ProductCard({ product, onPress }) {
  const price = Number(product?.price) || 0;
  const originalPrice = Number(product?.originalPrice) || price;

  const imageSource =
    typeof product?.image === "string"
      ? { uri: product.image }
      : product?.image;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image
        source={imageSource}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={2}>
          {product?.name || "Product"}
        </Text>

        <Text style={styles.rating}>
          ⭐ {product?.rating || "4.5"}
        </Text>

        <Text style={styles.price}>
          ₹{price.toLocaleString("en-IN")}
        </Text>

        {originalPrice > price && (
          <Text style={styles.originalPrice}>
            ₹{originalPrice.toLocaleString("en-IN")}
          </Text>
        )}

        <Text style={styles.delivery}>✓ Free Delivery</Text>

        <Text style={styles.viewProduct}>
          View Product →
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: "#EEEEEE",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  image: {
    width: "100%",
    height: 150,
    backgroundColor: "#F0F9FF",
    borderRadius: 8,
  },

  details: {
    marginTop: 10,
  },

  name: {
    fontSize: 15,
    fontWeight: "600",
    color: "#222222",
    minHeight: 38,
  },

  rating: {
    marginTop: 6,
    fontSize: 13,
    color: "#F59E0B",
  },

  price: {
    marginTop: 6,
    fontSize: 18,
    fontWeight: "bold",
    color: "#111111",
  },

  originalPrice: {
    fontSize: 13,
    color: "#888888",
    textDecorationLine: "line-through",
  },

  delivery: {
    marginTop: 5,
    fontSize: 12,
    color: "#16803C",
  },

  viewProduct: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: "600",
    color: "#2563EB",
  },
});
