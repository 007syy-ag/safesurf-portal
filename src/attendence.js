import React from "react";

const ATTENDANCE_LOG = [
  { date: "2025-08-27", status: "Present" },
  { date: "2025-08-28", status: "Present" },
  { date: "2025-08-29", status: "Absent" },
];

export default function Attendance() {
  return (
    <section>
      <h2>Attendance Records</h2>
      <table style={styles.table}>
        <thead>
          <tr><th>Date</th><th>Status</th></tr>
        </thead>
        <tbody>
          {ATTENDANCE_LOG.map((rec, i) => (
            <tr key={i}>
              <td>{rec.date}</td>
              <td style={{ color: rec.status === "Present" ? "green" : "red" }}>
                {rec.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

const styles = {
  table: { width: "100%", borderCollapse: "collapse" }
};
