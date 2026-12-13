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

## 视觉：国风（罗小黑取向）

颜色、字体、图标、光标四层都已改好，没有引入任何主题包。

| 变量 | 亮色 | 暗色 | 用途 |
| --- | --- | --- | --- |
| `--paper` | `#f5f0e4` | `#0f1412` | 宣纸底 |
| `--ink` | `#15120f` | `#eae6da` | 墨字 |
| `--accent` | `#3e7c69` | `#79c3a4` | 青碧，链接与强调 |
| `--seal` | `#b5643c` | `#c9774c` | 赭石，只给朱印 |

**字体**：展示级标题（首页大标题、文章 h1）用宋体栈 `Noto Serif SC → Songti SC → STSong → SimSun`；
正文保持黑体——中文长文用宋体会明显拖慢阅读速度，这条是有意为之，不是漏改。

**图标**：导航 logo、favicon、404 猫、列表 hover 爪印、文末朱印「黑」。

**光标**：默认是墨色猫爪，可点元素是青碧猫爪，正文段落恢复为文本光标（避免选字时看不清插入点）。
SVG 内联在 CSS 里，双主题各一份，带白色描边所以深浅底都看得见。
不想要就在 `main.css` 里把 `body` 的 `cursor: var(--cursor-paw);` 删掉，一条即可全站回退。

## 首页手绘图

现在用的是内置的线描猫占位图（纯 SVG，跟随深浅色）。换成你的手绘图只要两步：

1. 把图放到 `static/images/hero.png`（建议 PNG 透明底，宽 900–1200px，控制在 200KB 以内）
2. 打开 `content/_index.md`，取消这两行注释：

```yaml
  image: "/images/hero.png"
  imageAlt: "手绘的黑猫坐在纸页上"
```

版式会自动切成「左文右图」，手机上变成「上文下图」且图居中，最大宽 400px。
如果不想要任何插图，在 `content/_index.md` 里加 `sketch: false` 即可回到单栏。

## 代码与样式落点

- `assets/css/main.css` —— 全部样式，顶部 CSS 变量控制配色、字体、光标
- `assets/css/chroma-*.css` —— 代码高亮，由 `hugo gen chromastyles` 生成，暗色那份已加 `html[data-theme="dark"]` 前缀
- `assets/js/main.js` —— 主题切换、代码复制、目录高亮，无第三方依赖
- `layouts/` —— 全部模板，没有外部主题，所以不存在上游改版导致构建失败的问题
