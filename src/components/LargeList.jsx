import React, { useMemo, useCallback } from 'react';

// Wrap child in React.memo
const ListItem = React.memo(({ item, onDelete }) => {
  console.log(`Rendering Item: ${item.id}`);
  return (
    <li>
      {item.name} <button onClick={() => onDelete(item.id)}>Delete</button>
    </li>
  );
});

export const LargeList = ({ items, theme }) => {
  // Expensive calculation wrapped in useMemo
  const sortedItems = useMemo(() => {
    console.log("Sorting 10,000 items...");
    return [...items].sort((a, b) => a.name.localeCompare(b.name));
  }, [items]);

  // Stable function reference using useCallback
  const handleDelete = useCallback((id) => {
    console.log(`Deleting item ${id}`);
  }, []);

  return (
    <div style={{ background: theme === 'dark' ? '#333' : '#fff', padding: '20px' }}>
      <h4>Optimized Large List</h4>
      <ul>
        {sortedItems.slice(0, 10).map(item => (
          <ListItem key={item.id} item={item} onDelete={handleDelete} />
        ))}
      </ul>
    </div>
  );
};