import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";

import ShareLayout from "./pages/ShareLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Error from "./pages/Error";
import Car from "./pages/Car";

import { loader as carLoader } from "./pages/Car";

import { action as getInTouchAction } from "./components/GetInTouch";

const router = createBrowserRouter([
    {
        path: "/",
        element: <ShareLayout />,
        errorElement: <Error />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "/about",
                element: <About />,
            },
            {
                path: "/contact",
                element: <Contact />,
                action: getInTouchAction,
            },
            {
                path: "/car/:id",
                element: <Car />,
                loader: carLoader,
            },
        ],
    },
]);

const App = () => {
    return (
        <main>
            <RouterProvider router={router} />
        </main>
    );
};

export default App;
