import React from "react";
import { useNavigate } from "react-router-dom";
import './login.css';

function Login(){
    const navi=useNavigate();
    return(
        <>
        <h1>Login Form</h1>
        <div className="formmm">
        <div className="form">
            <div className="frm">
            <h3 className="txt">Register Form</h3>

            <div className="user">
                <label htmlFor="">User Name</label>
                
                <input type="text" />
                </div>
                <div className="email">
                    <div className="emm">
                    <label htmlFor="">Email</label>
                    </div>
                    <input type="email" name="" id="" />
                </div>
                <div className="pass">
                    <label htmlFor="">Password</label>
                    <input type="password" />
                </div>
                <div className="buttons">
                    <button onClick={()=>{
                        navi("/home")
                    }}>Login</button>
                </div>
                </div>
            </div>
            </div>
        
        
        </>
    )
}
export default Login