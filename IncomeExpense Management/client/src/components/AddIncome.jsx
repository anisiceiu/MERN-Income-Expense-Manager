const AddIncome = () =>
(
    <>
    <h1 class="mb-4">Add Income</h1>

        <div class="row justify-content-center">
            <div class="col-md-6">
                <div class="card">
                    <div class="card-body">
                        <form id="income-form">
                            <div class="mb-3">
                                <label for="income-description" class="form-label">Description</label>
                                <input type="text" class="form-control" id="income-description" required/>
                            </div>
                            <div class="mb-3">
                                <label for="income-amount" class="form-label">Amount ($)</label>
                                <input type="number" class="form-control" id="income-amount" min="0.01" step="0.01" required/>
                            </div>
                            <div class="mb-3">
                                <label for="income-date" class="form-label">Date</label>
                                <input type="date" class="form-control" id="income-date" required/>
                            </div>
                            <div class="mb-3">
                                <label for="income-category" class="form-label">Category</label>
                                <select class="form-select" id="income-category" required>
                                    <option value="">Select Category</option>
                                    <option value="salary">Salary</option>
                                    <option value="freelance">Freelance</option>
                                    <option value="business">Business</option>
                                    <option value="investment">Investment</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <button type="submit" class="btn btn-success">Add Income</button>
                            <a href="index.html" class="btn btn-secondary ms-2">Cancel</a>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </>
)

export default AddIncome;