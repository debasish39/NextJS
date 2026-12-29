"use client";

import { useSignUp } from "@clerk/nextjs";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthLayout from "../components/AuthLayout";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { toast } from "sonner";

export default function SignUp() {
  const { signUp, isLoaded } = useSignUp();
  const router = useRouter();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  /* ================= PASSWORD SIGNUP ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isLoaded) return;

    setLoading(true);

    try {
      await signUp.create({
        firstName: form.firstName,
        lastName: form.lastName,
        emailAddress: form.email,
        password: form.password,
      });

      await signUp.prepareEmailAddressVerification({
        strategy: "email_code",
      });

      toast.success("Verification code sent 📩");
      router.push("/verify"); // redirect properly
    } catch (err) {
      toast.error(err.errors?.[0]?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  /* ================= GOOGLE ================= */
  const handleGoogle = async () => {
    if (!isLoaded) return;

    await signUp.authenticateWithRedirect({
      strategy: "oauth_google",
      redirectUrl: "/sso-callback",
      redirectUrlComplete: "/",
    });
  };

  /* ================= GITHUB ================= */
  const handleGithub = async () => {
    if (!isLoaded) return;

    await signUp.authenticateWithRedirect({
      strategy: "oauth_github",
      redirectUrl: "/sso-callback",
      redirectUrlComplete: "/",
    });
  };

  return (
    <AuthLayout title="Create Account">
      <div className="bg-black/60 backdrop-blur-2xl rounded-3xl p-8 space-y-6">

        {/* Social Login */}
        <button
          type="button"
          onClick={handleGoogle}
          className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-white text-black"
        >
          <FcGoogle size={20} />
          Continue with Google
        </button>

        <button
          type="button"
          onClick={handleGithub}
          className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-black border border-white/10"
        >
          <FaGithub size={20} />
          Continue with GitHub
        </button>

        <div className="flex items-center gap-3 text-gray-500 text-xs">
          <div className="flex-1 h-px bg-white/10" />
          OR
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            placeholder="First Name"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10"
            onChange={(e) =>
              setForm({ ...form, firstName: e.target.value })
            }
          />

          <input
            placeholder="Last Name"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10"
            onChange={(e) =>
              setForm({ ...form, lastName: e.target.value })
            }
          />

          <input
            type="email"
            required
            placeholder="Email address"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-red-500 to-red-600 text-white"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <div className="pt-4 border-t border-white/10 text-center text-sm">
            <span className="text-gray-400">
              Already have an account?{" "}
            </span>
            <Link
              href="/sign-in"
              className="text-red-400 hover:text-red-300"
            >
              Sign In
            </Link>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
}