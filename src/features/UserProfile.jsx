import React, { useReducer, useEffect } from 'react';
import axios from 'axios';

const initialState = { status: 'idle', data: null, error: null };

function fetchReducer(state, action) {
  switch (action.type) {
    case 'FETCH_INIT':
      return { ...state, status: 'loading' };
    case 'FETCH_SUCCESS':
      return { ...state, status: 'resolved', data: action.payload };
    case 'FETCH_FAILURE':
      return { ...state, status: 'rejected', error: action.payload };
    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
}

export const UserProfile = () => {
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

  if (state.status === 'loading') return <p>Loading user profile...</p>;
  if (state.status === 'rejected') return <p>Error: {state.error}</p>;

  return (
    <div className="section">
      <h3>User Profile (useReducer Machine)</h3>
      {state.data && <p>Name: {state.data.name} | Email: {state.data.email}</p>}
    </div>
  );
};