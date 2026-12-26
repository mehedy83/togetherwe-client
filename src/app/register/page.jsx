"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const name = form.get("name")?.trim();
    const email = form.get("email")?.trim();
    const photoURL = form.get("photoURL")?.trim();
    const password = form.get("password") || "";

    if (!name || !email || !photoURL || !password) {
      toast.error("All fields are required");
      return;
    }

    if (password.length < 6 || !/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
      toast.error(
        "Password must be at least 6 characters with an uppercase and a lowercase letter"
      );
      return;
    }

    setLoading(true);
    const { error } = await authClient.signUp.email({
      name,
      email,
      password,
      image: photoURL,
    });
    setLoading(false);

    if (error) {
      toast.error(error.message || "Registration failed. Please try again.");
      return;
    }

    toast.success("Account created. Welcome to TogetherWe!");
    router.push("/upcoming-events");
    router.refresh();
  };

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <div className="card bg-base-100 shadow-xl">
        <form className="card-body" onSubmit={handleRegister}>
          <h1 className="text-3xl font-black tracking-tight text-center">Register</h1>

          <label className="form-control">
            <span className="label-text font-semibold">Name</span>
            <input name="name" type="text" required placeholder="Your name" className="input input-bordered w-full" />
          </label>

          <label className="form-control">
            <span className="label-text font-semibold">Email</span>
            <input name="email" type="email" required placeholder="you@example.com" className="input input-bordered w-full" />
          </label>

          <label className="form-control">
            <span className="label-text font-semibold">Photo URL</span>
            <input name="photoURL" type="url" required placeholder="https://..." className="input input-bordered w-full" />
          </label>

          <label className="form-control">
            <span className="label-text font-semibold">Password</span>
            <input name="password" type="password" required placeholder="Uppercase + lowercase + 6 characters" className="input input-bordered w-full" />
          </label>

          <button type="submit" className="btn btn-success text-white mt-4" disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>

          <p className="text-center text-sm mt-4">
            Already have an account?{" "}
            <Link href="/login" className="link link-success font-semibold">
              Login
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}
