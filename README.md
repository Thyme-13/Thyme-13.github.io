# Thyme — 个人技术站点

Hugo 静态站点，零 npm、零后端。写 Markdown 推到 `main`，GitHub Actions 自动构建并发布到 GitHub Pages。

线上地址：<https://thyme-13.github.io/>

## 本地预览

```bash
# 仓库根目录
hugo server -D
# 打开 http://localhost:1313
```

没有装 Hugo 的话，本机已经放了一份 portable 版本（Windows）：

```bash
"D:/code/ctf/Agent_learn/.tools/hugo/hugo.exe" server -D
```

建议正式安装一次 Hugo extended 0.140.0，保证本地与线上构建版本一致。

## 目录结构

```
content/
├── binary-security/    技术线一：二进制安全
│   ├── pwn/            栈溢出 / 堆 / ROP / ret2dlresolve
│   ├── reverse/        逆向工程
│   └── ctf-writeup/    赛事题解
├── algorithm/          技术线二：算法（data-structure / dp / graph / math / contest）
├── dev/                技术线三：开发（pwntools / tools / projects）
├── cloud-native/       技术线四：云原生安全（docker / k8s / cloud-security）
├── about/              关于我（roadmap 成长路线 / grad-plan 考研规划）
├── archives.md         归档页
└── _index.md           首页文案（hero 三行在这里改）
```

每个目录下的 `_index.md` 控制该栏目的标题、副标题（`kicker`）、简介（`description`）、排序（`weight`）。
顶层四个技术线额外带 `line: true`，首页的「四条技术线」卡片由它筛选。

## 写一篇新文章

```bash
hugo new binary-security/pwn/ret2dlresolve/index.md
```

会生成带 front matter 的 `index.md`，图片直接放进同一个目录，然后在正文里用相对路径引用：

```markdown
![栈布局](./stack.png)
```

front matter 字段：

| 字段 | 说明 |
| --- | --- |
| `title` | 标题 |
| `date` | 发布日期 |
| `description` | 一句话摘要，同时用于列表和分享卡片 |
| `categories` | 只填 `Pwn` / `Algorithm` / `Dev` / `Cloud native` |
| `tags` | 自由标签，同一概念只用一种写法 |
| `series` | 连载名，如 `How2pwn` |
| `draft` | `true` 时不发布 |

## 发布

```bash
git add .
git commit -m "post: 标题"
git push
```

推上去后 Actions 自动构建，约一分钟生效。

## 上线前要做的三件事

1. **GitHub 仓库名必须叫 `Thyme-13.github.io`**，否则 `baseURL` 与实际地址对不上。
2. 仓库 `Settings → Pages → Source` 选 **GitHub Actions**（不要选 Deploy from a branch）。
3. 评论：仓库 `Settings → General → Features` 勾选 **Discussions**，然后到 <https://giscus.app> 取 `repoID` 与 `categoryID`，填进 `hugo.toml` 的 `[params.giscus]`。填完这次占位框会自动换成评论区。

## 待填的占位

- `hugo.toml` → `[params.giscus]` 的 `repoID` / `categoryID`
- `hugo.toml` → `params.email`
- `content/about/_index.md` → 学校/专业、邮箱
- `content/_index.md` → 想换首页那句话就改这里

## 示例内容

标题以「示例 ·」开头的四篇文章只是用来预览排版的，确认样式后可以整目录删除：

```
content/binary-security/pwn/example-ret2text/
content/algorithm/dp/example-dp/
content/dev/pwntools/example-script/
content/cloud-native/docker/example-escape/
```

## 视觉与配置

- `assets/css/main.css` —— 全部样式，靠文件顶部的 CSS 变量控制配色（亮/暗各一套）
- `assets/css/chroma-*.css` —— 代码高亮，由 `hugo gen chromastyles` 生成，暗色那份已加 `html[data-theme="dark"]` 前缀
- `assets/js/main.js` —— 主题切换、代码复制、目录高亮，无第三方依赖
- `layouts/` —— 全部模板，没有外部主题，所以不存在上游改版导致构建失败的问题
