"use client";

import { TrendingUp, Users, DollarSign, Activity } from "lucide-react";

/**
 * DashboardCards Component
 * 
 * Displays key metric cards in a grid layout:
 * - Total Revenue
 * - Active Users
 * - Total Sales
 * - Active Sessions
 * 
 * Each card shows:
 * - Icon
 * - Title
 * - Value
 * - Change percentage with trend indicator
 */
export default function DashboardCards() {
  // Dummy data for dashboard cards
  const cards = [
    {
      id: 1,
      title: "Total Revenue",
      value: "$45,231",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      color: "bg-blue-500",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      id: 2,
      title: "Active Users",
      value: "2,431",
      change: "+8.2%",
      trend: "up",
      icon: Users,
      color: "bg-green-500",
      bgColor: "bg-green-50 dark:bg-green-900/20",
    },
    {
      id: 3,
      title: "Total Sales",
      value: "1,234",
      change: "-3.1%",
      trend: "down",
      icon: Activity,
      color: "bg-purple-500",
      bgColor: "bg-purple-50 dark:bg-purple-900/20",
    },
    {
      id: 4,
      title: "Active Sessions",
      value: "5,678",
      change: "+15.3%",
      trend: "up",
      icon: TrendingUp,
      color: "bg-orange-500",
      bgColor: "bg-orange-50 dark:bg-orange-900/20",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card) => {
        const Icon = card.icon;
        const isPositive = card.trend === "up";

        return (
          <div
            key={card.id}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-center justify-between mb-4">
              {/* Icon */}
              <div className={`${card.bgColor} p-3 rounded-lg`}>
                <Icon className={`w-6 h-6 ${card.color.replace("bg-", "text-")}`} />
              </div>

              {/* Trend Indicator */}
              <div
                className={`flex items-center gap-1 text-sm font-medium ${
                  isPositive ? "text-green-600" : "text-red-600"
                }`}
              >
                {isPositive ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingUp className="w-4 h-4 rotate-180" />
                )}
                <span>{card.change}</span>
              </div>
            </div>

            {/* Value */}
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {card.value}
            </h3>

            {/* Title */}
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {card.title}
            </p>
          </div>
        );
      })}
    </div>
  );
}
