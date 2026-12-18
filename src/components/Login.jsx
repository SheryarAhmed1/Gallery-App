import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();

    function handleLogin() {
        // Login successful
        navigate("/form");
    }

    return (
        <button onClick={handleLogin}>
            Login
        </button>
    );
}

export default Login;