# SSG 实现、SEO 分析、代码降级与浏览器兼容性 —— 完整技术分析

---

## 一、SSG（Static Site Generation）实现原理

### 1.1 什么是 SSG

SSG 是在**构建阶段（build time）**将每个页面预先渲染为完整的 HTML 文件。与 CSR（Client-Side Rendering）和 SSR（Server-Side Rendering）的对比：

| 方案 | 渲染时机 | HTML 内容 | 需要服务器 | SEO 友好 |
|------|---------|-----------|-----------|---------|
| **CSR** | 浏览器运行时 | 空的 `<div id="root"></div>` | 不需要 | 差 — 爬虫看到空页面 |
| **SSR** | 每次请求时 | 完整 HTML | 需要 Node 服务器 | 好 |
| **SSG** | 构建时（一次性） | 完整 HTML | 不需要，静态托管即可 | 好 |

### 1.2 本项目的 SSG 三阶段构建流程

```
npm run build
  ├── 1) build:client   → vite build --outDir dist/client
  ├── 2) build:server   → vite build --ssr src/entry-server.jsx --outDir dist/server
  └── 3) prerender      → node scripts/prerender.mjs
```

**阶段 1：客户端构建**

- Vite 正常打包，产出 JS bundle、CSS、以及一个 `index.html` 模板
- `@vitejs/plugin-legacy` 在此阶段额外生成一份降级 JS bundle
- 输出目录：`dist/client/`

**阶段 2：服务端构建**

- Vite 以 SSR 模式编译 `entry-server.jsx`
- 产出一个可在 Node.js 中运行的 `entry-server.js`
- 这个文件导出 `render(url)` 函数和 `routes` 路由列表
- 输出目录：`dist/server/`

**阶段 3：预渲染**

`scripts/prerender.mjs` 执行以下流程：

```
对于每个路由（/, /about, /blog, /contact）：
  1. 调用 render(url)
     → React 的 renderToString() 将组件树渲染为 HTML 字符串
     → react-helmet-async 收集该页面的 title/meta/link 标签
  2. 读取 dist/client/index.html 模板
  3. 将 <!--head-tags--> 替换为该页面的 meta 标签
  4. 将 <!--app-html--> 替换为渲染出的 HTML 内容
  5. 写入到对应目录：
     / → dist/client/index.html
     /about → dist/client/about/index.html
     /blog → dist/client/blog/index.html
     /contact → dist/client/contact/index.html
```

### 1.3 Hydration（水合）

生成的静态 HTML 被浏览器加载后，客户端 JS 并不重新渲染，而是通过 React 18 的 `hydrateRoot()` 将事件监听器"附着"到已有的 DOM 上，恢复交互能力。

`main.jsx` 中的判断逻辑：

```js
if (container.innerHTML.trim()) {
  hydrateRoot(container, <App />)   // SSG 页面：水合
} else {
  createRoot(container).render(<App />) // 开发模式：正常渲染
}
```

---

## 二、SEO 分析：内容是通过 JS 嵌入的吗？

### 2.1 关键结论：不是。内容在构建时已写入静态 HTML。

这是一个常见的误解。虽然我们用 React（一个 JS 框架）编写了页面，但 SSG 的核心就是**在构建时把 React 组件渲染成纯 HTML 字符串**，直接写进 `.html` 文件。

以首页为例，构建后的 `dist/client/index.html` 源码（搜索引擎看到的内容）：

```html
<head>
  <!-- ✅ meta 标签直接存在于 HTML 源码中，不依赖 JS -->
  <title data-rh="true">首页 - React Vite SSG 多页网站</title>
  <meta name="description" content="基于 React 18 和 Vite SSG 构建的..." />
  <meta name="keywords" content="React, Vite, SSG, ..." />
  <meta property="og:title" content="React Vite SSG 多页网站" />
  <link rel="canonical" href="https://example.com/" />
</head>
<body>
  <div id="root">
    <!-- ✅ 页面内容直接存在于 HTML 中，不依赖 JS 执行 -->
    <div class="layout">
      <header>...</header>
      <main>
        <section class="hero">
          <h1>React 18 + Vite SSG 多页网站</h1>
          <p>高性能静态站点生成，每页独立 SEO...</p>
        </section>
        ...
      </main>
    </div>
  </div>
</body>
```

### 2.2 对比：如果不用 SSG（纯 CSR），搜索引擎看到什么

```html
<div id="root"></div>         <!-- 空的！ -->
<script src="/bundle.js"></script> <!-- 全靠 JS 渲染 -->
```

纯 CSR 的页面，爬虫看到的是一个空 div。虽然 Googlebot 可以执行 JS，但：
- 不是所有搜索引擎都支持（百度爬虫对 JS 支持很差）
- JS 渲染有超时限制
- 首屏加载慢影响 Core Web Vitals 评分

### 2.3 SSG 方案的 SEO 优势

| 维度 | SSG（本项目） | 纯 CSR |
|------|-------------|--------|
| HTML 源码中有内容 | ✅ 有 | ❌ 空 |
| meta 标签在源码中 | ✅ 有 | ❌ 依赖 JS |
| 百度爬虫可抓取 | ✅ 可以 | ❌ 不行 |
| Google 可抓取 | ✅ 可以 | ⚠️ 可以但有延迟 |
| 社交分享预览 | ✅ OG 标签生效 | ❌ 通常不生效 |
| 首屏加载速度 | ✅ 极快（纯 HTML） | ❌ 等待 JS 下载+执行 |

### 2.4 每个页面的独立 SEO 验证

| 页面 | title | description | canonical |
|------|-------|-------------|-----------|
| `/` | 首页 - React Vite SSG 多页网站 | 基于 React 18 和 Vite SSG... | https://example.com/ |
| `/about` | 关于我们 - React Vite SSG 多页网站 | 了解我们的团队和使命... | https://example.com/about |
| `/blog` | 技术博客 - React Vite SSG 多页网站 | 分享前端开发、SSG... | https://example.com/blog |
| `/contact` | 联系我们 - React Vite SSG 多页网站 | 有任何问题或合作意向... | https://example.com/contact |

每个页面生成独立的 HTML 文件，meta 标签各不相同，完全满足搜索引擎的差异化索引需求。

---

## 三、代码降级实现原理

### 3.1 什么是代码降级

现代浏览器支持 ES2020+ 语法（箭头函数、可选链、Promise.allSettled 等），但旧版浏览器不支持。代码降级就是：

1. **语法转换**：将新语法转为旧语法（如箭头函数 → function）
2. **API Polyfill**：注入缺失的 API 实现（如 Promise、Array.from）

### 3.2 `@vitejs/plugin-legacy` 的工作机制

该插件在**客户端构建阶段**执行以下操作：

```
源代码 (ES2020+)
    │
    ▼
┌──────────────────────────────────────────┐
│         Vite 正常构建                      │
│  产出现代 bundle: index-xxxxx.js          │
│  (保留 ES Module, 箭头函数, 可选链等)       │
└──────────────────────────────────────────┘
    │
    ▼
┌──────────────────────────────────────────┐
│    @vitejs/plugin-legacy 介入              │
│                                           │
│  1. 用 @babel/preset-env 将代码转译为 ES5  │
│  2. 根据 targets 配置决定转译程度           │
│  3. 自动检测需要的 polyfill 并打包          │
│  4. 用 SystemJS 包裹（替代不支持的 import） │
│  5. 产出降级 bundle:                       │
│     - polyfills-legacy-xxxxx.js           │
│     - index-legacy-xxxxx.js               │
└──────────────────────────────────────────┘
```

### 3.3 HTML 中的双轨加载策略

构建后的 HTML 包含两套脚本，浏览器**自动选择**加载哪一套：

```html
<!-- 现代浏览器加载这个（支持 ES Module 的浏览器） -->
<script type="module" src="/assets/index-xxxxx.js"></script>

<!-- 浏览器能力检测 -->
<script type="module">
  import.meta.url;
  import("_").catch(()=>1);
  (async function*(){})().next();
  if(location.protocol!="file:"){
    window.__vite_is_modern_browser = true
  }
</script>

<!-- 旧浏览器加载这些（不识别 type="module" 的浏览器） -->
<script nomodule src="/assets/polyfills-legacy-xxxxx.js"></script>
<script nomodule src="/assets/index-legacy-xxxxx.js"></script>
```

**工作原理：**

- 现代浏览器：识别 `type="module"`，加载现代 bundle；忽略 `nomodule` 标记的脚本
- 旧浏览器：不识别 `type="module"`（自动忽略）；加载 `nomodule` 标记的降级 bundle

这意味着：
- 现代浏览器用户不会下载降级代码（不浪费带宽）
- 旧浏览器用户获得完整的降级支持
- 零运行时判断开销，完全由浏览器原生机制分流

### 3.4 本项目的降级配置

```js
// vite.config.js
legacy({
  targets: ['> 0.2%', 'last 3 versions', 'Firefox ESR', 'not dead'],
  additionalLegacyPolyfills: ['regenerator-runtime/runtime'],
  renderLegacyChunks: true,
})
```

- `> 0.2%`：覆盖全球使用率超过 0.2% 的浏览器
- `last 3 versions`：每个浏览器的最近 3 个版本
- `Firefox ESR`：Firefox 长期支持版
- `not dead`：排除已停止维护的浏览器
- `regenerator-runtime`：async/await 降级所需的运行时

### 3.5 构建产物体积对比

| 文件 | 用途 | 体积 |
|------|------|------|
| `index-xxxxx.js` | 现代 ES Module 包 | ~188 KB |
| `index-legacy-xxxxx.js` | 降级 ES5 + SystemJS 包 | ~191 KB |
| `polyfills-legacy-xxxxx.js` | Polyfill 集合 | ~55 KB |

---

## 四、浏览器兼容性覆盖范围

### 4.1 targets 覆盖的浏览器

`> 0.2%, last 3 versions, Firefox ESR, not dead` 约覆盖全球 **96%+** 的浏览器：

| 浏览器 | 最低支持版本（约） | 备注 |
|--------|------------------|------|
| Chrome | 80+ | 含 Android Chrome |
| Firefox | 78+ (ESR) / 最近3版 | 含 Android Firefox |
| Safari | 13+ | 含 iOS Safari |
| Edge | 80+ | Chromium 内核版本 |
| Samsung Internet | 13+ | |
| Opera | 67+ | |
| UC Browser | 最新版 | |
| QQ Browser | 最新版 | |

### 4.2 不支持的浏览器

| 浏览器 | 原因 |
|--------|------|
| IE 11 | 已于 2022 年停止支持，标记为 dead |
| IE 10 及以下 | 同上 |
| Opera Mini | 不支持 JS 执行 |

### 4.3 如果需要支持 IE 11

IE 11 需要额外处理，成本很高：

```js
// 将 targets 改为包含 IE 11
legacy({
  targets: ['> 0.2%', 'last 3 versions', 'Firefox ESR', 'not dead', 'ie 11'],
})
```

但还需要：
- CSS 不能使用 CSS 变量（`var(--xxx)`）、Grid 布局等
- 不能使用 `<template>`、`Proxy` 等无法 polyfill 的 API
- 产物体积会显著增大
- React 18 本身已放弃 IE 11 支持

**建议：** 除非有明确的 IE 11 用户群体，否则不建议支持。

### 4.4 CSS 兼容性注意事项

代码降级只处理 JS，CSS 需要额外注意：

| CSS 特性 | 使用情况 | 兼容性 |
|----------|---------|--------|
| CSS 变量 | ✅ 使用 | Chrome 49+, Firefox 31+, Safari 9.1+, Edge 15+ |
| Flexbox | ✅ 使用 | 广泛支持 |
| Grid | ✅ 使用（features-grid） | Chrome 57+, Firefox 52+, Safari 10.1+ |
| `backdrop-filter` | ✅ 使用（导航栏） | Chrome 76+, Safari 9+; **Firefox 103+** |
| `gap` (Flexbox) | ✅ 使用 | Chrome 84+, Firefox 63+, Safari 14.1+ |

本项目 CSS 已做的兼容处理：
- `backdrop-filter` 添加了 `-webkit-backdrop-filter` 前缀
- 使用 `grid-template-columns: repeat(auto-fit, minmax(...))` 确保自动回退
- 所有布局使用 Flexbox 作为主要方案，Grid 仅用于网格展示

### 4.5 进一步提升 CSS 兼容性

如需更广泛的 CSS 兼容，可集成 PostCSS：

```bash
npm install postcss autoprefixer postcss-preset-env -D
```

```js
// postcss.config.js
export default {
  plugins: {
    'postcss-preset-env': {
      stage: 2,
      features: {
        'custom-properties': { preserve: false }, // 编译 CSS 变量为固定值
      },
      browsers: '> 0.2%, last 3 versions, Firefox ESR, not dead',
    },
    autoprefixer: {},
  },
}
```

---

## 五、总结

| 关注点 | 本项目方案 | 效果 |
|--------|-----------|------|
| SSG | 构建时 renderToString + 写入 HTML | 每页独立静态文件，不需要 Node 服务器 |
| SEO | react-helmet-async 构建时提取 meta | meta 标签直接在 HTML 源码中，搜索引擎可索引 |
| 页面内容 | 构建时预渲染到 HTML | 禁用 JS 也能看到完整内容 |
| JS 降级 | @vitejs/plugin-legacy + Babel | 自动双轨加载，覆盖 96%+ 浏览器 |
| CSS 兼容 | 手动前缀 + 可选 PostCSS | 主流浏览器均兼容 |
| 交互恢复 | React 18 hydrateRoot | 静态 HTML 加载后自动恢复交互 |
