import { createContext, useContext } from "react";

type TerminalContextValue = {
    setPromptVisible : (visible : boolean) => void;
    scrollToBottom: () => void;

};

const TerminalCtx = createContext<TerminalContextValue | undefined>(undefined);

export const TerminalProvider = TerminalCtx.Provider;

export const useTerminal = () => {
    const ctx = useContext(TerminalCtx);
    if (!ctx) {
        throw new Error("useTerminal must be used within <TerminalProvider>");
    }
    return ctx;
    
}
