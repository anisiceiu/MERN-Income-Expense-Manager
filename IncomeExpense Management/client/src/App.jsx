import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './components/Login';
import AddIncome from './components/AddIncome';
import AddExpense from './components/AddExpense';
import Transactions from './components/Transactions';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './components/Dashboard';

function Home() {
  return <h1>🏠 Home Page</h1>
}

function About() {
  return <h1>📖 About Us</h1>
}



function NoMatch() {
  return <h1>404 - Page Not Found</h1>
}

function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
        {/* Routes that share the Layout */}
        <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="add-income" element={<AddIncome />} />
          <Route path="add-expense" element={<AddExpense />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="*" element={<NoMatch />} />
        </Route>
        </Route>
        {/* Routes without the Layout */}
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
