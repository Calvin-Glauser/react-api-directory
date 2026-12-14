import React from 'react';

export default function UserCard({ user }) {
  return (
    <li>
      <h2>{user.name}</h2>
      <p><a href={`mailto:${user.email}`}>{user.email}</a></p>
      <p>Company: {user.company.name}</p>
    </li>
  );
}
