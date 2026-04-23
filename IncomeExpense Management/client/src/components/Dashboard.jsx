import axios from "axios";
import { useEffect, useState } from "react";
import { getTodayTransactions } from "../services/transactionService";
import {Link} from 'react-router-dom';

export default function Dashboard() {

    const [summary, setSummary] = useState({ totalIncome: 0, totalExpense: 0, balance: 0 });
    const token = localStorage.getItem('token');
    const [data, setData] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:8080/api/trans/summary', {
            headers: { Authorization: token }
        }).then(response => {
            console.log(response.data);
            setSummary(response.data);
        });



    }, [])

    useEffect(() => {
        const fetchToday = async () => {
            const res = await getTodayTransactions();
            console.log("Recent", res.data);
            setData(res.data);
        };

        fetchToday();
    }, []);

    return (
        <>
            <h1 class="mb-4">Dashboard</h1>

            <div class="row">
                <div class="col-md-4">
                    <div class="card text-white bg-success mb-3">
                        <div class="card-header">Total Income</div>
                        <div class="card-body">
                            <h5 class="card-title" id="total-income">${summary.totalIncome}</h5>
                        </div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card text-white bg-danger mb-3">
                        <div class="card-header">Total Expenses</div>
                        <div class="card-body">
                            <h5 class="card-title" id="total-expenses">${summary.totalExpense}</h5>
                        </div>
                    </div>
                </div>
                <div class="col-md-4">
                    <div class="card text-white bg-info mb-3">
                        <div class="card-header">Balance</div>
                        <div class="card-body">
                            <h5 class="card-title" id="balance">${summary.balance}</h5>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row">
                <div class="col-md-6">
                    <div class="card">
                        <div class="card-header">Quick Actions</div>
                        <div class="card-body">
                            <Link to="/add-income" class="btn btn-success me-2">Add Income</Link>
                            <Link to="/add-expense" class="btn btn-danger me-2">Add Expense</Link>
                            <Link to="/transactions" class="btn btn-primary">View Transactions</Link>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="card">
                        {data.length > 0 ? (
                            <ul className="list-group list-group-flush">

                                {data.map(item => (
                                    <li key={item._id} className="list-group-item d-flex justify-content-between align-items-center">

                                        <div>
                                            <strong>{item.description}</strong>
                                            <br />
                                            <small className="text-muted">
                                                {new Date(item.date).toLocaleDateString()} • {item.category}
                                            </small>
                                        </div>

                                        <span className={item.type === 'income' ? 'text-success' : 'text-danger'}>
                                            {item.type === 'income' ? '+' : '-'} ৳ {item.amount}
                                        </span>

                                    </li>
                                ))}

                            </ul>
                        ) : (
                            <p className="text-muted">No transactions yet.</p>
                        )}

                    </div>
                </div>
            </div>
        </>
    )
}