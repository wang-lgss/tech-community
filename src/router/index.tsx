import { createBrowserRouter } from "react-router-dom";
// 入口
import App from "../App";
// 首页
import HomePage from '../pages/HomePage';
// 不同功能页
import Article from '../pages/Article';
import Activity from '../pages/Activity';
import Question from '../pages/Question';
import Classroom from '../pages/Classroom';
import Document from '../pages/Document';
// 404页面
import NotFoundPage from "../components/404";
// 路由配置
const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: "/article/:id",
                element: <Article />,
            },
            {
                path: "/question",
                element: <Question />,
            },
            {
                path: "/classroom",
                element: <Classroom />,
            },
            {
                path: "/activity",
                element: <Activity />,
            },
            {
                path: "/document",
                element: <Document />,
            },
        ],
    },
    {
        path: "*",
        element: <NotFoundPage />,
    },
])


export default router;
