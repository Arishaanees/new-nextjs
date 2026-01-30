"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DataTable, { TableColumn } from "@/components/DataTable";
import SlideInPanel from "@/components/SlideInPanel";
import ProtectedRoute from "@/components/ProtectedRoute";
import { fetchOrders, Order } from "@/lib/api";
import { Loader2, AlertCircle } from "lucide-react";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchOrders();
      setOrders(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const handleRowClick = (order: Order) => {
    setSelectedOrder(order);
    setIsPanelOpen(true);
  };

  const columns: TableColumn<Order>[] = [
    { key: "orderNumber", header: "Order #" },
    { key: "customer", header: "Customer" },
    { key: "product", header: "Product" },
    {
      key: "amount",
      header: "Amount",
      render: (order) => `$${order.amount.toFixed(2)}`,
    },
    {
      key: "status",
      header: "Status",
      render: (order) => (
        <span
          className={`px-2 py-1 text-xs font-medium rounded ${
            order.status === "completed"
              ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
              : order.status === "pending"
              ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300"
              : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
          }`}
        >
          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </span>
      ),
    },
    { key: "date", header: "Date" },
  ];

  const getExportData = (filteredData: Order[]) => {
    const headers = ["Order #", "Customer", "Product", "Amount", "Status", "Date"];
    const rows = filteredData.map((order) => [
      order.orderNumber,
      order.customer,
      order.product,
      order.amount.toFixed(2),
      order.status,
      order.date,
    ]);
    const csv = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
    ].join("\n");
    return csv;
  };

  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
        <Sidebar />
        
        <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
          <Header />
          
          <main className="flex-1 overflow-y-auto p-4 md:p-6">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Orders
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Manage and view all orders
              </p>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
              </div>
            ) : error ? (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
              </div>
            ) : (
              <DataTable
                data={orders}
                columns={columns}
                onRowClick={handleRowClick}
                searchable={true}
                filterable={true}
                exportable={true}
                searchPlaceholder="Search orders..."
                getExportData={getExportData}
              />
            )}
          </main>
        </div>

        {/* Slide-in Panel */}
        <SlideInPanel
          isOpen={isPanelOpen}
          onClose={() => setIsPanelOpen(false)}
          title={selectedOrder ? `Order ${selectedOrder.orderNumber}` : "Order Details"}
        >
          {selectedOrder && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                  Order Information
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Order Number</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {selectedOrder.orderNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Customer</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {selectedOrder.customer}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Product</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {selectedOrder.product}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Amount</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      ${selectedOrder.amount.toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Status</p>
                    <span
                      className={`inline-block px-2 py-1 text-xs font-medium rounded mt-1 ${
                        selectedOrder.status === "completed"
                          ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                          : selectedOrder.status === "pending"
                          ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300"
                          : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                      }`}
                    >
                      {selectedOrder.status.charAt(0).toUpperCase() +
                        selectedOrder.status.slice(1)}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Date</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {selectedOrder.date}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </SlideInPanel>
      </div>
    </ProtectedRoute>
  );
}
