# Thyme

Hugo 静态站点，零 npm、零后端。写 Markdown 推到 `main`，GitHub Actions 自动构建并发布到 GitHub Pages。

线上地址：<https://thyme-13.github.io/>

## 本地预览

```bash
hugo server -D
```

没装 Hugo 的话，用本机这份 portable 版本：

```bash
"D:/code/ctf/Agent_learn/.tools/hugo/hugo.exe" server -D
```

## 结构

```
content/
├── blog/               博客
│   ├── binary-security/    pwn / reverse / ctf-writeup
│   ├── algorithm/          data-structure / dp / graph / contest
│   ├── dev/                pwntools / tools / projects
│   └── cloud-native/       docker / k8s / cloud-security
├── portfolio/          作品集
├── gallery/            相册
├── about/              关于我
├── archives.md         归档
└── _index.md           首页
```

一级页面就四个：博客、作品集、相册、关于我。导航和首页入口都从这里读 `site.Sections`，顺序由 `_index.md` 的 `weight` 决定。

## 首页

封面式单屏：左上标识、右上一排按钮、中间一句问候、底部四个入口。

改文案只动 `content/_index.md`：

```yaml
hero:
  hello: "欢迎来访。"
  helloEn: "Welcome to Thyme"
```

换背景图：图放 `static/images/hero.jpg`，然后取消 `image` 那行注释。没有图时用内置线描猫，自动跟随深浅色。

建议 1600×900 以上、压到 300KB 以内，暗部多一些的字最好读。

## 写文章

```bash
hugo new blog/binary-security/pwn/ret2dlresolve/index.md
```

图片放同一个目录，正文用相对路径引用。front matter：

| 字段 | 说明 |
| --- | --- |
| `title` | 标题 |
| `date` | 日期 |
| `description` | 一句话摘要，用于列表和分享卡片 |
| `categories` | `Pwn` / `Algorithm` / `Dev` / `Cloud native` |
| `tags` | 自由标签 |
| `series` | 连载名 |
| `draft` | `true` 不发布 |

## 发布

```bash
git add . && git commit -m "post: 标题" && git push
```

## 上线前

1. 仓库名必须是 `Thyme-13.github.io`，否则 `baseURL` 对不上。
2. `Settings → Pages → Source` 选 **GitHub Actions**。
3. 评论：仓库开 **Discussions**，到 <https://giscus.app> 取 `repoID` / `categoryID`，填进 `hugo.toml` 的 `[params.giscus]`。

## 待填

- `hugo.toml` → giscus 的 `repoID` / `categoryID`、`params.email`
- `content/about/_index.md` → 学校/专业、邮箱

## 示例文章

标题以「示例 ·」开头的四篇只用于预览排版，可整目录删除：

```
content/blog/binary-security/pwn/example-ret2text/
content/blog/algorithm/dp/example-dp/
content/blog/dev/pwntools/example-script/
content/blog/cloud-native/docker/example-escape/
```

## 视觉

| 变量 | 亮色 | 暗色 |
| --- | --- | --- |
| `--paper` | `#f5f0e4` | `#0f1412` |
| `--ink` | `#15120f` | `#eae6da` |
| `--accent` | `#3e7c69` | `#79c3a4` |
| `--seal` | `#b5643c` | `#c9774c` |

展示级标题用宋体栈 `Noto Serif SC → Songti SC → STSong → SimSun`，正文保持黑体。

图标：猫耳 logo、favicon、404 的猫、列表 hover 爪印、文末朱印。
光标：默认墨色猫爪，可点元素青碧猫爪，正文段落为文本光标。不想要就删掉 `body` 的 `cursor: var(--cursor-paw)`。

## 样式落点

- `assets/css/main.css` —— 全部样式，顶部变量控制配色、字体、光标
- `assets/css/chroma-*.css` —— 代码高亮，`hugo gen chromastyles` 生成
- `assets/js/main.js` —— 主题切换、代码复制、目录高亮
- `layouts/` —— 全部模板，无外部主题
