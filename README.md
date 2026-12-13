# SofiaStudio — 个人简历 & 作品集网站

一个面向个人品牌展示的单页作品集网站，采用 **React + TypeScript + Vite** 构建，
视觉风格为粗黑描边、硬阴影、高饱和色块的扁平插画风格。

> 品牌名：SofiaStudio
> 作者：So-sofia
> 仓库：https://github.com/So-sofia/SoSofia-Portfolio

---

## ✨ 项目简介

本项目是一个个人简历 / 作品集落地页，包含以下模块：

- **Navbar**：顶部导航栏，锚点跳转
- **Hero**：首屏个人介绍（姓名、职位、头像、主视觉）
- **Portfolio**：作品展示区
- **Services**：服务 / 能力介绍区
- **Footer**：页脚联系方式
- **Modals**：弹窗组件（含「自定义资料」弹窗，可在线修改个人照片 URL 等信息）

所有个人内容集中在 `src/data/portfolioData.ts`，修改文案、作品、头像地址等
优先改这个文件，无需改动组件逻辑。

---

## 🛠 技术栈

- **React 18** + **TypeScript**
- **Vite** 构建工具
- **CSS**（`src/index.css`，全局样式）
- 纯前端静态站点，无后端依赖

---

## 📁 目录结构

```
.
├── public/                  # 静态资源（图片、favicon 等，可选）
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Portfolio.tsx
│   │   ├── Services.tsx
│   │   ├── Footer.tsx
│   │   ├── Modals.tsx
│   │   └── Illustrations.tsx
│   ├── data/
│   │   └── portfolioData.ts # 所有个人内容 / 数据配置
│   ├── index.css            # 全局样式
│   └── main.tsx             # 应用入口
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .gitignore
└── README.md
```

> 说明：`public/` 与 `src/assets/` 如尚未创建，可按需新增；
> 头像图片建议放在 `public/` 或 `src/assets/` 并在 `portfolioData.ts` 中引用。

---

## 🚀 本地运行

### 环境要求

- **Node.js** 18 或更高版本（推荐 LTS）
- **npm**（随 Node 一起安装）

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

启动后在浏览器打开终端提示的地址（默认 `http://localhost:5173`，
本项目曾使用 `http://localhost:3000`，以实际输出为准）。

### 构建生产版本

```bash
npm run build
```

构建产物会输出到 `dist/` 目录。

### 本地预览构建结果

```bash
npm run preview
```

---

## 📝 如何修改个人信息

1. 打开 `src/data/portfolioData.ts`。
2. 修改姓名、职位、简介、作品列表、服务项、联系方式等字段。
3. 头像：修改 `avatarUrl` 字段，可填：
   - 本地图片路径（如 `/avatar.png`，图片放在 `public/`）
   - 或在线图片 URL
4. 保存后开发服务器会自动热更新，刷新页面查看效果。

---

## 🌐 部署

构建后的 `dist/` 是纯静态文件，可直接部署到：

- **GitHub Pages**
- **Vercel** / **Netlify**
- **Cloudflare Pages**
- 任意静态托管服务器

以 Vercel / Netlify 为例：

- Build command：`npm run build`
- Output directory：`dist`

---

## 🔄 Git 工作流（后续更新）

每次修改完成后：

```bash
git add .
git commit -m "描述本次修改"
git push
```

克隆到新电脑 / 交给另一个 AI 继续开发：

```bash
git clone https://github.com/So-sofia/SoSofia-Portfolio.git
cd SoSofia-Portfolio
npm install
npm run dev
```

---

## 📌 交接给 AI 继续创作的提示

如果将本项目导入另一个 AI 工具（如 Trae、Cursor、Claude 等），
建议先让它阅读本 README，并说明：

- 这是 React + TypeScript + Vite 单页作品集，纯前端。
- 所有文案与数据在 `src/data/portfolioData.ts`。
- 视觉风格：粗黑描边、硬阴影、高饱和色块（红 / 蓝 / 黄）、圆角黑框扁平插画。
- 头像方向：只参考本人脸部特征的大头职业插画，保留职业感，不要场景道具。
- 运行命令：`npm install` → `npm run dev`。

---

## 📄 License

本项目为个人作品集，仅供学习与个人展示使用。
