import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router-dom";

const routes = [
    { path: "/button", label: "Ejercicio: Botón Custom" },
    { path: "/login", label: "Ejercicio: Login" },
    { path: "/signup", label: "Ejercicio: Sign Up" },
];

const RoutesList = () => {
    return (
        <>
            <Typography variant="h6" align="center" sx={{ mb: 2 }}>
                Ejercicios
            </Typography>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                }}
            >
                <List>
                    {routes.map((route) => (
                        <ListItem key={route.path} disablePadding>
                            <ListItemButton component={RouterLink} to={route.path}>
                                <RadioButtonUncheckedIcon sx={{ mr: 1, color: "primary.main" }} />
                                <ListItemText primary={route.label} />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>
            </Box>
        </>
    );
};

export default RoutesList;
