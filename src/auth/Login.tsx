import { useNavigate } from "react-router-dom";
import UserNavBar from "../modules/user/components/UserNavBar";
import { useState } from "react";
import { supabase } from "../services/supabaseClient";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const validation = () => {
    if (!email.trim()) {
      return "Email is required";
    }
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

  async function handleLogin() {
    const validateForm = validation();
    if (validateForm) {
      setError(validateForm);
      return;
    }
    setIsLoading(true);

    // ✅ Step 1: Sign in
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setIsLoading(false);
      return;
    }
    // ✅ Step 2: Get role from profiles
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", data.user.id)
      .single();

    console.log("Profile:", profile);

    if (profileError) {
      setError("Failed to fetch user role");
      setIsLoading(false);
      return;
    }

    if (!profile) {
      setError("User profile not found");
      setIsLoading(false);
      return;
    }

    // ✅ SAFE ACCESS
    if (profile.role === "ADMIN") {
      navigate("/admin");
    } else if (profile.role === "USER") {
      navigate("/user");
    } else {
      setError("Invalid role assigned");
    }

    setIsLoading(false);
  }

  return (
    <>
      <UserNavBar />

      <div className="pt-40 flex items-center justify-center">
        <div className="w-[40%] bg-[#ecede6] p-10 rounded">
          <h2 className="text-2xl font-bold mb-6">Login Details</h2>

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
          {error && <p className="text-red-600 pb-2">{error}</p>}
          <button
            className="bg-green-600 text-black font-bold px-4 py-2 rounded w-full"
            onClick={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
          <div className="flex gap-2 py-2">
            <p>New User ?</p>
            <button className="font-bold" onClick={() => navigate("/signUp")}>
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
