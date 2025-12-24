import React from 'react';

const AdminPanel = () => {
  return (
    <div style={{ padding: '20px', backgroundColor: '#d1e7dd', color: '#0f5132', borderRadius: '8px' }}>
      <h3>Admin Control Panel (Lazy Loaded)</h3>
      <p>This component is loaded separately via <strong>Code Splitting</strong>.</p>
      <p>It simulates a heavy module that is not needed for the initial render.</p>
    </div>
  );
};

export default AdminPanel;