import React, { useState, useEffect } from "react";
import { list } from "./api/api-user";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const abortController = new AbortController();
    const signal = abortController.signal;
    list(signal).then((data) => {
      if (data && !data.error) setUsers(data);
    });
    return () => abortController.abort();
  }, []);

  return (
    <section id="users" className="page active" aria-label="Users">

      <div className="pageintro">
        <span className="eyebrow">COMMUNITY</span>
        <h1>Users</h1>
        <p>Job seekers and employers on Nous Métier.</p>
      </div>

      <div className="card tablewrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Account</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user._id}>
                <td><strong>{user.name}</strong></td>
                <td>{user.email}</td>
                <td><span className="tag">{user.accountType || "Job seeker"}</span></td>
                <td>{new Date(user.created).toLocaleDateString("en-CA")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </section>
  );
}
