import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const [isAllowed, setIsAllowed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAccess();
    const { data: listener } = supabase.auth.onAuthStateChange(() => {
      checkAccess(); // 🔥 re-check on logout/login
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const checkAccess = async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) {
      setIsAllowed(false);
      setIsLoading(false);
      return;
    }
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", data.user.id)
      .single();
    if (profile?.role === role) {
      setIsAllowed(true);
    } else {
      setIsAllowed(false);
    }
    setIsLoading(false);
  };
  if (isLoading) return <p>Loading...</p>;

  if (!isAllowed) return <Navigate to="/login" />;

  return children;
}
