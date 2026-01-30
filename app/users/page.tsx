"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DataTable, { TableColumn } from "@/components/DataTable";
import SlideInPanel from "@/components/SlideInPanel";
import ProtectedRoute from "@/components/ProtectedRoute";
import { fetchUsers, UserData } from "@/lib/api";
import { Loader2, AlertCircle } from "lucide-react";

export default function UsersPage() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchUsers();
      setUsers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const handleRowClick = (user: UserData) => {
    setSelectedUser(user);
    setIsPanelOpen(true);
  };

  const columns: TableColumn<UserData>[] = [
    { key: "name", header: "Name" },
    { key: "email", header: "Email" },
    { key: "role", header: "Role" },
    {
      key: "status",
      header: "Status",
      render: (user) => (
        <span
          className={`px-2 py-1 text-xs font-medium rounded ${
            user.status === "active"
              ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
              : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
          }`}
        >
          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
        </span>
      ),
    },
    { key: "joinDate", header: "Join Date" },
  ];

  const getExportData = (filteredData: UserData[]) => {
    const headers = ["Name", "Email", "Role", "Status", "Join Date"];
    const rows = filteredData.map((user) => [
      user.name,
      user.email,
      user.role,
      user.status,
      user.joinDate,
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
                Users
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Manage and view all users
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
                data={users}
                columns={columns}
                onRowClick={handleRowClick}
                searchable={true}
                filterable={true}
                exportable={true}
                searchPlaceholder="Search users..."
                getExportData={getExportData}
              />
            )}
          </main>
        </div>

        {/* Slide-in Panel */}
        <SlideInPanel
          isOpen={isPanelOpen}
          onClose={() => setIsPanelOpen(false)}
          title={selectedUser ? selectedUser.name : "User Details"}
        >
          {selectedUser && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                  User Information
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Name</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {selectedUser.name}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {selectedUser.email}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Role</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {selectedUser.role}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Status</p>
                    <span
                      className={`inline-block px-2 py-1 text-xs font-medium rounded mt-1 ${
                        selectedUser.status === "active"
                          ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                          : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                      }`}
                    >
                      {selectedUser.status.charAt(0).toUpperCase() +
                        selectedUser.status.slice(1)}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Join Date</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {selectedUser.joinDate}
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
