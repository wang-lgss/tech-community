# tech-community

一个开发者社区前端原型（仿 CSDN / Unity 开发者社区风格），使用 React + TypeScript 构建的单页应用。

## 技术栈

- **框架**：React 19 + TypeScript 5.9 + Vite 7
- **路由**：React Router v7
- **状态管理**：Redux Toolkit + React Redux
- **UI 组件**：Ant Design 5（当前仅用于 404 页面）
- **HTTP**：axios
- **Mock 后端**：json-server（数据源 `data.json`）

## 功能

- 首页：顶栏搜索、轮播图、文章列表、分类导航、排行榜
- 文章详情页：文章内容 + 三级评论（评论 / 回复 / 回复某人）
- 文章点赞（Redux 管理）
- 404 页面

> 其余模块（问答 / 课堂 / 活动 / 文档）当前为占位页。

## 项目结构

```
src/
├── main.tsx                    # 入口
├── App.tsx                     # 根布局（挂载时拉取文章）
├── router/index.tsx            # 路由配置
├── store/                      # Redux（articles 模块）
├── components/404/             # 404 页面
└── pages/
    ├── HomePage/               # 首页（HomeTop / HomeMiddle / HomeBottom）
    ├── Article/                # 文章详情 + 评论区
    └── Activity|Classroom|Document|Question/   # 占位页
```

## 运行

```bash
npm install
```

本项目前端请求全部指向 `http://localhost:3000`（json-server），**需要先启动 mock 后端**：

```bash
# 终端 1：启动 mock 后端（json-server，监听 3000）
npm run serve

# 终端 2：启动前端（Vite，监听 5173）
npm run dev
```

浏览器访问 <http://localhost:5173>。

## 其它脚本

```bash
npm run build     # 类型检查 + 构建产物
npm run preview   # 预览构建产物
npm run lint      # ESLint 检查
```

## 数据说明

- `data.json` 为 mock 数据源，包含 `articles` / `articlesAbout` / `comments` 三份数据，通过 id 相互关联。
- 前端与后端的交互目前只做读取，点赞与评论提交仅在前端内存中生效，刷新后不持久化。
