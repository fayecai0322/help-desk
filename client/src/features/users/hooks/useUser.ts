import { useEffect, useState } from "react";
import type { User } from "../types/user.types";

// bonus task: create a useUsers custom hook to encapsulate the fetching/filtering/sorting logic and state management
export function useUsers(){
    const[users, setUsers]= useState<User[]>([]);
    const[loading,setLoading]= useState<boolean>(true);
    const[error, setError] = useState<string|null>(null);

    useEffect(()=>{
        async function fetchUsers(){
            try{
                setError(null);
                setLoading(true);
                const response = await fetch("http://localhost:4000/api/users");
                if (!response.ok){
                    throw new Error("Failed to fetch users");
                }
                const res = await response.json();
                setUsers(res.data ?? []);
            }catch{
                setError("cannot fetch users");
            }finally{
                setLoading(false);
            }
        }
        fetchUsers();
    },[])
    return {users, loading, error};
}