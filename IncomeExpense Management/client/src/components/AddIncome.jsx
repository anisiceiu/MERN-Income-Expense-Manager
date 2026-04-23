import { useState } from "react";
import axios from 'axios';
import { addTransation } from "../services/transactionService";

const AddIncome = () => {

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

        // TODO: send to backend (axios)\
        let data = {...form,type:'income'};
         addTransation(data).then(res=>{
          if(res.status == 201)
          {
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
            <h1 className="mb-4">Add Income</h1>

            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card">
                        <div className="card-body">
                            <form id="income-form" onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="income-description" className="form-label">Description</label>
                                    <input type="text" name="description" className="form-control" id="income-description" value={form.description}
                                        onChange={handleChange} required />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="income-amount" className="form-label">Amount ($)</label>
                                    <input type="number" name="amount"
                                        value={form.amount}
                                        onChange={handleChange} className="form-control" id="income-amount" min="0.01" step="0.01" required />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="income-date" className="form-label">Date</label>
                                    <input type="date" name="date"
                                        value={form.date.toISOString().split('T')[0]}
                                        onChange={handleDateChange} className="form-control" id="income-date" required />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="income-category" className="form-label">Category</label>
                                    <select className="form-select" id="income-category" required name="category"
    value={form.category}
    onChange={handleChange}>
                                        <option value="">Select Category</option>
                                        <option value="salary">Salary</option>
                                        <option value="freelance">Freelance</option>
                                        <option value="business">Business</option>
                                        <option value="investment">Investment</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <button type="submit" className="btn btn-success">Add Income</button>
                                <a href="index.html" className="btn btn-secondary ms-2">Cancel</a>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )

}
export default AddIncome;