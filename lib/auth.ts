/**
 * Mock Authentication Utilities
 * 
 * Simple authentication system using localStorage
 * No backend required - for demo purposes only
 */

export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

// Mock user database
const MOCK_USERS: { email: string; password: string; user: User }[] = [
  {
    email: "admin@hms.com",
    password: "admin123",
    user: {
      id: "1",
      email: "admin@hms.com",
      name: "John Doe",
      role: "Administrator",
    },
  },
  {
    email: "user@hms.com",
    password: "user123",
    user: {
      id: "2",
      email: "user@hms.com",
      name: "Jane Smith",
      role: "User",
    },
  },
];

export function login(email: string, password: string): Promise<User> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const found = MOCK_USERS.find(
        (u) => u.email === email && u.password === password
      );
      if (found) {
        // Store in localStorage
        if (typeof window !== "undefined") {
          localStorage.setItem("auth_user", JSON.stringify(found.user));
          localStorage.setItem("auth_token", "mock_token_" + Date.now());
        }
        resolve(found.user);
      } else {
        reject(new Error("Invalid email or password"));
      }
    }, 500); // Simulate API delay
  });
}

export function logout(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("auth_user");
    localStorage.removeItem("auth_token");
  }
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null;
  const userStr = localStorage.getItem("auth_user");
  if (!userStr) return null;
  try {
    return JSON.parse(userStr) as User;
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return !!localStorage.getItem("auth_token");
}
