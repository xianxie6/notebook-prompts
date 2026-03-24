# 提示词查询网站

一个简洁、现代的 AI 提示词卡片展示网站，支持搜索和分类筛选，一键复制提示词。

## 功能特性

- 卡片式展示提示词
- 关键词搜索
- 分类筛选（写作、编程、翻译、分析、创意、其他）
- 一键复制到剪贴板
- 响应式设计，支持移动端

## 快速开始

### 方式一：直接打开
直接用浏览器打开 `index.html` 即可。

### 方式二：本地服务器
```bash
# 使用 Python
python3 -m http.server 8080

# 或使用 npx
npx serve .
```

然后访问 http://localhost:8080

## 项目结构

```
├── index.html    # 主页面
├── styles.css    # 样式
├── app.js        # 交互逻辑
└── README.md     # 说明文档
```

## 自定义提示词

在 `app.js` 的 `prompts` 数组中添加或修改提示词对象：

```javascript
{
  id: 16,
  title: '提示词标题',
  category: 'writing',  // 分类: writing, coding, translation, analysis, creative, other
  categoryLabel: '写作',
  content: '提示词完整内容...'
}
```
