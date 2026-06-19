import { StatsPanel } from "./StatsPanel";
import { RecentActivity } from "./RecentActivity";
import styles from "./Dashboard.module.css";
import type { DashboardStats } from "../types/dashboard.types";
import { useEffect, useState } from "react";
import type { Ticket } from "../../tickets/types/ticket.types";

// http://localhost:4000/api/stats
// http://localhost:4000/api/stats/recent

export function Dashboard() {
  // 🔴 TODO:
  // 1. use "fetch" to get data from http://localhost:4000/api/stats and http://localhost:4000/api/stats/recent
  // 2. display the stats and recent activity data
  // 3. handle loading and error states
  // Bonus: extract the data fetching logic into dashboardApi.ts
  const [stats, setStats] = useState<DashboardStats>();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, isLoading] = useState<boolean>(false);
  const [error, setError] = useState<string|null>();

  useEffect(()=>{
    async function fetchData(){
      try {
        isLoading(true);
        setError("");
        const statsResponse = await fetch(`http://localhost:4000/api/stats`);
        const recentResponse = await fetch(
          `http://localhost:4000/api/stats/recent`,
        );
        if (!statsResponse.ok || !recentResponse.ok) {
          throw new Error("cannot fetch stats data");
        }
        const statsData = await statsResponse.json();
        const recentData = await recentResponse.json();

        setStats(statsData);
        setTickets(recentData.data);
      } catch (err) {
        setError("Failed to load Dashboard");
      } finally {
        isLoading(false);
      }
    };
    fetchData();
  },[]);
  if (loading) return (<div>Loading...</div>);
  if (error) return (<div>{error}</div>);
  if(!stats) return (<div>No stats found</div>)



  return (
    <div className={styles.dashboard}>
      <h1>Dashboard</h1>
      <StatsPanel stats={stats}/>
      <RecentActivity tickets={tickets}/>
    </div>
  );
}
