import React, { Suspense, lazy } from 'react';
import { AppErrorBoundary } from './components/ErrorBoundary'; // Exercise 4.2
import Dashboard from './pages/Dashboard';

// Exercise 2.3: Route-Based Code Splitting
const AdminPanel = lazy(() => import('./pages/AdminPanel'));

function App() {
  return (
    <AppErrorBoundary>
      <div className="app-main">
        <Dashboard />
        
        {/* Exercise 2.3: Suspense for lazy loading */}
        <Suspense fallback={<div className="loading">Loading Admin...</div>}>
          <AdminPanel />
        </Suspense>
      </div>
    </AppErrorBoundary>
  );
}

export default App;