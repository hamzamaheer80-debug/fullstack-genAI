import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router";
import Protected from "./features/auth/components/protected"

// each page is loaded only when it is opened (smaller first download)
const Login = lazy(() => import("./features/auth/pages/login"))
const Register = lazy(() => import("./features/auth/pages/register"))
const Home = lazy(() => import("./features/interview/pages/home"))
const Interview = lazy(() => import("./features/interview/pages/interview"))

const page = (el) => (
    <Suspense fallback={<main className='loading-screen' aria-busy="true"><h1>Loading...</h1></main>}>
        {el}
    </Suspense>
)

export const router = createBrowserRouter([
    {
        path: "/login",
        element: page(<Login />)
    },
    {
        path: "/register",
        element: page(<Register />)
    },
    {
        path: "/",
        element: <Protected>{page(<Home />)}</Protected>
    },
    {
        path: "/interview/:interviewId",
        element: <Protected>{page(<Interview />)}</Protected>
    }
])
