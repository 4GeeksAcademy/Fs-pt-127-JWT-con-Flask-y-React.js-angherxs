import { useState } from "react";

export const Signup = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        const resp = await fetch(import.meta.env.VITE_BACKEND_URL + "/api/signup", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await resp.json();

        if (resp.ok) {
            alert("Usuario creado");
        } else {
            alert(data.msg);
        }
    };

    return (
        <div className="container mt-5">
            <h2>Signup</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    placeholder="Email"
                    className="form-control mb-3"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="form-control mb-3"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button className="btn btn-primary">
                    Crear cuenta
                </button>
            </form>
        </div>
    );
};
