# Love521

使用 Vue 3 和 Vite 构建的独立首页。请使用 Node.js 20.19 及以上的 20.x 版本，或 Node.js 22.12 及以上版本。

在本目录下安装依赖并启动开发服务器。

```sh
npm ci
npm run dev
```

运行 `npm run build` 生成静态文件，运行 `npm run preview` 在本地预览构建结果。
发布时使用 `dist/` 中的内容，资源路径支持子目录部署。

- 在 `src/App.vue` 修改打字文案，使用 `\n` 换行。
- 在 `src/components/LoveClock.vue` 修改姓名和相恋起点。原站按浏览器本地时间从 2013 年 1 月 31 日 21 时 04 分开始计时。
- 背景照片和心形字体保存在 `src/assets/`。百度统计沿用原站标识，仅在生产构建且域名为 `love521.top` 或 `www.love521.top` 时加载。
