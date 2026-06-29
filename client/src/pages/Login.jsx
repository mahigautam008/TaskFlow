import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const login = async (e) => {

    e.preventDefault();

    try {

      const response = await loginUser(formData);

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      alert(response.data.message);

      navigate("/dashboard");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );

    }

  };

  return (

    <div className="login">

      <div className="overlay">

        <div className="loginCard">

          <h1>TaskFlow</h1>

          <h2
            style={{
              marginTop: "10px",
              marginBottom: "8px",
              fontSize: "22px",
              fontWeight: "600",
            }}
          >
            Welcome to Your Workspace
          </h2>

          <p>
            Organize projects, collaborate and stay productive.
          </p>

          <form onSubmit={login}>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button type="submit">

              Login

            </button>

          </form>

          <div className="bottom">

            New to TaskFlow?

            <span
              onClick={() => navigate("/register")}
            >

              Create Account

            </span>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Login;