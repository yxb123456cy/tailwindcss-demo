# 壁纸馆 · PC 壁纸 Demo

基于 **Vue 3 + TypeScript + Vite + Tailwind CSS v4** 的 PC 端壁纸浏览 Demo，使用项目内置的 10 张壁纸作为示例资源。

## 功能

- **分类与搜索**：左侧分类栏（二次元 / 人物 / 氛围）、关键词搜索（标题、副标题、标签）
- **收藏**：卡片与预览弹窗均可收藏，数据持久化在浏览器 `localStorage`
- **卡片网格**：响应式 2 / 3 / 4 列，悬浮放大 + 操作按钮
- **大图预览**：点击卡片打开灯箱，支持 `←` / `→` 切换、`Esc` 关闭、点击遮罩关闭，可下载原图

## 技术栈

- Vue 3 `<script setup>` + TypeScript
- Vite 8（含仅在开发模式启用的 DevTools）
- Tailwind CSS v4（`@tailwindcss/vite` 插件，无 `tailwind.config.*`，配置在 CSS 中）
- Prettier + `prettier-plugin-tailwindcss`
- `vite-plugin-compression2`：构建时生成 `.gz` / `.br` 预压缩文件

## 开始使用

```bash
pnpm install
pnpm dev
```

### 常用命令

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 启动开发服务器（HMR） |
| `pnpm build` | `vue-tsc -b` 类型检查并构建生产包 |
| `pnpm preview` | 本地预览生产构建 |
| `pnpm exec prettier --write .` | 格式化代码（按 `.prettierrc`） |

## 目录结构

```
src/
├── App.vue                     # 页面主体：筛选、搜索、收藏、网格、灯箱状态
├── main.ts                     # 入口，挂载 App 并引入全局样式
├── style.css                   # Tailwind 入口 + 全局滚动条/选中样式
├── data/wallpapers.ts          # 壁纸数据（标题、分类、标签、图片引入）
├── components/
│   ├── WallpaperCard.vue       # 壁纸卡片
│   └── WallpaperLightbox.vue   # 大图预览弹窗
└── assets/images/              # 壁纸图片资源
```

## 部署说明

`pnpm build` 会在 `dist/` 中生成 `.gz` 和 `.br` 预压缩文件。静态服务器（如 nginx）需开启 `gzip_static on` 并配置 Brotli 静态文件支持，才能真正返回压缩产物。
