import { useState } from 'react';
import { login } from '../services/authService';
import { useNavigate} from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', password: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await login(form);

        if(res.status == 200)
        {
          localStorage.setItem('token', res.data.token);
          navigate('/');
        }
        
        
    };


    return (
         <div>
        <div id="login">
            <h3 className="text-center text-white pt-5">Income Expense Manager</h3>
            <div className="container">
                <div id="login-row" className="row justify-content-center align-items-center">
                    <div id="login-column" className="col-md-6">
                        <div id="login-box" className="col-md-12">
                            <form id="login-form" className="form" onSubmit={handleSubmit} >
                                <h3 className="text-center">Login</h3>
                                <div className="form-group">
                                    <label htmlFor="email" >Email:</label><br />
                                    <input type="email" name="email" id="email" className="form-control" onChange={e => setForm({ ...form, email: e.target.value })} />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="password" >Password:</label><br />
                                    <input type="password" name="password" id="password" className="form-control" onChange={e => setForm({ ...form, password: e.target.value })} />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="remember-me"><span>Remember me</span> <span><input id="remember-me" name="remember-me" type="checkbox" /></span></label><br/>
                                        <div>
                                            <input type="submit" name="submit" className="login btn btn-primary btn-md" value="Login"/>
                                        </div>
                                       
                                        </div>
                                        <div>
                                            <a href="#">Register here</a>
                                        </div>
                                      </form>
                                </div>
                          
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login;