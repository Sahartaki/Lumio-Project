"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/client";

type Mode = "signup" | "login" | "reset";

export function AuthForm({
  mode,
  labels,
  redirectTo,
}: {
  mode: Mode;
  labels: {
    fullName?: string;
    email: string;
    password?: string;
    submit: string;
  };
  redirectTo: string;
}) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);
    setMessage(null);

    const supabase = createClient();

    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName } },
      });
      if (error) setError(error.message);
      else router.push(redirectTo);
    } else if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) setError(error.message);
      else {
        router.push(redirectTo);
        router.refresh();
      }
    } else {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback`,
      });
      if (error) setError(error.message);
      else setMessage("ok");
    }

    setPending(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {mode === "signup" && (
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink/80">
            {labels.fullName}
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl border border-ink/15 px-4 py-2.5 outline-none focus:border-purple"
          />
        </div>
      )}

      <div>
        <label className="mb-1.5 block text-sm font-medium text-ink/80">
          {labels.email}
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-ink/15 px-4 py-2.5 outline-none focus:border-purple"
          dir="ltr"
        />
      </div>

      {mode !== "reset" && (
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink/80">
            {labels.password}
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-ink/15 px-4 py-2.5 outline-none focus:border-purple"
            dir="ltr"
          />
        </div>
      )}

      {error && <p className="text-sm text-coral">{error}</p>}
      {message && <p className="text-sm text-teal">✓</p>}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-purple px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-dark disabled:opacity-50"
      >
        {labels.submit}
      </button>
    </form>
  );
}
