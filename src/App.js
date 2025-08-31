import React, { useState } from "react";
import Dashboard from "./dashboard";
import Login from "./login";

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <div style={styles.app}>
      <h1>Safe Study Portal</h1>
      {user ? (
        <Dashboard user={user} onLogout={() => setUser(null)} />
      ) : (
        <Login onLogin={setUser} />
      )}
    </div>
  );
}

const styles = {
  app: { fontFamily: "Arial, sans-serif", padding: "32px", background: "#f1f5fb", minHeight: "100vh" },
};
