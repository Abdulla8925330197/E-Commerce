import React from "react";

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";

export default function ProductDetailsScreen({ route, navigation }) {
  const { product } = route.params;

  const addToCart = () => {
    Alert.alert("Success", "Product added to cart!");
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Product Details</Text>
      </View>

      <Image
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.details}>
        <Text style={styles.name}>{product.name}</Text>

        <Text style={styles.rating}>
          ⭐ {product.rating} | Customer Reviews
        </Text>

        <Text style={styles.price}>
          ₹{product.price.toLocaleString("en-IN")}
        </Text>

        <Text style={styles.oldPrice}>
          MRP ₹{product.oldPrice.toLocaleString("en-IN")}
        </Text>

        <Text style={styles.discount}>
          You save ₹{product.oldPrice - product.price}
        </Text>

        <Text style={styles.delivery}>
          ✓ Free delivery available
        </Text>

        <Text style={styles.delivery}>
          ✓ Easy returns
        </Text>

        <Text style={styles.descriptionTitle}>
          Product Description
        </Text>

        <Text style={styles.description}>
          {product.name} is a quality product available at an
          affordable price. Shop now and enjoy a great shopping
          experience.
        </Text>

        <TouchableOpacity
          style={styles.addButton}
          onPress={addToCart}
        >
          <Text style={styles.buttonText}>Add to Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buyButton}
          onPress={() =>
            Alert.alert("Order", "Buy Now feature will be added later")
          }
        >
          <Text style={styles.buttonText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#131921",
  },

  back: {
    color: "#FFFFFF",
    fontSize: 16,
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 20,
  },

  image: {
    width: "100%",
    height: 320,
    backgroundColor: "#F9FAFB",
  },

  details: {
    padding: 20,
  },

  name: {
    fontSize: 23,
    fontWeight: "bold",
  },

  rating: {
    marginTop: 10,
    color: "#F59E0B",
  },

  price: {
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 15,
  },

  oldPrice: {
    color: "#6B7280",
    textDecorationLine: "line-through",
    marginTop: 5,
  },

  discount: {
    color: "#16A34A",
    fontWeight: "bold",
    marginTop: 5,
  },

  delivery: {
    marginTop: 12,
    color: "#16A34A",
  },

  descriptionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 25,
  },

  description: {
    color: "#4B5563",
    marginTop: 10,
    lineHeight: 22,
  },

  addButton: {
    backgroundColor: "#FF9900",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 25,
  },

  buyButton: {
    backgroundColor: "#FFD814",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    fontWeight: "bold",
    fontSize: 16,
  },
});