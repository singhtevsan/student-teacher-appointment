import { createBrowserRouter, RouterProvider } from "react-router-dom"
import AppLayout from "./AppLayout";
// import Login from "./Login";
import Main from "./Main";
import TeacherAppointment from "./TeacherAppointment";
import Teachers from "./Teachers";
import Submition from "./Submition";
import About from "./About";

const Body = () => {

    const appRouter = createBrowserRouter([
        // {
        //     path: '/',
        //     element: <Login/>
        // },
        {
            path: '/',
            element: <AppLayout />,
            children: [
                {
                    path: '/',
                    element: <Main />
                },
                {
                    path: '/teachers/:type',
                    element: <Teachers />
                },
                {
                    path: '/teacher/:type/:id',
                    element: <TeacherAppointment />
                },
                {
                    path: '/student/submit',
                    element: <Submition />
                },
                {
                    path: '/about',
                    element: <About />
                }
            ]
        }
    ])
    return (
        <RouterProvider router={appRouter} />
    )
};

export default Body;