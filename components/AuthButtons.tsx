"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Profile = {
  email: string | null;
  username: string | null;
};

export default function AuthButtons() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const getSession = async () => {
      const { data } = await supabase.auth.getUser();
      if (isMounted) {
        const user = data.user;
        setProfile({
          email: user?.email ?? null,
          username: (user?.user_metadata as any)?.username ?? null,
        });
      }
    };
    getSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user;
      setProfile({
        email: user?.email ?? null,
        username: (user?.user_metadata as any)?.username ?? null,
      });
    });
    return () => {
      isMounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const login = async () => {
    const email = prompt("Enter your email to login via OTP");
    if (!email) return;
    setLoading(true);
    const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.origin } });
    setLoading(false);
    if (error) {
      alert(error.message);
    } else {
      alert("Check your email for the login link");
    }
  };

  const logout = async () => {
    setLoading(true);
    await supabase.auth.signOut();
    setLoading(false);
  };

  return (
    <div className="flex items-center gap-3">
      {profile?.email ? (
        <>
          <span className="text-sm text-gray-600">Welcome, {profile.username || profile.email}</span>
          <button
            onClick={logout}
            disabled={loading}
            className="inline-flex items-center rounded-lg bg-gray-900 text-white px-4 py-2 text-sm font-medium hover:bg-black/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 disabled:opacity-50"
          >
            Logout
          </button>
        </>
      ) : (
        <button
          onClick={login}
          disabled={loading}
          className="inline-flex items-center rounded-lg bg-blue-600 text-white px-4 py-2 text-sm font-medium hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50"
        >
          {loading ? "Loading..." : "Login"}
        </button>
      )}
    </div>
  );
}


