import { useEffect, useState } from "react";
import { getTransations } from "../services/transactionService";

const Transactions = () => {


    const [data, setData] = useState([]);

    useEffect(()=>{
        getTransations().then(res => {
            console.log(res.data);
            setData(res.data);
        })
    }, [])


    return (
        <>

            <h1 className="mb-4">All Transactions</h1>

            <div className="mb-3">
                <button id="clear-all-btn" className="btn btn-danger">Clear All Transactions</button>
            </div>

            <div className="table-responsive">
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Description</th>
                            <th>Category</th>
                            <th>Type</th>
                            <th>Amount</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="transactions-table">
                        {data && data.length > 0 ? (
                            data.map((item) => (
                                <tr key={item._id}>
                                    <td>{new Date(item.date).toLocaleDateString()}</td>
                                    <td>{item.description}</td>
                                    <td>{item.category}</td>
                                    <td>
                                        <span className={item.type === 'income' ? 'text-success' : 'text-danger'}>
                                            {item.type}
                                        </span>
                                    </td>
                                    <td>{item.amount}</td>
                                    <td>
                                        <button className="btn btn-sm btn-danger">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="text-center text-muted">
                                    No transactions found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>


            <div className="modal fade" id="editModal" tabindex="-1">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Edit Transaction</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div className="modal-body">
                            <form id="edit-form">
                                <input type="hidden" id="edit-id" />
                                <div className="mb-3">
                                    <label for="edit-description" className="form-label">Description</label>
                                    <input type="text" className="form-control" id="edit-description" required />
                                </div>
                                <div className="mb-3">
                                    <label for="edit-amount" className="form-label">Amount ($)</label>
                                    <input type="number" className="form-control" id="edit-amount" min="0.01" step="0.01" required />
                                </div>
                                <div className="mb-3">
                                    <label for="edit-date" className="form-label">Date</label>
                                    <input type="date" className="form-control" id="edit-date" required />
                                </div>
                                <div className="mb-3">
                                    <label for="edit-category" className="form-label">Category</label>
                                    <select className="form-select" id="edit-category" required>

                                    </select>
                                </div>
                            </form>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                            <button type="button" className="btn btn-primary" id="save-edit-btn">Save Changes</button>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )

}
export default Transactions;