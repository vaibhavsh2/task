import { useState } from "react";
import { registerUser } from "../services/authService";

function Register({ onSwitchToLogin }) {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!username || !password) {
            alert("Username and password required");
            return;
        }

        try {
            await registerUser(username, email, password);
            alert("Registration successful! Please login.");
            onSwitchToLogin();
        } catch (error) {
            console.error("Full error:", error.response?.data);
            alert(JSON.stringify(error.response?.data));
        }

    };

    return (
        <div>
            <h2>Register</h2>

            <form onSubmit={handleSubmit}>
                <input
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">Register</button>
            </form>

            <p>
                Already have an account?{" "}
                <button onClick={onSwitchToLogin}>Login</button>
            </p>
        </div>
    );
}

export default Register;
