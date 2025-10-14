import React, {
  useState,
  useRef,
  type JSX,
  useLayoutEffect,
  useCallback,
} from "react";
import { COMMANDS } from "./commands";
import { useAuth } from "../context/AuthContext";
import { useTypingEffect } from "../hooks/useTypingEffect";
import { TerminalProvider } from "../context/TerminalContext";

interface Line {
  type: "input" | "output";
  text: string | JSX.Element;
}

export default function Terminal() {
  const { user } = useAuth();

  const promptName = user?.username || "guest";
  const animatedPrompt = useTypingEffect(promptName, 150);
  const [promptVisible, setPromptVisible] = useState(true);

  const [lines, setLines] = useState<Line[]>([
    { type: "output", text: "Welcome to CoffeeCLI ☕" },
    { type: "output", text: "Type 'help' to get started." },
  ]);
  const [input, setInput] = useState("");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, []);

  useLayoutEffect(() => {
    scrollToBottom();
  }, [lines, scrollToBottom]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.toLowerCase().trim();

    if (trimmed === "clear") {
      setLines([]);
      setPromptVisible(true);
      return;
    }

    const entry = COMMANDS[trimmed] ?? COMMANDS.default;
    const {
      component: CommandComponent,
      mode = "append",
      requiresAuth,
      hideWhenAuth,
      hidePrompt,
    } = entry;

    const appendLine = (
      output: string | JSX.Element,
      overrideMode: "append" | "replace" = mode
    ) => {
      setLines((prev) => {
        const base = overrideMode === "replace" ? [] : prev;
        return [
          ...base,
          {
            type: "input",
            text: `${promptName}@coffeecli:~$ ${cmd}`,
          },
          { type: "output", text: output },
        ];
      });
    };

    if (requiresAuth && !user) {
      appendLine("⚠️ Please log in to use this command.", "append");
      setPromptVisible(true);
      return;
    }

    if (hideWhenAuth && user) {
      appendLine("ℹ️ You are already logged in.", "append");
      setPromptVisible(true);
      return;
    }

    setPromptVisible(!(hidePrompt ?? false));
    appendLine(<CommandComponent />);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    if (input.trim() === "") return;
    handleCommand(input);
    setInput("");
  };

  return (
    <TerminalProvider value={{ setPromptVisible, scrollToBottom }}>
      <div
        className="relative font-mono text-orange-400 p-6 text-left flex-grow w-full overflow-y-auto scrollbar-hide"
        style={{ whiteSpace: "pre-wrap" }}
        ref={scrollContainerRef}
      >
        <div className="flex flex-col min-h-full justify-end">
          {lines.map((line, i) => (
            <div key={i}>{line.text}</div>
          ))}

          {promptVisible && (
            <div className="flex mt-2">
              <span className="text-orange-400">
                {user ? (
                  <span className="text-green-400">{animatedPrompt}</span>
                ) : (
                  <span className="text-zinc-500">guest</span>
                )}
                @coffeecli:~$
              </span>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                className="bg-transparent text-orange-400 outline-none w-full caret-orange-400"
                autoFocus
              />
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>
    </TerminalProvider>
  );
}
