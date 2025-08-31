import React, { useState } from "react";
import Attendance from "./attendence";
import Grades from "./grades";
import Notifications from "./notification";
import Profile from "./profile";

const MENU = {
  student: [ "Attendance", "Grades", "Notifications", "Profile" ],
  admin: [ "Attendance", "Grades", "Notifications", "Profile", "Admin Panel" ]
};

export default function Dashboard({ user, onLogout }) {
  const [menu, setMenu] = useState(MENU[user.role][0]);

  return (
    <div>
      <div style={styles.header}>
        <span>Welcome, <b>{user.name}</b> ({user.role})</span>
        <button onClick={onLogout} style={styles.logout}>Log out</button>
      </div>
      <nav style={styles.nav}>
        {MENU[user.role].map((item) => (
          <button
            key={item}
            style={menu === item ? styles.menuBtnActive : styles.menuBtn}
            onClick={() => setMenu(item)}
          >
            {item}
          </button>
        ))}
      </nav>
      <div style={styles.body}>
        {menu === "Attendance" && <Attendance user={user} />}
        {menu === "Grades" && <Grades user={user} />}
        {menu === "Notifications" && <Notifications user={user} />}
        {menu === "Profile" && <Profile user={user} />}
        {menu === "Admin Panel" && <div>Admin features to be added</div>}
      </div>
    </div>
  );
}

const styles = {
  header: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  logout: { background: "#da2535", color: "#fff", border: 0, borderRadius: 4, padding: "6px 16px" },
  nav: { margin: "16px 0", display: "flex", gap: 8 },
  menuBtn: { background: "#ececec", border: 0, borderRadius: 4, padding: "8px 16px" },
  menuBtnActive: { background: "#3e77c7", color: "#fff", border: 0, borderRadius: 4, padding: "8px 16px" },
  body: { background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 8px #0001", marginTop: 12 }
};
