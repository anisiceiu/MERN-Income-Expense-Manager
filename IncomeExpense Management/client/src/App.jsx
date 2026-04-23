import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './components/Login';
import AddIncome from './components/AddIncome';
import AddExpense from './components/AddExpense';
import Transactions from './components/Transactions';
import ProtectedRoute from './components/ProtectedRoute';

function Home() {
  return <h1>🏠 Home Page</h1>
}

function About() {
  return <h1>📖 About Us</h1>
}

function Dashboard() {
  return (
    <>
    <h1 class="mb-4">Dashboard</h1>

        <div class="row">
            <div class="col-md-4">
                <div class="card text-white bg-success mb-3">
                    <div class="card-header">Total Income</div>
                    <div class="card-body">
                        <h5 class="card-title" id="total-income">$0.00</h5>
                    </div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="card text-white bg-danger mb-3">
                    <div class="card-header">Total Expenses</div>
                    <div class="card-body">
                        <h5 class="card-title" id="total-expenses">$0.00</h5>
                    </div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="card text-white bg-info mb-3">
                    <div class="card-header">Balance</div>
                    <div class="card-body">
                        <h5 class="card-title" id="balance">$0.00</h5>
                    </div>
                </div>
            </div>
        </div>

        <div class="row">
            <div class="col-md-6">
                <div class="card">
                    <div class="card-header">Quick Actions</div>
                    <div class="card-body">
                        <a href="add-income.html" class="btn btn-success me-2">Add Income</a>
                        <a href="add-expense.html" class="btn btn-danger me-2">Add Expense</a>
                        <a href="transactions.html" class="btn btn-primary">View Transactions</a>
                    </div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="card">
                    <div class="card-header">Recent Transactions</div>
                    <div class="card-body">
                        <div id="recent-transactions">
                            <p class="text-muted">No transactions yet.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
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
