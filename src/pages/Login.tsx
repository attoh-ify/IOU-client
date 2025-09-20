import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [password, setPassword] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const navigate = useNavigate();

    const fakeAuthApi = (password: string): Promise<boolean> => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (password === "iou123") {
                    resolve(true);
                } else {
                    reject(new Error("Invalid password"));
                }
            }, 1000)
        })
    }

    const handleLogin = () => {
        if (password.trim() === "") {
            setError("Please enter a password.");
            return;
        }

        setError("");
        setLoading(true);

        try {
            fakeAuthApi(password);
            setPassword("");
            navigate("/");
        } catch (err) {
            setError("Incorrect password. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <h1 className="fade-in delay-1">I🖤U</h1>
            <h3 className="fade-in delay-1">Vouchers</h3>

            <h5 className="fade-in delay-2">What do I owe you today?</h5>

            <div className="login-container fade-in delay-3">
                <h4>Lets see...</h4>
                <form className="edit-form"
                    onSubmit={(e) => {
                        e.preventDefault();
                        handleLogin();
                    }}
                >
                    <input
                        placeholder="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={`${error ? "input-error" : ""}`}
                    />

                    {error && <p className="error-text">{error}</p>}

                    <button
                        type="submit"
                        className="btn2"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
};
