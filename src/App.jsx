// App.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
//const API_URL = 'http://localhost:5000/api';
const API_URL = 'https://cashbackend.vercel.app/api';

const App = () => {
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [userName, setUserName] = useState('');
  const [transactionType, setTransactionType] = useState('income');
  const [amount, setAmount] = useState('');
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0 });

  

  const fetchUsers = async () => {
    const res = await axios.get(`${API_URL}/users`);
    setUsers(res.data);
    console.log(res.data)
  };

  const fetchTransactions = async (userId) => {
    const res = await axios.get(`${API_URL}/transactions/${userId}`);
    setTransactions(res.data);
  };

  const fetchSummary = async (userId) => {
    const res = await axios.get(`${API_URL}/summary/${userId}`);
    setSummary(res.data);
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!userName) return;
    await axios.post(`${API_URL}/users`, { name: userName });
    setUserName('');
    fetchUsers();
  };

  const handleAddTransaction = async (e) => {
    e.preventDefault();
    if (!selectedUser || !amount) return;
    await axios.post(`${API_URL}/transactions`, {
      user: selectedUser._id,
      type: transactionType,
      amount: parseFloat(amount),
    });
    setAmount('');
    setSelectedUserId(selectedUser._id)
    fetchTransactions(selectedUserId);
    fetchSummary(selectedUserId);
  };
useEffect(() => {
    fetchUsers();
    
  }, []);

  useEffect(() => {
    if (selectedUser) {
      fetchTransactions(selectedUser._id);
      fetchSummary(selectedUser._id);
    } else {
      setTransactions([]);
      setSummary({ totalIncome: 0, totalExpense: 0 });
    }
  }, [selectedUser]);
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Cash Management System</h1>
      
      {/* User Management */}
      <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px' }}>
        <h2>Select or Add User</h2>
        <form onSubmit={handleAddUser}>
          <input
            type="text"
            placeholder="User's Name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            style={{ marginRight: '10px' }}
          />
          <button type="submit">Add User</button>
        </form>
        <h3>List of Users</h3>
        <select onChange={(e) => setSelectedUser(users.find(u => u._id === e.target.value))}>
          <option value="">Select a User</option>
          {users.map((user) => (
            <option key={user._id} value={user._id}>
              {user.name}
            </option>
          ))}
        </select>
      </div>
      
      {/* Transaction Management */}
      {selectedUser && (
        <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px' }}>
          <h2>{selectedUser.name}'s Record</h2>
          <h3>Add Amount</h3>
          <form onSubmit={handleAddTransaction}>
            <select
              value={transactionType}
              onChange={(e) => setTransactionType(e.target.value)}
              style={{ marginRight: '10px' }}
            >
              <option value="income">Recived</option>
              <option value="expense">Sent</option>
            </select>
            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={{ marginRight: '10px' }}
            />
            <button type="submit">Add</button>
          </form>
          
          <h3>Total Summary</h3>
          <p>Total Recived: {summary.totalIncome}</p>
          <p>Total Sent: {summary.totalExpense}</p>
          <p>Balance: {summary.totalIncome - summary.totalExpense}</p>

          <h3>Transaction Record</h3>
          <ul>
            {transactions.map((t) => (
              <li key={t._id}>
                <span>{new Date(t.date).toLocaleDateString()}</span> - <span>{t.type === 'income' ? 'Recived' : 'Sent'}</span>: <span>{t.amount}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default App;



/*import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import './App.css';
import * as input from './countries.geo.json';
import Home from './Home.jsx';

import {Routes, Route } from "react-router";

function App() {
return (
    <Routes>
    <Route index element={<Home />} />
    
  </Routes>
  )
}

export default App
*/