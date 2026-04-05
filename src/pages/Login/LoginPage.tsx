import { useState } from "react";
import "./LoginPage.css";
import { login } from "../../services/authService";

export function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    async function handleLogin(
        e: React.FormEvent<HTMLFormElement>
    ) {
        e.preventDefault();
        setErrorMessage("");
        setIsLoading(true);

        try {
            const response = await login({
                email,
                password,
            });

            localStorage.setItem(
                "accessToken",
                response.accessToken
            );

            localStorage.setItem(
                "refreshToken",
                response.refreshToken
            );
        } catch {
            setErrorMessage(
                "Invalid email or password. Please try again."
            );
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="login-container">
            <section className="login-card">
                <p className="login-brand">Cortex</p>

                <h2 className="login-title">
                    Sign in to your account
                </h2>

                <p className="login-subtitle">
                    Use your email and password to continue.
                </p>

                <form
                    onSubmit={handleLogin}
                    className="login-form"
                >
                    <div className="input-group">
                        <label htmlFor="email">
                            Email
                        </label>

                        <input
                            id="email"
                            type="email"
                            placeholder="seu@email.com"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            required
                        />
                    </div>

                    {errorMessage && (
                        <p className="login-error">
                            {errorMessage}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="login-button"
                        disabled={isLoading}
                    >
                        {isLoading
                            ? "Signing in..."
                            : "Sign in"}
                    </button>
                </form>
            </section>
        </div>
    );
}