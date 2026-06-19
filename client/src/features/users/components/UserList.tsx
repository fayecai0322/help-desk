import type { UserRole } from "../types/user.types";
import styles from "./UserList.module.css";
import { useUsers } from "../hooks/useUser";
import { useState, useMemo } from "react";

export function UserList() {
  // 🔴 TODO:
  // 1. use controlled component
  // 2. Fetch users from http://localhost:4000/api/users (bonus: extract to userApi.ts)
  // 3. be able to filter by role and sort by name (asc/desc) using the select inputs
  // 4. Display loading/error states, show "No users found" when the list is empty,
  //    otherwise render a <tr> for each user using .map() — remember the key prop
  // 5. use useMemo hook to optimize the rendering performance
  // bonus: create a useUsers custom hook to encapsulate the fetching/filtering/sorting logic and state management
  const [roleFilter, setRoleFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const {users,loading, error} = useUsers();

  const filteredUsers = useMemo(()=>{
    return users.filter((user)=>{
      if (!roleFilter) return true;
      return user.role === roleFilter;
    })
    .sort((a,b)=>{
      if(sortOrder === "asc"){
        return a.displayName.localeCompare(b.displayName);
      }
      return b.displayName.localeCompare(a.displayName);
    })

  },[users,roleFilter,sortOrder])

  const formatDate = (dateString:string)=>{
    return new Date(dateString).toLocaleDateString();
  }

  // don't change, helper function to get the CSS class for the role badge
  const getRoleBadgeClass = (role: UserRole) => {
    if (role === "admin") return `${styles.roleBadge} ${styles.roleAdmin}`;
    if (role === "agent") return `${styles.roleBadge} ${styles.roleAgent}`;
    return `${styles.roleBadge} ${styles.roleViewer}`;
  };
  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Users</h1>
      </div>

      <div className={styles.controls}>
        <label>
          Role
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="agent">Agent</option>
            <option value="viewer">Viewer</option>
          </select>
        </label>

        <label>
          Sort by Name
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="asc">A → Z</option>
            <option value="desc">Z → A</option>
          </select>
        </label>

        <span className={styles.resultCount}>
          {/* 🔴 Todo: replace hardcoded count with actual count after filtering */}
          {filteredUsers.length} users
        </span>
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Display Name</th>
            <th>Username</th>
            <th>Email</th>
            <th>Role</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {/* 🔴 TODO: replace hardcoded rows with filteredAndSorted.map() */}
          {filteredUsers.length === 0 ? (
            <tr>
              <td colSpan={4}>No users found</td>
            </tr>
          ) : (
            filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.displayName}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>
              <span className={getRoleBadgeClass(user.role)}>{user.role}</span>
            </td>
            <td>{formatDate(user.createdAt)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
