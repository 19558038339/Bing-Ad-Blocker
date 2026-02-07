# Bing国内版广告屏蔽器 - 油猴脚本

![版本](https://img.shields.io/badge/版本-1.0.0-blue)
![许可证](https://img.shields.io/badge/许可证-MIT-green)
![油猴脚本](https://img.shields.io/badge/油猴脚本-支持-brightgreen)

## 📖 项目简介

这是一个用于屏蔽Bing国内版搜索页面广告的油猴脚本（Tampermonkey/Greasemonkey）。它能够自动识别并移除Bing搜索结果中的各种广告内容，提供更干净、更专注的搜索体验。

## ✨ 主要功能

- ✅ **移除赞助商搜索结果** - 自动过滤带有"广告"、"推广"标签的搜索结果
- ✅ **清理页面底部广告** - 移除页面底部的广告区域
- ✅ **屏蔽侧边栏广告** - 清理右侧边栏的广告内容
- ✅ **动态广告拦截** - 实时监控并处理页面动态加载的广告
- ✅ **智能识别系统** - 通过多重规则识别广告元素
- ✅ **轻量级设计** - 不拖慢页面加载速度
- ✅ **自动更新** - 适配页面结构变化

## 🚀 安装方法

### 前提条件
- 浏览器已安装油猴插件（Tampermonkey）
  - [Chrome版 Tampermonkey](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
  - [Firefox版 Tampermonkey](https://addons.mozilla.org/firefox/addon/tampermonkey/)
  - [Edge版 Tampermonkey](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)

### 安装步骤
1. 点击油猴插件图标
2. 选择"创建新脚本"
3. 删除编辑器中的默认代码
4. 将本脚本代码完整复制粘贴到编辑器中
5. 按 `Ctrl + S` (Windows/Linux) 或 `Cmd + S` (Mac) 保存
6. 脚本会自动启用并生效

## 🛠️ 技术原理

本脚本使用多种技术识别和移除广告：

### 1. 多重选择器匹配
```javascript
const adSelectors = [
    'li.b_ad',                      // 传统广告容器
    '[data-feedbk-ads*="ad"]',     // 广告反馈属性
    '[class*="ad"]',               // 类名包含ad的元素
    '.b_adTop',                    // 顶部广告
    '[data-ptn="Ads"]',            // 广告数据属性
    // ... 更多选择器
];
```

### 2. DOM变化监听
使用MutationObserver监控页面动态加载的内容：
```javascript
const observer = new MutationObserver((mutations) => {
    // 检测到新内容时重新执行广告移除
});
```

### 3. 智能广告识别
通过多维度判断元素是否为广告：
- 文本内容分析（包含"广告"、"推广"等关键词）
- CSS类名/ID匹配
- 数据属性检测
- 结构特征识别


## ⚙️ 配置说明

脚本顶部包含以下配置信息：
```javascript
// ==UserScript==
// @name         Bing国内版广告屏蔽器
// @namespace    https://github.com/yourname
// @version      1.0.0
// @description  屏蔽Bing国内版搜索页面的广告内容
// @author       Zhoidr
// @match        https://cn.bing.com/*
// @match        https://www.bing.com/*
// @grant        none
// @license      MIT
// @run-at       document-end
// ==/UserScript==
```

### 重要参数说明：
- `@match`: 指定脚本生效的网站（支持Bing国内版和国际版）
- `@run-at`: 脚本执行时机（文档加载完成后）
- `@grant`: 权限设置（none表示不需要特殊权限）

## 🔧 自定义设置

### 启用手动刷新按钮
如果需要手动刷新广告屏蔽功能，可以取消注释脚本末尾的代码：
```javascript
// 取消注释以下代码以启用手动刷新按钮
// addRefreshButton();
```

### 添加自定义选择器
如果发现新的广告类型，可以在相应函数中添加新的选择器：
```javascript
function removeSponsoredResults() {
    const adSelectors = [
        // ... 现有选择器
        '.new-ad-class', // 添加新的广告选择器
        '[data-new-ad-attr]', // 添加新的属性选择器
    ];
    // ... 其余代码
}
```

## 🐛 常见问题

### Q1: 脚本安装后不生效？
- 检查油猴插件是否已启用
- 确认脚本已开启（油猴管理面板中开关为绿色）
- 刷新Bing页面重新加载脚本

### Q2: 某些广告没有被屏蔽？
- Bing可能更新了页面结构
- 在控制台查看脚本输出信息
- 根据控制台提示更新选择器

### Q3: 影响搜索速度吗？
- 脚本采用轻量级设计，对性能影响极小
- 广告移除操作在页面加载后异步执行

### Q4: 是否支持其他搜索引擎？
- 当前版本仅针对Bing国内版优化
- 可通过修改`@match`规则适配其他网站

## 📊 性能影响

| 项目 | 影响程度 | 说明 |
|------|----------|------|
| 页面加载 | ⚡ 几乎无影响 | 脚本在页面加载后执行 |
| 内存占用 | 📦 极小 | 仅存储少量选择器和状态 |
| CPU使用率 | 💨 低 | 仅在进行DOM操作时短暂占用 |
| 网络请求 | 🌐 无影响 | 不发送额外网络请求 |

## 🔄 更新维护

### 自动适配机制
脚本内置了以下自适应机制：
- 动态DOM监听
- 滚动事件触发检测
- 多种备用选择器

### 手动更新方法
1. 打开油猴插件管理面板
2. 找到"Bing国内版广告屏蔽器"
3. 点击"编辑"按钮
4. 更新选择器或逻辑
5. 保存并刷新页面

## 📝 更新日志

### v1.0.0 (2023-10-01)
- 🎉 初始版本发布
- ✨ 实现基本广告屏蔽功能
- 🔧 添加动态内容处理
- 🎨 优化用户界面样式
- 📱 响应式设计支持

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## ⚠️ 免责声明

本脚本仅供学习和研究使用：
- 不保证100%屏蔽所有广告
- 不承担因使用本脚本导致的任何问题
- 请尊重网站的服务条款
- 建议支持无广告的付费服务

## 🌐 相关资源

- [油猴脚本开发文档](https://www.tampermonkey.net/documentation.php)
- [Bing搜索API文档](https://www.microsoft.com/en-us/bing/apis)
- [GitHub仓库](https://github.com/yourname/bing-ad-blocker)

## 📧 联系作者

如有问题或建议，请通过以下方式联系：
- GitHub Issues: [提交问题](https://github.com/yourname/bing-ad-blocker/issues)
- Email: zhangshiyang@zhoidr.dpdns.org

---

**温馨提示**：请合理使用脚本，支持正版和无广告服务，尊重内容创作者的劳动成果。
