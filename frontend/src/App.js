import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import "./styles.css";

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(
        !!localStorage.getItem("access")
    );

    const [showRegister, setShowRegister] = useState(false);

    return (
        <div>
            <div className="navbar">Task Manager</div>

            {!isAuthenticated ? (
                showRegister ? (
                    <Register onSwitchToLogin={() => setShowRegister(false)} />
                ) : (
                    <Login
                        onLogin={() => setIsAuthenticated(true)}
                        onSwitchToRegister={() => setShowRegister(true)}
                    />
                )
            ) : (
                <Dashboard />
            )}

            <div className="footer">
                Built by <strong>Vaibhav Sharma</strong> •{" "}
                <a
                    href="www.linkedin.com/in/vaibhavsharma-dev"
                    target="_blank"
                    rel="noreferrer"
                >
                    LinkedIn
                </a>
            </div>
        </div>
    );

}

export default App;
