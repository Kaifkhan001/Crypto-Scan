import { createContext, useContext } from "react";

type AppContextType = {
    currentChain: 'SOL' | 'BTC' | 'ETH' | 'POLY',
    publicKey: string | null,
    value: string,
    slot: string,
    isLoading: boolean;
    setPublicKey: (value: string) => void;
    setValue: (value: string) => void;
    setslot: (value: string) => void;
    setCurrentChain: (value: 'SOL' | 'BTC' | 'ETH' | 'POLY') => void;
    setIsLoading: (value: boolean) => void;
}

export const AppContext = createContext<AppContextType | null>(null);

const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};


export default useApp;