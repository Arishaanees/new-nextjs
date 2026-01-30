"use client";

import { Clock, Calendar, User, MessageSquare, MoreVertical } from "lucide-react";

/**
 * RightPanel Component
 * 
 * Right sidebar panel displaying:
 * - Recent Activity feed
 * - Upcoming Events
 * - Quick Actions
 * - Responsive design (hidden on mobile/tablet)
 */
export default function RightPanel() {
  // Dummy data for recent activity
  const recentActivity = [
    {
      id: 1,
      type: "user",
      action: "New user registered",
      user: "Sarah Johnson",
      time: "5 minutes ago",
      avatar: "SJ",
    },
    {
      id: 2,
      type: "message",
      action: "New message received",
      user: "Mike Chen",
      time: "15 minutes ago",
      avatar: "MC",
    },
    {
      id: 3,
      type: "calendar",
      action: "Meeting scheduled",
      user: "Team Meeting",
      time: "1 hour ago",
      avatar: "TM",
    },
    {
      id: 4,
      type: "user",
      action: "Profile updated",
      user: "Emily Davis",
      time: "2 hours ago",
      avatar: "ED",
    },
  ];

  // Dummy data for upcoming events
  const upcomingEvents = [
    {
      id: 1,
      title: "Team Standup",
      time: "10:00 AM",
      date: "Today",
      type: "meeting",
    },
    {
      id: 2,
      title: "Client Presentation",
      time: "2:00 PM",
      date: "Today",
      type: "presentation",
    },
    {
      id: 3,
      title: "Project Review",
      time: "11:00 AM",
      date: "Tomorrow",
      type: "review",
    },
  ];

  // Get icon based on activity type
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "user":
        return User;
      case "message":
        return MessageSquare;
      case "calendar":
        return Calendar;
      default:
        return Clock;
    }
  };

  return (
    <aside className="hidden xl:block w-80 bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 overflow-y-auto">
      <div className="p-6 space-y-6">
        {/* Recent Activity Section */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Activity
          </h2>
          <div className="space-y-4">
            {recentActivity.map((activity) => {
              const Icon = getActivityIcon(activity.type);

              return (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                    {activity.avatar}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className="w-4 h-4 text-gray-400" />
                      <p className="text-sm text-gray-900 dark:text-white">
                        {activity.action}
                      </p>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                      {activity.user}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      {activity.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Events Section */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Upcoming Events
          </h2>
          <div className="space-y-3">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                      {event.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <Clock className="w-3 h-3" />
                      <span>{event.time}</span>
                      <span>•</span>
                      <Calendar className="w-3 h-3" />
                      <span>{event.date}</span>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
                <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded">
                  {event.type}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Quick Stats
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                142
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Tasks Today
              </p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                89%
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                Completion
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
