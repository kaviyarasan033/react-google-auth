import React, { useState } from "react";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase/config";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../style.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleEmailLogin = async (e) => {
    e.preventDefault();
try {
  const result = await signInWithEmailAndPassword(auth, email, password);
  const user = result.user;

  await axios.post("http://localhost:5000/api/auth/save", {
    uid: user.uid,
    name: user.displayName || "",
    email: user.email,
    photoUrl: user.photoURL || "",
  });

  navigate("/dashboard");
} catch (err) {
  setError(err.message);
}

  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      await axios.post("http://localhost:5000/api/auth/save", {
        uid: user.uid,
        name: user.displayName,
        email: user.email,
        photoUrl: user.photoURL,
      });

      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-card">
      <h2>Login</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleEmailLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="email-login-btn" type="submit">
          Login with Email
        </button>
      </form>

      <p>Or login with Google</p>
      <button className="google-login-btn" onClick={handleGoogleLogin}>
        <img
          src="https://cdn-icons-png.flaticon.com/512/300/300221.png"
          alt="Google"
          style={{ width: "20px", marginRight: "8px" }}
        />
        Login with Google
      </button>
    </div>
  );
};

export default Login;
