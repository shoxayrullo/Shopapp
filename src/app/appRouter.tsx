import {createBrowserRouter, Navigate, Outlet, type RouteObject} from "react-router-dom";
import BaseLayout from "./layouts/BaseLayout";
import {LoginPage} from "../pages/Login";
import {DashboardPage} from "../pages/Dashboard";
import ErrorPage from "../pages/Error";
import {AuthForm} from "../features/Auth";
import {RegistrationForm} from "../features/Registration";
import {RecoveryForm} from "../features/Recovery";
import {AuthProvider} from "./providers/AuthProvider";
import Basket from "../entities/Basket";
import NewOrder from "../entities/NewOrder";
import EditProfile from "../entities/EditProfile";
import DetailCard from "../entities/DetailCard";






const privateRoutes: RouteObject[] = [
    { path: '/', element: <Navigate to="/login" replace /> },
    { path: 'dashboard', element: <DashboardPage /> },
    {path: 'basket', element: <Basket/>},
    {path: 'dashboard/:id', element: <DetailCard/>},
    {path: 'order', element: <NewOrder/>},
    {path: 'login/profile', element: <LoginPage/>}

];
const appRouter = createBrowserRouter([
    {
        element: <AuthProvider><Outlet/></AuthProvider>,
        children: [
            {
                path: '/login',
                element: <LoginPage/>,
                children: [
                    {index: true, element: <Navigate to={'auth'}/>},
                    {path: 'auth', element: <AuthForm/>},
                    {path: 'registration', element: <RegistrationForm/>},
                    {path: 'recovery', element: <RecoveryForm/>},
                    {path: 'profile', element: <EditProfile/>},
                ]
            },
            {
                element: <BaseLayout/>,
                children: privateRoutes,
                errorElement: <ErrorPage/>
            }
        ]
    },
]);
export default appRouter;