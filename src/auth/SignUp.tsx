import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { supabase } from "../services/supabaseClient";

export default function SignUp() {
  const navigate = useNavigate();

  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    if (!userName.trim()) {
      return "Name is required";
    }

    if (!email.trim()) {
      return "Email is required";
    }

    // simple email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return "Enter a valid email address";
    }

    if (!password.trim()) {
      return "Password is required";
    }

    if (password.length < 6) {
      return "Password must be at least 6 characters";
    }

    return null;
  };

  const handleSignUp = async () => {
    if (isLoading) return;
    setError("");

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return; // STOP if invalid
    }

    setIsLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setIsLoading(false);
      return;
    }

    setIsLoading(false);
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-[400px] bg-[#ecede6] p-8 rounded">
        <h2 className="text-2xl font-bold mb-6">Sign Up</h2>

        <div className="flex flex-col mb-4">
          <label>Name</label>
          <input
            type="text"
            className="border p-2 rounded"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
        </div>

        <div className="flex flex-col mb-4">
          <label>Email</label>
          <input
            type="email"
            className="border p-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="flex flex-col mb-6">
          <label>Password</label>
          <input
            type="password"
            className="border p-2 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {error && <p className="text-red-600 mb-4">{error}</p>}

        <button
          onClick={handleSignUp}
          disabled={isLoading}
          className="bg-green-600 text-white w-full py-2 rounded disabled:opacity-50"
        >
          {isLoading ? "Creating..." : "Sign Up"}
        </button>
        <div className="flex gap-2 py-2">
          <p>Existing User ?</p>
          <button className="font-bold" onClick={() => navigate("/logIn")}>
            Log In
          </button>
        </div>
      </div>
    </div>
  );
}
