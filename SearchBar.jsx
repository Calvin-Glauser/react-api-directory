import React from 'react';

export default function SearchBar({ value, onChange }) {
  return <label>Search by name <input type="search" value={value} onChange={event => onChange(event.target.value)} /></label>;
}
