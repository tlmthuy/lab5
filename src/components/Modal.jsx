import React from 'react';
import ReactDOM from 'react-dom';

export const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  // Exercise 3.2: Use createPortal to render into document.body
  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose}>Close</button>
        {children}
      </div>
    </div>,
    document.body
  );
};