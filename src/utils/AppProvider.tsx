import React, {  useState } from "react";
import { AppContext } from "./UseApp";

export const AppProvider = ({ children }: { children : React.ReactNode}) => {
    const [publicKey, setPublicKey] = useState<string | null>(null);
    const [currentChain, setCurrentChain] = useState<'SOL' | 'BTC' | 'ETH' | 'POLY'>('SOL');
    const [value, setValue] = useState('');
    const [slot, setslot] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // const setPBKey = (value : string) => setpublicKey(value);
    // const setvl = (value : string ) => setValue(value);
    // const setSlot = (value: string) => setslot(value);
    // const setCurrChain = (value: 'SOL' | 'BTC' | 'ETH' | 'POLY') => setCurrentChain(value);

    return (
        <AppContext.Provider value={{ publicKey, setPublicKey, value, setValue, slot, setslot, currentChain, setCurrentChain, isLoading, setIsLoading  }}>
        { children }
        </AppContext.Provider>
    )
}


