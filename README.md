# 奢石选品助手

微信小程序，高端奢石选品展示与收藏管理。

## 功能

- **奢石浏览**：按分类（顶级奢石、黑色贵族、高级灰）筛选，支持名称/英文名/产地/风格关键词搜索
- **收藏管理**：收藏/取消收藏，持久化至本地存储，跨页面同步状态
- **案例查看**：点击商品卡片查看实景应用案例图集
- **滚动交互**：上滑自动折叠 Banner 优化浏览空间，回顶恢复

## 技术栈

| 分类 | 技术 |
|------|------|
| 语言 | TypeScript |
| 样式 | Less |
| 渲染 | Skyline 渲染引擎 |
| 组件 | glass-easel |
| 导航 | 自定义 TabBar |
| 存储 | `wx.setStorageSync` / `wx.getStorageSync` |

## 目录结构

```
xcx/
├── miniprogram/
│   ├── pages/
│   │   ├── index/          # 选品首页（商品列表/搜索/分类筛选）
│   │   └── favorites/      # 收藏页（已收藏商品管理）
│   ├── custom-tab-bar/     # 自定义底部导航栏
│   ├── components/         # 公共组件
│   ├── utils/
│   │   └── products.ts     # 商品数据、收藏状态管理
│   ├── images/             # 静态图片资源
│   ├── app.ts
│   ├── app.json
│   └── app.less
├── package.json
├── tsconfig.json
└── project.config.json
```

## 本地开发

1. 安装依赖
   ```bash
   npm install
   ```
2. 打开微信开发者工具，导入项目根目录
3. 填入 AppID 或在 `project.config.json` 中修改

## 构建配置

- 基础库最低版本：`2.32.3`
- Skyline 渲染：已启用，SDK 版本范围 `3.0.0` ~ `15.255.255`
- 编译插件：`typescript` + `less`
- 按需加载：`lazyCodeLoading: "requiredComponents"`
