import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login({ user, isSignedUp }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");
  const [message, setMessage] =
    useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!isSignedUp) {
      setMessage(
        "Please signup first"
      );
      return;
    }

    if (
      email === user.email &&
      password === user.password
    ) {
      setMessage(
        "Login Successful"
      );

      setTimeout(() => {
        navigate("/home");
      }, 1000);
    } else {
      setMessage(
        "Invalid Email or Password"
      );
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Login</h1>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
          />

          <button type="submit">
            Login
          </button>
        </form>

        <p>{message}</p>

        <Link to="/signup">
          Don't have an account?
          Signup
        </Link>
      </div>
    </div>
  );
}

export default Login;