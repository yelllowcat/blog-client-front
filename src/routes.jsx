import App from "./App";
import ErrorPage from "./components/ErrorPage";
import Homepage from "./components/HomePage";
import LoginPage from "./components/LoginPage";
const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true, 
        element: <LoginPage />,
      },
      {
        path: "Homepage", 
        element: <Homepage />,
      },
    ],
  },
];

export default routes;