/**
 * Mock API Utilities
 * 
 * Simulates REST API calls with static JSON data
 * Includes loading states and error handling
 */

export interface Order {
  id: string;
  orderNumber: string;
  customer: string;
  product: string;
  amount: number;
  status: "pending" | "completed" | "cancelled";
  date: string;
}

export interface UserData {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "active" | "inactive";
  joinDate: string;
}

// Mock data
const MOCK_ORDERS: Order[] = [
  {
    id: "1",
    orderNumber: "ORD-001",
    customer: "John Smith",
    product: "Product A",
    amount: 299.99,
    status: "completed",
    date: "2024-01-15",
  },
  {
    id: "2",
    orderNumber: "ORD-002",
    customer: "Sarah Johnson",
    product: "Product B",
    amount: 149.99,
    status: "pending",
    date: "2024-01-16",
  },
  {
    id: "3",
    orderNumber: "ORD-003",
    customer: "Mike Chen",
    product: "Product C",
    amount: 499.99,
    status: "completed",
    date: "2024-01-17",
  },
  {
    id: "4",
    orderNumber: "ORD-004",
    customer: "Emily Davis",
    product: "Product A",
    amount: 299.99,
    status: "cancelled",
    date: "2024-01-18",
  },
  {
    id: "5",
    orderNumber: "ORD-005",
    customer: "David Wilson",
    product: "Product B",
    amount: 149.99,
    status: "pending",
    date: "2024-01-19",
  },
  {
    id: "6",
    orderNumber: "ORD-006",
    customer: "Lisa Anderson",
    product: "Product D",
    amount: 399.99,
    status: "completed",
    date: "2024-01-20",
  },
  {
    id: "7",
    orderNumber: "ORD-007",
    customer: "Robert Brown",
    product: "Product C",
    amount: 499.99,
    status: "pending",
    date: "2024-01-21",
  },
  {
    id: "8",
    orderNumber: "ORD-008",
    customer: "Jennifer Lee",
    product: "Product A",
    amount: 299.99,
    status: "completed",
    date: "2024-01-22",
  },
];

const MOCK_USERS: UserData[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    role: "Administrator",
    status: "active",
    joinDate: "2023-01-15",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    role: "User",
    status: "active",
    joinDate: "2023-02-20",
  },
  {
    id: "3",
    name: "Bob Johnson",
    email: "bob@example.com",
    role: "User",
    status: "inactive",
    joinDate: "2023-03-10",
  },
  {
    id: "4",
    name: "Alice Williams",
    email: "alice@example.com",
    role: "Moderator",
    status: "active",
    joinDate: "2023-04-05",
  },
  {
    id: "5",
    name: "Charlie Brown",
    email: "charlie@example.com",
    role: "User",
    status: "active",
    joinDate: "2023-05-12",
  },
];

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchOrders(): Promise<Order[]> {
  await delay(800); // Simulate network delay
  return [...MOCK_ORDERS];
}

export async function fetchUsers(): Promise<UserData[]> {
  await delay(800);
  return [...MOCK_USERS];
}

export async function fetchOrderById(id: string): Promise<Order | null> {
  await delay(500);
  return MOCK_ORDERS.find((o) => o.id === id) || null;
}

export async function fetchUserById(id: string): Promise<UserData | null> {
  await delay(500);
  return MOCK_USERS.find((u) => u.id === id) || null;
}
