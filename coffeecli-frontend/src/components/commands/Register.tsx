import api from "../../api/api";
import { useState, type KeyboardEvent } from "react";
import { useTerminal } from "../../context/TerminalContext";

const steps = [
  { key: "username", label: "enter username", type: "text" },
  { key: "email", label: "enter email", type: "email" },
  { key: "password", label: "enter password", type: "password" },
] as const;

type StepKey = (typeof steps)[number]["key"];
type FormState = Record<StepKey, string>;

export function Register() {
  const [message, setMessage] = useState("");
  const [form, setForm] = useState<FormState>({
    username: "",
    email: "",
    password: "",
  });
  const [currentStep, setCurrentStep] = useState(0);
  const { setPromptVisible, scrollToBottom } = useTerminal();

  const handleRegister = async () => {
    const { username, email, password } = form;
    try {
      await api.post("/auth/register", {
        username,
        email,
        password,
      });
      setMessage("Registration successful! You can now log in.");
      setPromptVisible(true);
      scrollToBottom();
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Registration failed. Please try again.";
      setMessage(errorMessage);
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
      handleRegister();
    }
  };

  return (
  <div className="space-y-3 font-mono">
    <div className="text-orange-500"><strong>REGISTER:</strong></div>

    {steps.map((step, index) => {
      const value = form[step.key];

      if (index < currentStep) {
        return (
          <div key={step.key} className="text-orange-300">
            ➜ {step.label}: <span className="text-zinc-500">{step.key === "password" ? "•".repeat(value.length) : value}</span>
          </div>
        );
      }

      if (index === currentStep) {
        return (
          <label key={step.key} className="block text-orange-300">
            ➜ {step.label}:
            <input
              type={step.type}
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

      return null; // future steps stay hidden until it’s their turn
    })}

    {message && <div className="text-sm mt-3 text-green-400">{message}</div>}
  </div>
);

}
