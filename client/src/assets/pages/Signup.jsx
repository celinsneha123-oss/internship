import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup({
  setUser,
  setIsSignedUp,
}) {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  const [message, setMessage] =
    useState("");

  const navigate =
    useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    if (
      password !==
      confirmPassword
    ) {
      setMessage(
        "Passwords do not match"
      );
      return;
    }

    setUser({
      email,
      password,
    });

    setIsSignedUp(true);

    setMessage(
      "Signup Successful"
    );

    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Signup</h1>

        <form onSubmit={handleSignup}>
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
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={
              confirmPassword
            }
            onChange={(e) =>
              setConfirmPassword(
                e.target.value
              )
            }
          />

          <button type="submit">
            Signup
          </button>
        </form>

        <p>{message}</p>
      </div>
    </div>
  );
}

export default Signup;