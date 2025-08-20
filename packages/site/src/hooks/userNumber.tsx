import { createContext, useContext, useState } from "react";

type NumberContextType = {
    number: number;
    increment: (value?: number) => void;
    decrease: (value?: number) => void;
    setNumber: (value: number) => void;
};

const NumberContext = createContext<NumberContextType | undefined>(undefined);

export const NumberProvider = ({ children }) => {
    const [number, setNumberState] = useState(0);

    const increment = (value: number = 1) => setNumberState((prev) => prev + value);
    const decrease = (value: number = 1) => setNumberState((prev) => prev - value);
    const setNumber = (value: number) => setNumberState(value);

    return (
        <NumberContext.Provider value={{ number, increment, decrease, setNumber }}>{children}</NumberContext.Provider>
    );
};

export const useNumber = () => {
    const ctx = useContext(NumberContext);
    if (!ctx) throw new Error("useNumber debe usarse dentro de NumberProvider");
    return ctx;
};
