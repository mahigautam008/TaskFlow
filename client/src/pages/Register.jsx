import "./Register.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };

  const handleRegister = async (e) => {

    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {

      alert("Passwords do not match");

      return;

    }

    try {

      const response = await registerUser({

        fullName: formData.fullName,

        email: formData.email,

        password: formData.password,

      });

      alert(response.data.message);

      navigate("/");

    } catch (error) {

      alert(

        error.response?.data?.message ||

        "Registration Failed"

      );

    }

  };

  return (

    <div className="register">

      <div className="overlay">

        <div className="registerCard">

          <h1>TaskFlow</h1>

          <h2
            style={{
              marginTop: "10px",
              marginBottom: "8px",
              fontSize: "22px",
              fontWeight: "600",
            }}
          >
            Join TaskFlow Today
          </h2>

          <p>
            Start managing your tasks effortlessly.
          </p>

          <form onSubmit={handleRegister}>

            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />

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
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />

            <button type="submit">

              Register

            </button>

          </form>

          <div className="bottom">

            Already have a TaskFlow account?

            <span

              onClick={() => navigate("/")}

            >

              Login

            </span>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Register;