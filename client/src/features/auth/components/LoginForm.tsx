import styles from "./LoginForm.module.css";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export function LoginForm({onSuccess}:{onSuccess?: ()=> void}) {
  // 🔴 Todo: implement login logic.
  // 1. handle the form submission and validation logic. 
  //    - username: admin, alice, bob, carol, or dave
  //    - password: 123
  // 2. call the login API and handle the response. api: http://localhost:4000/api/users/login
  // 3. display error message if login fails.
  // 4. on successful login, update the auth context with user information and close the dropdown.
  const {login} = useAuth();
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<null|string>(null);
  const [loading, isLoading] = useState<boolean>(false);


  async function handleSubmit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    isLoading(true);
    setError(null);
    try{
      const response = await fetch(`http://localhost:4000/api/users/login`,{
        method: "POST",
        headers:{
          "Content-Type":"application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });
      if (!response.ok){
        throw new Error("Wrong username / password");
      }
      const user = await response.json();
      login(user.data);
      onSuccess?.();
    }catch(err){
      setError("Wrong username / password")

    }finally{
      isLoading(false);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label className={styles.label}>Username</label>
          <input type="text" className={styles.input} value={username} onChange={(e)=> setUsername(e.target.value)} />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Password</label>
          <input type="password" className={styles.input} value={password} onChange={(e)=> setPassword(e.target.value)} />
        </div>
        {error&&<div className={styles.error}>{error}</div>}
        <button type="submit" className={styles.submit}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      <div className={styles.hint}>
        <p>Try: admin, alice, bob, carol, or dave</p>
        <p>Password: 123</p>
      </div>
    </>
  );
}
