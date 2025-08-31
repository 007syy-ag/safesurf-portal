import React from "react";

export default function Profile({ user }) {
  return (
    <section>
      <h2>Profile</h2>
      <div>
        <label>Name: </label> <span>{user.name}</span>
      </div>
      <div>
        <label>Username: </label> <span>{user.username}</span>
      </div>
      <div>
        <label>Role: </label> <span>{user.role}</span>
      </div>
    </section>
  );
}
