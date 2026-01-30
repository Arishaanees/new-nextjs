import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DashboardCards from "@/components/DashboardCards";
import RightPanel from "@/components/RightPanel";
import ChartsSection from "@/components/ChartsSection";

/**
 * Main Dashboard Page
 * 
 * This is the main dashboard layout that includes:
 * - Sidebar: Navigation menu on the left
 * - Header: Top navigation bar
 * - DashboardCards: Metric cards displaying key statistics
 * - ChartsSection: Charts and data visualizations
 * - RightPanel: Additional information panel on the right
 */
export default function Home() {
  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
      {/* Sidebar - Fixed left navigation */}
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
        {/* Header - Top navigation bar */}
        <Header />
        
        {/* Main Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {/* Dashboard Cards - Key metrics */}
          <DashboardCards />
          
          {/* Charts and Data Section */}
          <ChartsSection />
        </main>
      </div>
      
      {/* Right Panel - Additional information (hidden on smaller screens) */}
      <RightPanel />
    </div>
  );
}
