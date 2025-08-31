import React from "react";

const GRADES = [
  { subject: "Math", marks: 86 },
  { subject: "Web Technology", marks: 92 },
  { subject: "DBMS", marks: 79 },
];

export default function Grades() {
  return (
    <section>
      <h2>Grades</h2>
      <table style={styles.table}>
        <thead>
          <tr><th>Subject</th><th>Marks</th></tr>
        </thead>
        <tbody>
          {GRADES.map((rec, i) => (
            <tr key={i}>
              <td>{rec.subject}</td>
              <td>{rec.marks}</td>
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
