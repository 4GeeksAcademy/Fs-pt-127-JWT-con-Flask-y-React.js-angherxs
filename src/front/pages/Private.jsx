import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const Private = () => {

  const navigate = useNavigate();

  useEffect(() => {
    const token = sessionStorage.getItem("token");

    if (!token) {
      navigate("/login");
    }
  }, []);

  return (
    <div className="container text-black">
      <h1>PRIVATE </h1>
      <p>Si ves esto es porque estás logueado</p>
    </div>
  );
};