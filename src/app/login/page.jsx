"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const email = form.get("email")?.trim();
    const password = form.get("password");

    if (!email || !password) {
      toast.error("Email and password are required");
      return;
    }

    setLoading(true);
    const { error } = await authClient.signIn.email({ email, password });
    setLoading(false);

    if (error) {
      toast.error(error.message || "Login failed. Check your email and password.");
      return;
    }

    toast.success("Welcome back to TogetherWe!");
    router.push("/upcoming-events");
    router.refresh();
  };

  const handleSocial = async (provider) => {
    const { error } = await authClient.signIn.social({
      provider,
      callbackURL: `${window.location.origin}/upcoming-events`,
    });
    if (error) toast.error(error.message || `${provider} login failed`);
  };

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <div className="card bg-base-100 shadow-xl">
        <form className="card-body" onSubmit={handleLogin}>
          <h1 className="text-3xl font-black tracking-tight text-center">Login</h1>

          <label className="form-control">
            <span className="label-text font-semibold">Email</span>
            <input name="email" type="email" required placeholder="you@example.com" className="input input-bordered w-full" />
          </label>

          <label className="form-control">
            <span className="label-text font-semibold">Password</span>
            <input name="password" type="password" required placeholder="Your password" className="input input-bordered w-full" />
          </label>

          <button type="submit" className="btn btn-success text-white mt-4" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

          <div className="divider">OR</div>
          <button type="button" className="btn btn-outline" onClick={() => handleSocial("google")}>
            Continue with Google
          </button>
          <button type="button" className="btn btn-outline" onClick={() => handleSocial("github")}>
            Continue with GitHub
          </button>

          <p className="text-center text-sm mt-4">
            New to TogetherWe?{" "}
            <Link href="/register" className="link link-success font-semibold">
              Register
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}
