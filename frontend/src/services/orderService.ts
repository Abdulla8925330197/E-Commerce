
import { API_BASE_URL } from "./api";

export interface OrderItem {
  product_id: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  item_total: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  subtotal: number;
  delivery_charge: number;
  total: number;
  delivery_address: string;
  phone: string;
  payment_method: string;
  payment_status: string;
  status: string;
  created_at: string;
}

export async function createOrder(
  token: string,
  delivery_address: string,
  phone: string
): Promise<Order> {
  const response = await fetch(`${API_BASE_URL}/api/orders/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      delivery_address,
      phone,
      payment_method: "COD",
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Unable to place order");
  }

  return data.order;
}

export async function getMyOrders(
  token: string
): Promise<Order[]> {
  const response = await fetch(  `${API_BASE_URL}/api/orders/`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Unable to load orders");
  }

  return data.orders || [];
}

export async function getOrderById(
  token: string,
  orderId: string
): Promise<Order> {
  const response = await fetch(
    `${API_BASE_URL}/api/orders/${orderId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Unable to load order");
  }

  return data.order;
}
