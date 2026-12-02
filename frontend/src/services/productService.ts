import type { ImageSourcePropType } from "react-native";
import { apiRequest } from "./api";

type ApiProduct = {
  id: string;
  name: string;
  category: string;
  price: number;
  description?: string | null;
  image_url?: string | null;
  image?: string | null;
  rating?: number | null;
  available?: boolean;
  originalPrice?: number;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: ImageSourcePropType;
  rating: number;
  available: boolean;
  originalPrice?: number;
};

const fallbackImages: {
  keywords: string[];
  image: ImageSourcePropType;
}[] = [
  {
    keywords: ["prawn", "shrimp"],
    image: require("../../assets/expo.icon/Assets/picture/prawn.jpg"),
  },
  {
    keywords: ["crab"],
    image: require("../../assets/expo.icon/Assets/picture/blue-crab.jpg"),
  },
  {
    keywords: ["squid"],
    image: require("../../assets/expo.icon/Assets/picture/squid.jpg"),
  },
  {
    keywords: ["moral"],
    image: require("../../assets/expo.icon/Assets/picture/moral.jpg"),
  },
  {
    keywords: ["nagara"],
    image: require("../../assets/expo.icon/Assets/picture/nagara fish.jpg"),
  },
  {
    keywords: ["velameen"],
    image: require("../../assets/expo.icon/Assets/picture/velameen.jpg"),
  },
  {
    keywords: ["lobster"],
    image: require("../../assets/expo.icon/Assets/picture/lobster.jpg"),
  },
];

const defaultProductImage = require("../../assets/expo.icon/Assets/picture/sengani.jpg");

function getFallbackImage(product: ApiProduct): ImageSourcePropType {
  const searchableText = `${product.name} ${product.category}`.toLowerCase();
  const match = fallbackImages.find(({ keywords }) =>
    keywords.some((keyword) => searchableText.includes(keyword))
  );

  return match?.image || defaultProductImage;
}

function mapProduct(product: ApiProduct): Product {
  if (
    typeof product.id !== "string" ||
    typeof product.name !== "string" ||
    typeof product.category !== "string" ||
    !Number.isFinite(Number(product.price)) ||
    Number(product.price) <= 0
  ) {
    throw new Error("The products API returned an invalid product.");
  }

  const imageUrl = product.image_url || product.image;
  const image =
    typeof imageUrl === "string" && imageUrl.trim()
      ? { uri: imageUrl.trim() }
      : getFallbackImage(product);

  return {
    id: product.id,
    name: product.name,
    category: product.category,
    price: Number(product.price),
    description: product.description || "Fresh seafood, carefully selected for quality.",
    image,
    rating:
      product.rating != null && Number.isFinite(Number(product.rating))
      ? Number(product.rating)
      : 4.5,
    available: product.available !== false,
    originalPrice: product.originalPrice,
  };
}

type ProductsResponse = {
  products: ApiProduct[];
};

type ProductResponse = {
  product: ApiProduct;
};

type CategoriesResponse = {
  categories: string[];
};

export async function getProducts(): Promise<Product[]> {
  const response = await apiRequest<ProductsResponse>("/api/products/");

  if (!Array.isArray(response.products)) {
    throw new Error("The products API did not return a product list.");
  }

  return response.products
    .map(mapProduct)
    .filter((product) => product.available);
}

export async function getProductById(id: string): Promise<Product> {
  const response = await apiRequest<ProductResponse>(
    `/api/products/${encodeURIComponent(id)}`
  );

  if (!response.product) {
    throw new Error("The product API did not return a product.");
  }

  return mapProduct(response.product);
}

export async function getProductCategories(): Promise<string[]> {
  const response = await apiRequest<CategoriesResponse>(
    "/api/products/categories"
  );

  if (!Array.isArray(response.categories)) {
    throw new Error("The categories API did not return a category list.");
  }

  return response.categories.filter(
    (category): category is string =>
      typeof category === "string" && category.trim().length > 0
  );
}
