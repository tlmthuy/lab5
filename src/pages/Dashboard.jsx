import React, { useState, useMemo } from 'react'; // 1. Thêm useMemo
import { useSelector, useDispatch } from 'react-redux';
import { addItem, selectCartTax } from '../store/cartSlice';
// Lưu ý: Kiểm tra xem bạn đặt tên file là UserFetchMachine hay UserProfile nhé
import { UserFetchMachine } from '../features/UserFetchMachine'; 
import { OptimizedList } from '../components/OptimizedList'; // Lab thường gọi file này là OptimizedList hoặc LargeList
import { Tabs } from '../components/Tabs';
import { Modal } from '../components/Modal';
import { AppErrorBoundary } from '../components/ErrorBoundary';

const Dashboard = () => {
  const [theme, setTheme] = useState('light');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const cart = useSelector((state) => state.cart);
  const tax = useSelector(selectCartTax);
  const dispatch = useDispatch();

  // FIX: Dùng useMemo để mảng này KHÔNG bị tạo lại khi đổi Theme
  // Dependency array [] rỗng nghĩa là chỉ tạo 1 lần duy nhất khi Mount
  const items = useMemo(() => {
    return Array.from({ length: 10000 }, (_, i) => ({ id: i, name: `Item ${i}` }));
  }, []);

  return (
    <div className={`app-container ${theme}`}>
      <header>
        <h1>React Advanced Lab 5</h1>
        <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          Toggle Theme (Check Performance)
        </button>
      </header>

      <div className="grid-layout">
        {/* Section 1: State Management */}
        <section className="card">
          <UserFetchMachine />
          <hr />
          <h3>Redux Shopping Cart</h3>
          <p>Total: ${cart.totalAmount} | Tax (10%): ${tax}</p>
          <button onClick={() => dispatch(addItem({ id: Date.now(), name: 'New Product', price: 100 }))}>
            Add $100 Item
          </button>
        </section>

        {/* Section 3: Design Patterns */}
        <section className="card">
          <h3>Compound Tabs Component</h3>
          <Tabs defaultIndex={0}>
            <Tabs.List>
              <Tabs.Tab index={0}>Manual</Tabs.Tab>
              <Tabs.Tab index={1}>Portal</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel index={0}>
              <p>Section 3.1: Building flexible components via Context.</p>
            </Tabs.Panel>
            <Tabs.Panel index={1}>
              <button onClick={() => setIsModalOpen(true)}>Open Portal Modal</button>
            </Tabs.Panel>
          </Tabs>
        </section>

        {/* Section 2: Performance */}
        <section className="card">
          <AppErrorBoundary>
            {/* Truyền items đã được memoize vào đây */}
            <OptimizedList items={items} theme={theme} />
          </AppErrorBoundary>
        </section>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h3>Portal Modal Contents</h3>
        <p>This is rendered outside the main DOM hierarchy!</p>
      </Modal>
    </div>
  );
};

export default Dashboard;