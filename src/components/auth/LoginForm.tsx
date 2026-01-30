"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setError("Invalid email or password");
      setLoading(false);
      return;
    }

    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[var(--color-page-bg)]">
      <div className="w-full max-w-[1440px] flex min-h-screen">
        {/* LEFT - FORM */}
        <div className="w-full md:w-[720px] flex justify-center items-center bg-[var(--color-form-bg)]">
          <div className="w-full max-w-[576px] px-4 sm:px-8 py-12">
            <h1 className="text-xl font-bold leading-[125%] text-[var(--color-title)] mb-3">
              Welcome back
            </h1>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              {/* Email */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium leading-[150%] text-[var(--color-title)]">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                  className="h-[44px] px-4 border border-[var(--color-muted)] rounded-lg text-sm leading-[125%] font-normal text-[var(--color-title)] placeholder:text-[var(--color-placeholder)] focus:outline-none"
                />
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium leading-[150%] text-[var(--color-title)]">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••"
                  required
                  className="h-[44px] px-3 border border-[var(--color-muted)] rounded-md text-sm leading-[125%] font-normal text-[var(--color-title)] placeholder:text-[var(--color-placeholder)] focus:outline-none"
                />
              </div>

              {/* Remember */}
              <div className="flex items-center gap-2 my-2">
                <input
                  id="remember"
                  type="checkbox"
                  className="h-4 w-4 rounded-sm border border-[var(--color-muted)] bg-white accent-[var(--color-primary)] focus:outline-none appearance-none checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)] relative cursor-pointer"
                />
                <label
                  htmlFor="remember"
                  className="text-sm font-medium text-[var(--color-placeholder)] cursor-pointer"
                >
                  Remember me
                </label>
              </div>

              {/* Error */}
              {error && <p className="text-sm text-red-600">{error}</p>}

              {/* CTA */}
              <button
                type="submit"
                disabled={loading}
                className="h-[44px] bg-[var(--color-primary)] text-white rounded-lg text-sm font-medium leading-[150%] hover:opacity-90 transition disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT - BLUE */}
        <div className="hidden md:flex w-[720px] bg-[var(--color-primary-bg)] justify-center items-center">
          <div className="max-w-[576px] text-white px-4">
            <h2 className="text-[32px] font-semibold mb-[20px]">ticktock</h2>
            <p className="text-sm leading-relaxed opacity-90">
              Introducing ticktock, our cutting-edge timesheet web application
              designed to revolutionize how you manage employee work hours. With
              ticktock, you can effortlessly track and monitor employee
              attendance and productivity from anywhere, anytime, using any
              internet-connected device.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
