import React, { useEffect, useState } from 'react';
import SearchBar from './SearchBar.jsx';
import UserList from './UserList.jsx';

const endpoint = 'https://jsonplaceholder.typicode.com/users';

export default function App() {
  const [result, setResult] = useState({ status: 'loading' });
  const [query, setQuery] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        const response = await fetch(endpoint, { signal: controller.signal });
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
        const users = await response.json();
        if (!controller.signal.aborted) setResult({ status: 'ready', users });
      } catch (error) {
        if (!controller.signal.aborted) setResult({ status: 'error', message: error.message });
      }
    }

    loadUsers();
    return () => controller.abort();
  }, []);

  const matches = result.users?.filter(user =>
    user.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <main>
      <h1>User Directory</h1>
      <SearchBar value={query} onChange={setQuery} />
      {result.status === 'loading' && <p role="status">Loading users...</p>}
      {result.status === 'error' && <p role="alert">Failed to load users. {result.message}</p>}
      {result.status === 'ready' && <UserList users={matches} />}
    </main>
  );
}
