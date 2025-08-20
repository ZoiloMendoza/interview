import "frontier-css/css/frontier.css";
import ReactDOM from "react-dom/client";
import { Toast } from "react-frontier";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { CountButton, LoginForm, RoutesList, SignUpForm } from "./components/index.ts";
import { NumberProvider } from "./hooks/userNumber.tsx";
const Router = createBrowserRouter([
    { path: "/", element: <RoutesList /> },
    { path: "/login", element: <LoginForm /> },
    { path: "/signup", element: <SignUpForm /> },
    {
        path: "/button",
        element: (
            <NumberProvider>
                <CountButton />
            </NumberProvider>
        ),
    },
]);

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);

root.render(
    <Toast.Provider defaultOptions={{ duration: 8000 }}>
        <RouterProvider router={Router} />
    </Toast.Provider>
);
