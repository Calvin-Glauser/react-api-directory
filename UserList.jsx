import React from 'react';
import UserCard from './UserCard.jsx';

export default function UserList({ users }) {
  if (!users.length) return <p role="status">No users found.</p>;
  return <ul>{users.map(user => <UserCard key={user.id} user={user} />)}</ul>;
}
