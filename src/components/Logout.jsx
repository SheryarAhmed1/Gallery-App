import React from 'react'
import { useNavigate } from 'react-router-dom'

const Logout = () => {
    const navigate = useNavigate();
    function logout() {
        navigate('/form')
    }
    return (
        <div>
            <button onClick={logout}>Logout</button>
        </div>
    )
}

export default Logout
