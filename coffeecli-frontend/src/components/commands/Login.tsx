import React, { useState, type KeyboardEvent } from "react";
import { isAxiosError } from "axios";
import api from "../../api/api";
import { useAuth } from "../../context/AuthContext";
import { useTerminal } from "../../context/TerminalContext";

const Login: React.FC = () => {
  const { setUser } = useAuth();
  const { setPromptVisible, scrollToBottom } = useTerminal();

  const steps = [
    { key: "email", label: "enter email", type: "email" },
    { key: "password", label: "enter password", type: "password" },
  ] as const;

  type StepKey = (typeof steps)[number]["key"];
  type FormState = Record<StepKey, string>;

  const [form, setForm] = useState<FormState>({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [currentStep, setCurrentStep] = useState(0);

  const handleLogin = async () => {
    const { email, password } = form;
    try {
      await api.post(
        "/auth/login",
        new URLSearchParams({username: email, password}),
        { withCredentials: true }
        // { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
      );
      const { data } = await api.get("/users/me");
      setUser(data);
      const displayName = data.username ?? data.email ?? email;
      setMessage(`✅ Successfully logged in as ${displayName}!`);
      setPromptVisible(true);
      scrollToBottom();
    } catch (err) {
      const detail = isAxiosError(err)
        ? err.response?.data?.detail ?? err.message
        : err instanceof Error
          ? err.message
          : "Unknown error occurred";
      setMessage(`❌ Login failed: ${detail}`);
      setPromptVisible(true);
      scrollToBottom();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    e.preventDefault();

    const step = steps[currentStep];
    if (!step) return;

    const value = form[step.key].trim();
    if (!value) return;

    if (currentStep < steps.length - 1) {
      setCurrentStep((index) => index + 1);
    } else {
      handleLogin();
    }
  };

  return (
    <div className="space-y-3 font-mono">
      <div className="text-orange-500">
        <strong>LOGIN:</strong>
      </div>

      {steps.map((step, index) => {
        const value = form[step.key];

        if (index < currentStep) {
          return (
            <div key={step.key} className="text-orange-300">
              ➜ {step.label}:{" "}
              <span className="text-zinc-500">
                {step.key === "password" ? "•".repeat(value.length) : value}
              </span>
            </div>
          );
        }

        if (index === currentStep) {
          return (
            <label key={step.key} className="block text-orange-300">
              ➜ {step.label}:
              <input
                type={step.type}
                placeholder={step.type}
                value={value}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, [step.key]: e.target.value }))
                }
                onKeyDown={handleKeyDown}
                className="mt-1 w-full bg-transparent outline-none text-orange-300"
              />
            </label>
          );
        }

        return null; 
      })}

      {message && <div className="text-sm mt-3 text-green-400">{message}</div>}
    </div>
  );
};

export default Login;
