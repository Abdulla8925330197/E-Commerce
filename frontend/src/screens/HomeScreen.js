import React from "react";

import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";

import { products } from "../data/products";
import ProductCard from "../components/productCard";

export default function HomeScreen({ navigation }) {
  const categories = [
    "All",
    "Electronics",
    "Fashion",
    "Home",
    "Beauty",
    "Sports",
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>ShopZone</Text>

        <TouchableOpacity
          onPress={() => navigation.navigate("Cart")}
        >
          <Text style={styles.cart}>🛒 Cart</Text>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search for products..."
          style={styles.searchInput}
        />

        <TouchableOpacity style={styles.searchButton}>
          <Text style={styles.searchButtonText}>🔍</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryContainer}
        >
          {categories.map((category, index) => (
            <TouchableOpacity
              key={index}
              style={styles.category}
            >
              <Text style={styles.categoryText}>{category}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerTitle}>
            Mega Shopping Sale
          </Text>

          <Text style={styles.bannerSubtitle}>
            Up to 50% OFF
          </Text>

          <Text style={styles.bannerDescription}>
            Discover amazing deals on your favorite products
          </Text>

          <TouchableOpacity style={styles.bannerButton}>
            <Text style={styles.bannerButtonText}>
              Shop Now
            </Text>
          </TouchableOpacity>
        </View>

        {/* Products */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Best Deals for You
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                navigation={navigation}
              />
            ))}
          </ScrollView>
        </View>

        {/* Electronics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Electronics
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            {products
              .filter(
                (product) =>
                  product.category === "Electronics"
              )
              .map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  navigation={navigation}
                />
              ))}
          </ScrollView>
        </View>

        {/* Fashion */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Fashion & Accessories
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            {products
              .filter(
                (product) =>
                  product.category === "Fashion"
              )
              .map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  navigation={navigation}
                />
              ))}
          </ScrollView>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity>
          <Text style={styles.navItem}>🏠 Home</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.navItem}>🔍 Search</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate("Cart")}
        >
          <Text style={styles.navItem}>🛒 Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate("Profile")}
        >
          <Text style={styles.navItem}>👤 Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },

  header: {
    backgroundColor: "#131921",
    paddingHorizontal: 18,
    paddingTop: 45,
    paddingBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    color: "#FF9900",
    fontSize: 25,
    fontWeight: "bold",
  },

  cart: {
    color: "#FFFFFF",
    fontSize: 16,
  },

  searchContainer: {
    flexDirection: "row",
    padding: 12,
    backgroundColor: "#232F3E",
  },

  searchInput: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },

  searchButton: {
    backgroundColor: "#FF9900",
    padding: 12,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },

  searchButtonText: {
    fontSize: 18,
  },

  categoryContainer: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    paddingHorizontal: 8,
  },

  category: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    backgroundColor: "#F3F4F6",
    borderRadius: 20,
    marginRight: 8,
  },

  categoryText: {
    fontSize: 13,
    fontWeight: "600",
  },

  banner: {
    backgroundColor: "#232F3E",
    margin: 12,
    padding: 22,
    borderRadius: 12,
  },

  bannerTitle: {
    fontSize: 24,
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  bannerSubtitle: {
    color: "#FF9900",
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 8,
  },

  bannerDescription: {
    color: "#FFFFFF",
    marginTop: 8,
  },

  bannerButton: {
    backgroundColor: "#FF9900",
    padding: 12,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginTop: 15,
  },

  bannerButtonText: {
    fontWeight: "bold",
  },

  section: {
    marginTop: 15,
    paddingLeft: 12,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#222222",
  },

  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
  },

  navItem: {
    fontSize: 12,
    fontWeight: "600",
  },
});