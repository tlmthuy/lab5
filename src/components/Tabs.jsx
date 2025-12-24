import React, { createContext, useState, useContext } from 'react';

const TabsContext = createContext(); // [cite: 287]

export const Tabs = ({ children, defaultIndex = 0 }) => { // [cite: 288, 291]
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  return (
    <TabsContext.Provider value={{ activeIndex, setActiveIndex }}>
      <div className="compound-tabs">{children}</div>
    </TabsContext.Provider>
  );
};

// Sub-components as properties [cite: 289]
Tabs.List = ({ children }) => <div className="tabs-header">{children}</div>;
Tabs.Tab = ({ index, children }) => {
  const { activeIndex, setActiveIndex } = useContext(TabsContext);
  return (
    <button onClick={() => setActiveIndex(index)} className={activeIndex === index ? 'active' : ''}>
      {children}
    </button>
  );
};
Tabs.Panel = ({ index, children }) => {
  const { activeIndex } = useContext(TabsContext);
  return activeIndex === index ? <div className="panel">{children}</div> : null;
};