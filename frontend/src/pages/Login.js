import { useState } from "react";
import { loginUser } from "../services/authService";

function LoginPage({ onLogin, onSwitchToRegister }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = await loginUser(username, password);
            localStorage.setItem("access", data.access);
            localStorage.setItem("refresh", data.refresh);
            onLogin();
        } catch (error) {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Login</h2>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit">Login</button>
                </form>

                <div className="switch-link">
                    Don't have an account?{" "}
                    <span onClick={onSwitchToRegister}>Register</span>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;
