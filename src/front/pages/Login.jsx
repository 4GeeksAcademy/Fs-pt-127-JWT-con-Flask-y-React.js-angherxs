import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Login = () => {

  const { actions } = useGlobalReducer();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const success = await actions.login(email, password);

    if (success) {
      navigate("/private");
    } else {
      alert("Login failed");
    }
  };

  return (
    <div className="container text-white d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      
      <form onSubmit={handleSubmit} style={{ width: "300px" }}>
        <h2 className="mb-4">LOGIN</h2>

        <input
          type="email"
          placeholder="Email"
          className="form-control mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="form-control mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-warning w-100">
          Login
        </button>
      </form>

    </div>
  );
};