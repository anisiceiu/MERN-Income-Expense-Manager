
import {Link, Outlet} from 'react-router-dom';
import { logout } from '../services/authService';

const Layout = () =>
(<div>
<nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
            <a className="navbar-brand" href="index.html">Income & Expense Manager</a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav ms-auto">
                    <li className="nav-item">
                        <Link className="nav-link" to="/dashboard">Dashboard</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/add-income">Add Income</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/add-expense">Add Expense</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/transactions">Transactions</Link>
                    </li>
                     <li className="nav-item">
                        <Link className="nav-link active" onClick={logout} >Logout</Link>
                    </li>
                </ul>
            </div>
        </div>
    </nav>

    <div className="container mt-4">
        <Outlet/>
    </div>
</div>)

export default Layout;