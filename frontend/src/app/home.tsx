
import React, { useEffect, useRef, useState } from "react";

import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Animated,
  ActivityIndicator,
  useWindowDimensions,
} from "react-native";

import { router } from "expo-router";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productService";
import type { Product } from "../services/productService";

// Fixed category headings
const categoryTabs = ["All", "Fish", "Crab", "Prawn", "Squid"];

// Normalize backend category names
function normalizeCategory(category: string): string {
  const value = category.trim().toLowerCase();

  if (["fish", "fishes"].includes(value)) return "fish";
  if (["crab", "crabs"].includes(value)) return "crab";
  if (["prawn", "prawns", "shrimp", "shrimps"].includes(value)) {
    return "prawn";
  }
  if (["squid", "squids"].includes(value)) return "squid";

  return value;
}

// Animated dolphin
function SwimmingDolphin({
  top,
  duration,
  delay,
}: {
  top: number;
  duration: number;
  delay: number;
}) {
  const moveX = useRef(new Animated.Value(-100)).current;
  const moveY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const swim = Animated.loop(
      Animated.sequence([
        Animated.timing(moveX, {
          toValue: 2000,
          duration,
          delay,
          useNativeDriver: Platform.OS !== "web",
        }),
        Animated.timing(moveX, {
          toValue: -100,
          duration: 0,
          useNativeDriver: Platform.OS !== "web",
        }),
      ])
    );

    const jump = Animated.loop(
      Animated.sequence([
        Animated.timing(moveY, {
          toValue: -12,
          duration: 900,
          useNativeDriver: Platform.OS !== "web",
        }),
        Animated.timing(moveY, {
          toValue: 0,
          duration: 900,
          useNativeDriver: Platform.OS !== "web",
        }),
      ])
    );

    swim.start();
    jump.start();

    return () => {
      swim.stop();
      jump.stop();
    };
  }, [duration, delay, moveX, moveY]);

  return (
    <Animated.Text
      style={[
        styles.dolphin,
        {
          top,
          transform: [
            { translateX: moveX },
            { translateY: moveY },
          ],
        },
      ]}
    >
      🐬
    </Animated.Text>
  );
}

export default function HomeScreen() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState("");
  const [reloadProducts, setReloadProducts] = useState(0);

  const { width } = useWindowDimensions();

  // Two cards on mobile, four on larger screens
  const cardWidth = width >= 700 ? "24%" : "48%";

  // Load products from backend
  useEffect(() => {
    let active = true;

    async function loadProducts() {
      setLoadingProducts(true);
      setProductsError("");

      try {
        const loadedProducts = await getProducts();

        if (active) {
          setProducts(loadedProducts);
        }
      } catch (error) {
        if (active) {
          setProductsError(
            error instanceof Error
              ? error.message
              : "Unable to load products from the server."
          );
        }
      } finally {
        if (active) {
          setLoadingProducts(false);
        }
      }
    }

    void loadProducts();

    return () => {
      active = false;
    };
  }, [reloadProducts]);

  // Filter products by category and search
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      normalizeCategory(product.category) ===
        normalizeCategory(selectedCategory);

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase().trim());

    return matchesCategory && matchesSearch;
  });

  // Open product details
  const openProduct = (product: Product) => {
    router.push({
      pathname: "/products/[id]",
      params: {
        id: product.id,
      },
    });
  };

  return (
    <View style={styles.container}>

      {/* Ocean Background */}
      <View pointerEvents="none" style={styles.oceanBackground}>
        <View style={styles.oceanLight} />

        <Text style={styles.waveTop}>
          〰️ 〰️ 〰️ 〰️ 〰️
        </Text>

        <Text style={styles.waveBottom}>
          🌊 〰️ 🌊 〰️ 🌊
        </Text>

        <SwimmingDolphin top={180} duration={15000} delay={0} />
        <SwimmingDolphin top={350} duration={19000} delay={2500} />
        <SwimmingDolphin top={550} duration={17000} delay={4000} />

        <Text style={styles.bubbleOne}>○</Text>
        <Text style={styles.bubbleTwo}>○</Text>
        <Text style={styles.bubbleThree}>○</Text>
      </View>

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>
            🐟 Mimisal Fish Market
          </Text>

          <Text style={styles.tagline}>
            Fresh seafood delivered to your home
          </Text>
        </View>

        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => router.push("/cart" as any)}
        >
          <Text style={styles.cartText}>
            🛒 Cart
          </Text>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Search fish, prawns, crab, squid..."
          value={search}
          onChangeText={setSearch}
          placeholderTextColor="#64748B"
        />

        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch("")}>
            <Text style={styles.clearText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Main Scroll */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categorySection}
        >
          {categoryTabs.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category &&
                  styles.selectedCategory,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category &&
                    styles.selectedCategoryText,
                ]}
              >
                {category === "All" && "🐟 "}
                {category === "Fish" && "🐠 "}
                {category === "Crab" && "🦀 "}
                {category === "Prawn" && "🦐 "}
                {category === "Squid" && "🦑 "}

                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerSmall}>
            MIMISAL SEAFOOD
          </Text>

          <Text style={styles.bannerTitle}>
            Fresh From{"\n"}The Sea 🌊
          </Text>

          <Text style={styles.bannerSubtitle}>
            Fish • Crab • Prawns • Squid • Lobster
          </Text>

          <TouchableOpacity
            style={styles.bannerButton}
            onPress={() => {
              setSelectedCategory("All");
              setSearch("");
            }}
          >
            <Text style={styles.bannerButtonText}>
              Shop Seafood →
            </Text>
          </TouchableOpacity>
        </View>

        {/* Product Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>
              Today's Fresh Catch 🐬
            </Text>

            <Text style={styles.productCount}>
              {filteredProducts.length} Products
            </Text>
          </View>

          {loadingProducts ? (
            <View style={styles.productStatus}>
              <ActivityIndicator
                size="large"
                color="#075985"
              />

              <Text style={styles.statusText}>
                Loading fresh products...
              </Text>
            </View>
          ) : productsError ? (
            <View style={styles.productStatus}>
              <Text style={styles.errorText}>
                {productsError}
              </Text>

              <TouchableOpacity
                style={styles.retryButton}
                onPress={() =>
                  setReloadProducts((current) => current + 1)
                }
              >
                <Text style={styles.retryButtonText}>
                  Try Again
                </Text>
              </TouchableOpacity>
            </View>
          ) : filteredProducts.length === 0 ? (
            <Text style={styles.emptyText}>
              {products.length === 0
                ? "No products are available right now."
                : "No seafood products found."}
            </Text>
          ) : (
            <View style={styles.productGrid}>
              {filteredProducts.map((product) => (
                <View
                  key={product.id}
                  style={[
                    styles.productItem,
                    { width: cardWidth },
                  ]}
                >
                  <ProductCard
                    product={product}
                    onPress={() => openProduct(product)}
                  />
                </View>
              ))}
            </View>
          )}
        </View>

        <Text style={styles.bottomMessage}>
          🌊 Freshness from the ocean to your home 🐬
        </Text>

      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.replace("/home" as any)}
        >
          <Text style={styles.navIcon}>🏠</Text>
          <Text style={styles.activeNavText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/cart" as any)}
        >
          <Text style={styles.navIcon}>🛒</Text>
          <Text style={styles.navText}>Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push("/profile" as any)}
        >
          <Text style={styles.navIcon}>👤</Text>
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

// Styles
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#B3E5FC",
  },

  // Ocean Background
  oceanBackground: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "#B3E5FC",
    overflow: "hidden",
  },

  oceanLight: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "65%",
    backgroundColor: "#E0F7FA",
    opacity: 0.5,
  },

  dolphin: {
    position: "absolute",
    left: 0,
    fontSize: 35,
    opacity: 0.85,
  },

  waveTop: {
    position: "absolute",
    top: 120,
    left: 5,
    fontSize: 25,
    opacity: 0.3,
  },

  waveBottom: {
    position: "absolute",
    bottom: 100,
    right: 5,
    fontSize: 25,
    opacity: 0.3,
  },

  bubbleOne: {
    position: "absolute",
    top: 250,
    left: "15%",
    fontSize: 25,
    color: "#FFFFFF",
  },

  bubbleTwo: {
    position: "absolute",
    top: 400,
    right: "12%",
    fontSize: 18,
    color: "#FFFFFF",
  },

  bubbleThree: {
    position: "absolute",
    top: 550,
    left: "65%",
    fontSize: 22,
    color: "#FFFFFF",
  },

  // Header
  header: {
    backgroundColor: "#075985",
    paddingHorizontal: 15,
    paddingTop: Platform.OS === "web" ? 20 : 50,
    paddingBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  tagline: {
    color: "#BAE6FD",
    fontSize: 11,
    marginTop: 5,
  },

  cartButton: {
    backgroundColor: "#FACC15",
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 8,
  },

  cartText: {
    fontWeight: "bold",
    color: "#082F49",
  },

  // Search
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#BAE6FD",
  },

  searchIcon: {
    fontSize: 18,
  },

  searchInput: {
    flex: 1,
    padding: 13,
    color: "#111827",
  },

  clearText: {
    fontSize: 18,
    padding: 5,
    color: "#6B7280",
  },

  scrollContent: {
    paddingBottom: 20,
  },

  // Categories
  categorySection: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    flexGrow: 0,
  },

  categoryButton: {
    paddingHorizontal: 15,
    paddingVertical: 9,
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#BAE6FD",
  },

  selectedCategory: {
    backgroundColor: "#075985",
    borderColor: "#075985",
  },

  categoryText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#075985",
  },

  selectedCategoryText: {
    color: "#FFFFFF",
  },

  // Banner
  banner: {
    backgroundColor: "#0369A1",
    marginHorizontal: 12,
    borderRadius: 15,
    padding: 20,
    minHeight: 175,
    justifyContent: "center",
    overflow: "hidden",
  },

  bannerSmall: {
    color: "#FDE047",
    fontWeight: "bold",
    letterSpacing: 2,
  },

  bannerTitle: {
    color: "#FFFFFF",
    fontSize: 29,
    fontWeight: "bold",
    marginTop: 8,
  },

  bannerSubtitle: {
    color: "#E0F2FE",
    marginTop: 8,
  },

  bannerButton: {
    backgroundColor: "#FACC15",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginTop: 13,
  },

  bannerButtonText: {
    fontWeight: "bold",
    color: "#082F49",
  },

  // Product Grid
  section: {
    marginTop: 20,
    paddingHorizontal: 12,
  },

  sectionHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 13,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#075985",
  },

  productCount: {
    fontSize: 12,
    color: "#075985",
  },

  productGrid: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "stretch",
  },

  productItem: {
    marginBottom: 14,
  },

  productStatus: {
    alignItems: "center",
    paddingVertical: 28,
  },

  statusText: {
    marginTop: 10,
    color: "#075985",
  },

  errorText: {
    color: "#B91C1C",
    textAlign: "center",
  },

  retryButton: {
    marginTop: 12,
    backgroundColor: "#075985",
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },

  retryButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },

  emptyText: {
    textAlign: "center",
    padding: 30,
    color: "#075985",
  },

  bottomMessage: {
    textAlign: "center",
    color: "#075985",
    fontWeight: "600",
    marginTop: 15,
    marginBottom: 10,
  },

  // Bottom Navigation
  bottomNavigation: {
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderColor: "#BAE6FD",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
    paddingBottom: Platform.OS === "ios" ? 25 : 10,
  },

  navItem: {
    alignItems: "center",
    flex: 1,
  },

  navIcon: {
    fontSize: 21,
  },

  navText: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 3,
  },

  activeNavText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#0284C7",
    marginTop: 3,
  },

});
