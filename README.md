# 居然选材

> 奢石典范 · 居之泰然

高端石材/奢石选品展示微信小程序，展示意大利、巴西等地进口天然大理石与奢石产品。

---

## 技术栈

| 技术 | 版本/说明 |
|------|-----------|
| TypeScript | 严格模式 |
| Less | 样式预处理 |
| Glass-Easel | 新一代组件框架 |
| Skyline | 高性能渲染引擎 |
| 基础库 | 2.32.3 |

---

## 项目结构

```
xcx/
├── package.json
├── tsconfig.json
├── project.config.json
├── typings/                          # 微信 API 类型定义
└── miniprogram/                      # 小程序源码
    ├── app.json                      # 全局配置
    ├── app.ts                        # 入口逻辑 + 全局错误捕获
    ├── app.less                      # 全局样式
    ├── images/                       # 图片资源
    ├── models/
    │   └── product.ts                # Product 数据模型
    ├── data/
    │   └── products.ts               # Mock 数据 + 筛选逻辑
    ├── services/                     # 预留：API 请求层
    ├── config/                       # 预留：环境配置
    ├── utils/
    │   └── util.ts                   # 工具函数
    ├── components/
    │   └── navigation-bar/           # 自定义导航栏
    └── pages/
        ├── index/                    # 首页（选品展览）
        └── logs/                     # 启动日志
```

---

## 功能

- **搜索**：按名称、英文名、产地、风格标签模糊搜索（300ms 防抖）
- **分类筛选**：全部 / 白色系 / 彩色系 / 深色系
- **商品卡片**：产品图、稀缺度、风格标签、适用空间、参考价
- **收藏**：点击收藏/取消收藏，本地持久化
- **案例查看**：弹窗浏览产品应用案例图
- **设计系统**：Less 变量统一管理色彩（`@color-gold` 等）

---

## 快速开始

### 环境

- [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
- Node.js（用于 TypeScript/Less 编译）

### 运行

1. 克隆项目

```bash
git clone <repo-url>
```

2. 安装依赖

```bash
npm install
```

3. 打开微信开发者工具，导入项目根目录 `xcx/`

4. 在开发者工具中编译运行

---

## 产品数据

当前内置 7 款奢石产品：

| 名称 | 分类 | 产地 | 参考价 |
|------|------|------|--------|
| 卡拉卡塔金 | 白色系 | 意大利·卡拉拉 | ¥2,800/㎡起 |
| 鱼肚白 | 白色系 | 意大利·阿普安 | ¥3,200/㎡起 |
| 紫罗兰 | 彩色系 | 意大利·托斯卡纳 | ¥4,600/㎡起 |
| 潘多拉 | 彩色系 | 巴西·米纳斯吉拉斯 | ¥3,800/㎡起 |
| 冷翡翠 | 彩色系 | 巴西 | ¥3,500/㎡起 |
| 范思哲黑 | 深色系 | 意大利 | ¥2,600/㎡起 |
| 雪花白 | 白色系 | 意大利·卡拉拉 | ¥2,200/㎡起 |

---

## 架构说明

| 层 | 文件 | 职责 |
|----|------|------|
| 模型层 | `models/product.ts` | `Product` 接口、工厂函数 |
| 数据层 | `data/products.ts` | Mock 数据、`filterProducts` 筛选 |
| 页面层 | `pages/index/` | 组件生命周期、收藏管理、UI 交互 |

收藏使用独立的 `_favoredIds: number[]` 管理，通过 `wx.setStorageSync('favorites')` 持久化，页面恢复时自动加载。

---

## 待办

- [ ] 对接后端 API，替换硬编码数据
- [ ] 补充产品真实案例图
- [ ] 完善用户登录流程（code 换 openId）
- [ ] 图片资源压缩或迁移 CDN
- [x] 收藏状态持久化
- [x] 搜索防抖
- [x] 全局错误捕获
- [x] Less 设计变量提取
