import React from "react"
import './home.css'
import { useNavigate } from "react-router-dom"

function Home(){
    const Navigate=useNavigate();
    return(
        <>
        <div className="home">
            <div className="content">
                 <h2>Home Page</h2>
            <img src="src/components/react.svg" alt="" />
            <div className="butt">
                <button onClick={()=>{
                    Navigate("/login")
                }}>Register</button>
            </div>
                </div>
           
        </div>
        </>
    )
}
export default Home