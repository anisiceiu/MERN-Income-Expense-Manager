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
            <h3 class="text-center text-white pt-5">Income Expense Manager</h3>
            <div class="container">
                <div id="login-row" class="row justify-content-center align-items-center">
                    <div id="login-column" class="col-md-6">
                        <div id="login-box" class="col-md-12">
                            <form id="login-form" class="form" onSubmit={handleSubmit} z>
                                <h3 class="text-center">Login</h3>
                                <div class="form-group">
                                    <label for="email" >Email:</label><br />
                                    <input type="email" name="email" id="email" class="form-control" onChange={e => setForm({ ...form, email: e.target.value })} />
                                </div>
                                <div class="form-group">
                                    <label for="password" >Password:</label><br />
                                    <input type="password" name="password" id="password" class="form-control" onChange={e => setForm({ ...form, password: e.target.value })} />
                                </div>
                                <div class="form-group">
                                    <label for="remember-me"><span>Remember me</span> <span><input id="remember-me" name="remember-me" type="checkbox" /></span></label><br/>
                                        <div>
                                            <input type="submit" name="submit" class="login btn btn-primary btn-md" value="Login"/>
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