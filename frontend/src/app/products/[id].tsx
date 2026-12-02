import React, { useEffect, useState } from "react";
import { useCart } from "../../context/CartContext";

import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";

import { useLocalSearchParams, router } from "expo-router";
import { getProductById } from "../../services/productService";
import type { Product } from "../../services/productService";

export default function ProductDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [productResult, setProductResult] = useState<{
    id: string;
    retry: number;
    product?: Product;
    error?: string;
  } | null>(null);
  const [reloadProduct, setReloadProduct] = useState(0);

  useEffect(() => {
    if (typeof id !== "string") {
      return;
    }

    let active = true;

    getProductById(id)
      .then((loadedProduct) => {
        if (active) {
          setProductResult({
            id,
            retry: reloadProduct,
            product: loadedProduct,
          });
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setProductResult({
            id,
            retry: reloadProduct,
            error:
              error instanceof Error
                ? error.message
                : "Unable to load this product.",
          });
        }
      });

    return () => {
      active = false;
    };
  }, [id, reloadProduct]);

  const resultIsCurrent =
    typeof id === "string" &&
    productResult?.id === id &&
    productResult.retry === reloadProduct;
  const loading = typeof id === "string" && !resultIsCurrent;
  const product = resultIsCurrent
    ? productResult?.product || null
    : null;
  const loadError =
    typeof id !== "string"
      ? "A valid product ID was not provided."
      : resultIsCurrent
        ? productResult?.error || ""
        : "";

  if (loading) {
    return (
      <View style={styles.centeredState}>
        <ActivityIndicator size="large" color="#167A52" />
        <Text style={styles.stateText}>Loading product...</Text>
      </View>
    );
  }

  if (loadError || !product) {
    return (
      <View style={styles.centeredState}>
        <Text style={styles.notFound}>
          {loadError || "Product not found"}
        </Text>
        {loadError ? (
          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => setReloadProduct((current) => current + 1)}
          >
            <Text style={styles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>
        ) : null}
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>← Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const totalPrice = product.price * quantity;

  const handleAddToCart = () => {
    // Add product and selected quantity to cart context
    addToCart({ ...product }, quantity);

    Alert.alert(
      "Added to Cart",
      `${product.name} added successfully!`,
      [
        {
          text: "Continue Shopping",
          onPress: () => router.back(),
        },
        {
          text: "View Cart",
          onPress: () => router.push("/cart" as any),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.back}>← Back</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push("/cart" as any)}
          >
            <Text style={styles.cartIcon}>🛒 Cart</Text>
          </TouchableOpacity>
        </View>

        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Image
            source={product.image}
            style={styles.productImage}
            resizeMode="contain"
          />
        </View>

        {/* Product Details */}
        <View style={styles.details}>
          <Text style={styles.category}>
            {product.category}
          </Text>

          <Text style={styles.productName}>
            {product.name}
          </Text>

          <Text style={styles.rating}>
            ⭐ {product.rating} / 5.0
          </Text>

          <Text style={styles.price}>
            ₹{product.price.toLocaleString("en-IN")} / kg
          </Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>
            Product Description
          </Text>

          <Text style={styles.description}>
            {product.description}
          </Text>

          {/* Quantity */}
          <Text style={styles.sectionTitle}>
            Quantity
          </Text>

          <View style={styles.quantityContainer}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() =>
                setQuantity(Math.max(1, quantity - 1))
              }
            >
              <Text style={styles.quantityText}>−</Text>
            </TouchableOpacity>

            <Text style={styles.quantityValue}>
              {quantity} kg
            </Text>

            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => setQuantity(quantity + 1)}
            >
              <Text style={styles.quantityText}>+</Text>
            </TouchableOpacity>
          </View>

          {/* Total Price */}
          <View style={styles.totalContainer}>
            <Text style={styles.totalLabel}>
              Total Price
            </Text>

            <Text style={styles.totalPrice}>
              ₹{totalPrice.toLocaleString("en-IN")}
            </Text>
          </View>

          {/* Add to Cart */}
          <TouchableOpacity
            style={styles.addCartButton}
            onPress={handleAddToCart}
            disabled={!product.available}
          >
            <Text style={styles.addCartText}>
              {product.available ? "🛒 Add to Cart" : "Currently unavailable"}
            </Text>
          </TouchableOpacity>

          {/* Buy Now */}
          <TouchableOpacity
            style={styles.buyButton}
            onPress={() =>
              Alert.alert(
                "Buy Now",
                "Checkout will be implemented next."
              )
            }
          >
            <Text style={styles.buyText}>
              Buy Now
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  centeredState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#F8FAFC",
  },

  stateText: {
    marginTop: 12,
    color: "#64748B",
  },

  retryButton: {
    marginTop: 14,
    marginBottom: 10,
    backgroundColor: "#167A52",
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },

  retryButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },

  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  notFound: {
    fontSize: 20,
    textAlign: "center",
    marginTop: 100,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 18,
  },

  back: {
    fontSize: 16,
    fontWeight: "600",
    color: "#167A52",
  },

  cartIcon: {
    fontSize: 16,
    fontWeight: "600",
  },

  imageContainer: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 15,
    borderRadius: 20,
    height: 300,
    alignItems: "center",
    justifyContent: "center",
  },

  productImage: {
    width: "90%",
    height: "90%",
  },

  details: {
    padding: 20,
  },

  category: {
    color: "#167A52",
    fontSize: 14,
    fontWeight: "600",
  },

  productName: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#172033",
    marginTop: 8,
  },

  rating: {
    fontSize: 15,
    marginTop: 8,
    color: "#666",
  },

  price: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#167A52",
    marginTop: 12,
  },

  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 20,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#172033",
  },

  description: {
    fontSize: 15,
    lineHeight: 24,
    color: "#64748B",
    marginBottom: 25,
  },

  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },

  quantityButton: {
    width: 45,
    height: 45,
    borderRadius: 10,
    backgroundColor: "#E8F5EE",
    alignItems: "center",
    justifyContent: "center",
  },

  quantityText: {
    fontSize: 24,
    color: "#167A52",
    fontWeight: "bold",
  },

  quantityValue: {
    fontSize: 18,
    fontWeight: "600",
    marginHorizontal: 25,
  },

  totalContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  totalLabel: {
    fontSize: 18,
    fontWeight: "600",
  },

  totalPrice: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#167A52",
  },

  addCartButton: {
    backgroundColor: "#167A52",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },

  addCartText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },

  buyButton: {
    backgroundColor: "#F0FDF4",
    borderWidth: 1,
    borderColor: "#167A52",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 30,
  },

  buyText: {
    color: "#167A52",
    fontSize: 17,
    fontWeight: "bold",
  },
});