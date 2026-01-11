import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  function handlePassword(e) {
    setPassword(e.target.value);
  }
  function handleEmail(e) {
    setEmail(e.target.value);
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("http://localhost:3000/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password, email }),
      });

      if (!response.ok) {
        throw new Error("Failed to create user");
      }
      const result = await response.json();
      localStorage.setItem("token", result.token);
      console.log("Success:", result);
      setStatus("success");
      navigate("/homepage");
      setPassword("");
      setEmail("");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };
  return (
    <>
      <form onSubmit={handleSubmit}>
        <label htmlFor="password">Password</label>
        <input
          type="text"
          name="password"
          id="password"
          value={password}
          onChange={handlePassword}
          disabled={status === "loading"}
        />
        <label htmlFor="email">Email</label>
        <input
          type="email"
          name="email"
          value={email}
          onChange={handleEmail}
          disabled={status === "loading"}
        />
        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Saving..." : "Submit"}
        </button>
      </form>
    </>
  );
}
