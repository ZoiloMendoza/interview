import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { useNumber } from "../hooks/userNumber.tsx";
import Button, { TColor } from "./Button.tsx";

type ButtonId = "#1" | "#2" | "#3" | "#4";

const CountButton = () => {
    const { number, increment, decrease, setNumber } = useNumber();
    const [loadingId, setLoadingId] = useState<ButtonId | null>(null);

    const run = (id: ButtonId, action: () => void) => {
        setLoadingId(id);
        setTimeout(() => {
            action();
            setLoadingId(null);
        }, 500);
    };

    const buttons: { id: ButtonId; text: string; color: TColor; action: () => void }[] = [
        {
            id: "#1" as ButtonId,
            text: "Incrementar 1",
            color: "primary",
            action: () => increment(1),
        },
        {
            id: "#2" as ButtonId,
            text: "increment(10)",
            color: "primary",
            action: () => increment(10),
        },
        {
            id: "#3" as ButtonId,
            text: "decrease(8)",
            color: "secondary",
            action: () => decrease(8),
        },
        {
            id: "#4" as ButtonId,
            text: "setNumber(10)",
            color: "danger",
            action: () => setNumber(10),
        },
    ];

    return (
        <Box sx={{ textAlign: "center", mt: 4 }}>
            <Typography variant="h5" sx={{ mb: 2 }}>
                Ejemplo con Hook useNumber
            </Typography>

            <Typography variant="h5" sx={{ mb: 2 }}>
                Número: {number}
            </Typography>

            <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
                {buttons.map((btn) => (
                    <Button
                        key={btn.id}
                        text={btn.text}
                        color={btn.color}
                        loading={loadingId === btn.id}
                        onClick={() => run(btn.id, btn.action)}
                    />
                ))}
            </Box>
        </Box>
    );
};

export default CountButton;
