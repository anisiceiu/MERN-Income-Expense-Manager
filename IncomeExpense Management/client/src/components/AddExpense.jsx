import { useState } from "react";
import { addTransation } from "../services/transactionService";

const AddExpense = () => {

    const [form, setForm] = useState({ description: '', amount: 0, date: new Date(), category: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: name === 'amount' ? Number(value) : value,
        }))

    }

    const handleDateChange = (e) => {
        setForm(prev => ({
            ...prev,
            date: new Date(e.target.value)
        }));
    };


    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.description || !form.amount || !form.category) {
            alert('All fields are required');
            return;
        }

        console.log('Submitted Data:', form);

        // TODO: send to backend (axios)
        let data = { ...form, type: 'expense' };
        addTransation(data).then(res => {
            if (res.status == 201) {
                // reset form
                setForm({
                    description: '',
                    amount: 0,
                    date: new Date(),
                    category: ''
                });
            }
        });


    }

    return (
        <>
            <h1 className="mb-4">Add Expense</h1>

            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card">
                        <div className="card-body">
                            <form id="expense-form" onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="expense-description" className="form-label">Description</label>
                                    <input type="text" className="form-control" id="expense-description" required name="description" value={form.description}
                                        onChange={handleChange} />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="expense-amount" className="form-label">Amount ($)</label>
                                    <input type="number" name="amount"
                                        value={form.amount}
                                        onChange={handleChange} className="form-control" id="expense-amount" min="0.01" step="0.01" required />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="expense-date" className="form-label">Date</label>
                                    <input type="date" name="date"
                                        value={form.date.toISOString().split('T')[0]}
                                        onChange={handleDateChange} className="form-control" id="expense-date" required />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="expense-category" className="form-label">Category</label>
                                    <select className="form-select" id="expense-category" required name="category"
                                        value={form.category}
                                        onChange={handleChange}>
                                        <option value="">Select Category</option>
                                        <option value="food">Food & Dining</option>
                                        <option value="transportation">Transportation</option>
                                        <option value="housing">Housing</option>
                                        <option value="utilities">Utilities</option>
                                        <option value="entertainment">Entertainment</option>
                                        <option value="healthcare">Healthcare</option>
                                        <option value="shopping">Shopping</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <button type="submit" className="btn btn-danger">Add Expense</button>
                                <a href="index.html" className="btn btn-secondary ms-2">Cancel</a>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AddExpense;