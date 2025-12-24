import React, { useMemo, useCallback } from 'react';

// Exercise 2.1: Memoized child component [cite: 260]
const ListItem = React.memo(({ item, onDelete }) => {
  return (
    <li>
      {item.name} <button onClick={() => onDelete(item.id)}>Delete</button>
    </li>
  );
});

export const OptimizedList = ({ items, theme, onDelete }) => {
  // Exercise 2.1: Memoize sorting logic [cite: 259]
  const sortedItems = useMemo(() => {
    return [...items].sort((a, b) => a.name.localeCompare(b.name));
  }, [items]);

  return (
    <div className={`list-section ${theme}`}>
      <ul>
        {sortedItems.slice(0, 10).map(item => (
          <ListItem key={item.id} item={item} onDelete={onDelete} />
        ))}
      </ul>
    </div>
  );
};