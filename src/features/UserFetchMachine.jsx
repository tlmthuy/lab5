// src/features/UserFetchMachine.jsx
import React, { useReducer, useEffect } from 'react';
import axios from 'axios';

const initialState = { status: 'idle', data: null, error: null };

function fetchReducer(state, action) {
  switch (action.type) {
    case 'FETCH_INIT':
      return { ...state, status: 'loading', error: null };
    case 'FETCH_SUCCESS':
      if (state.status !== 'loading') return state; // Prevent invalid transitions [cite: 227]
      return { ...state, status: 'resolved', data: action.payload };
    case 'FETCH_FAILURE':
      return { ...state, status: 'rejected', error: action.payload };
    default:
      return state;
  }
}

export const UserFetchMachine = () => {
  const [state, dispatch] = useReducer(fetchReducer, initialState);

  useEffect(() => {
    const fetchData = async () => {
      dispatch({ type: 'FETCH_INIT' });
      try {
        const res = await axios.get('https://jsonplaceholder.typicode.com/users/1');
        dispatch({ type: 'FETCH_SUCCESS', payload: res.data });
      } catch (err) {
        dispatch({ type: 'FETCH_FAILURE', payload: err.message });
      }
    };
    fetchData();
  }, []);

  return (
    <div className="card">
      <h3>Status: {state.status}</h3>
      {state.status === 'loading' && <p>Loading...</p>}
      {state.status === 'resolved' && <p>User: {state.data?.name}</p>}
      {state.status === 'rejected' && <p>Error: {state.error}</p>}
    </div>
  );
};