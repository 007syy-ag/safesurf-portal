import React from "react";

const NOTIFICATIONS = [
  { text: "Welcome to Safe Study Portal." },
  { text: "Midterm grades have been posted." },
  { text: "Change your password regularly for security." },
];

export default function Notifications() {
  return (
    <section>
      <h2>Notifications</h2>
      <ul>
        {NOTIFICATIONS.map((n, i) => (
          <li key={i}>{n.text}</li>
        ))}
      </ul>
    </section>
  );
}
