import { useState } from "react";
import "./App.css";
import rawUser from "./assets/users.json";
import type {User} from "./types/user";
import {highlight} from "./utils/highlight"

const USERS = rawUser as User[];

function App() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLocaleLowerCase();
  const [gmailOnly, setGmailOnly] = useState(false);

  const filteredUsers = USERS.filter((u) => {
    if (gmailOnly && !u.email.toLowerCase().endsWith("gmail.com")) return false;
    if (!q) return true;
    return (
      u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <h1>Users</h1>
      <input
        type="text"
        value={query}
        placeholder="Search name or email..."
        onChange={(e) => setQuery(e.target.value)}
      />
      <label>
        <input
          type="checkbox"
          checked={gmailOnly}
          onChange={(e) => setGmailOnly(e.target.checked)}
        />
        Only show @gmail.com
      </label>
      <ul>
        {filteredUsers.map((i) => (
          <li key={i.id}>
            <strong>{highlight(i.name, query)}</strong> -{" "}
            {highlight(i.email, query)}
          </li>
        ))}
      </ul>
      {filteredUsers.length === 0 ? <p>No results</p> : null}
    </div>
  );
}

export default App;
