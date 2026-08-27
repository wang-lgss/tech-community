import { createSlice, type PayloadAction, type ThunkAction } from "@reduxjs/toolkit";
import axios from "axios";
import type { AxiosResponse } from "axios";
import type { RootState } from "../index"; // 从上级目录导入 RootState

// 定义文章对象的类型
interface Article {
    userInfo: {
        userId: string,
        author: string,
        imgUrl: string
    },
    articleId: string,
    time: string,
    read: number,
    like: number,
    commentsNumber: number,
    title: string,
    content: string
}

// 定义 Redux 状态的类型
interface ArticlesState {
    articles: Article[];
}

const initialState: ArticlesState = {
    articles: [],
};

const articleSlice = createSlice({
    name: "articles",
    initialState,
    reducers: {
        setArticles: (state, action: PayloadAction<Article[]>) => {

            state.articles = action.payload;
        },
        handleLike: (state, action: PayloadAction<string>) => {
            const article = state.articles.find(article => article.articleId === action.payload);
            if (article) {
                article.like += 1;
            }
        }
    },
});

export const { setArticles, handleLike } = articleSlice.actions;

// 定义异步 action 的类型
export const fetchArticles = (): ThunkAction<
    void,
    RootState,
    unknown,
    PayloadAction<Article[]>
> => {
    return async (dispatch) => {
        try {
            /*这一段规定了response.data的类型是Article[]
            AxiosResponse是一个接口具体结构如下
            interface AxiosResponse<T = any> {
                data: T;          // 响应数据（核心部分）
                status: number;   // HTTP 状态码（如 200、404）
                statusText: string; // 状态消息（如 "OK"）
                headers: any;     // 响应头
                config: AxiosRequestConfig; // 请求配置
                request?: any;    // 底层 HTTP 请求对象（如 XMLHttpRequest）
            }*/
            const response: AxiosResponse<Article[]> = await axios.get(
                "http://localhost:3000/articles"
            );
            dispatch(setArticles(response.data));
        } catch (error) {
            console.error("Error fetching articles:", error);
            // 可以在这里 dispatch 一个错误处理的 action
        }
    };
};

export default articleSlice.reducer;