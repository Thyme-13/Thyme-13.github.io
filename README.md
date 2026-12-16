# Thyme-13.github.io

个人主页 + 博客。写完 Markdown 推到 `main`，GitHub Actions 自动构建，GitHub Pages 发布。

---

## 本地预览

在仓库根目录运行：

```bash
hugo server -D
```

打开 <http://localhost:1313/>，`Ctrl+C` 停止。

- `-D`：显示草稿
- `--port 1314`：换端口
- `--bind 0.0.0.0`：局域网设备访问

需要 Hugo **0.140.0 extended** 及以上版本，且必须与 `.github/workflows/deploy.yml` 中的版本一致，否则线上可能构建失败。Hugo 未加入 PATH 时，用你本机安装的可执行文件路径代替上面的 `hugo`。

---

## 写文章

```bash
hugo new content/blog/binary-security/pwn/ret2dlresolve/index.md
```

图片放文章同目录，正文用相对路径引用，移动栏目时路径不用改。

| 字段 | 用途 |
| --- | --- |
| `title` | 标题 |
| `date` | 日期 |
| `description` | 列表与分享摘要 |
| `categories` | 分类 |
| `tags` | 标签 |
| `series` | 连载名 |
| `draft` | `true` 为草稿，不上站 |

一次提交只改一篇，commit message 用 `post: 标题`。

---

## 目录结构

```
blog/
├── content/                  内容（Markdown）
│   ├── _index.md             首页配置
│   ├── blog/                 博客
│   ├── dev/                  开发
│   ├── journal/              日志
│   ├── about/                关于我
│   └── archives.md           归档
├── layouts/                  页面模板（自建，无外部主题）
├── assets/                   样式与脚本
├── static/                   图片、字体、光标、favicon
├── .github/workflows/        Pages 部署流程
└── hugo.toml                 站点配置
```

一级栏目为博客 / 开发 / 日志 / 关于我。新增一级栏目：建目录 + 一个 `_index.md`，用 `weight` 控制顺序，导航与首页入口自动更新。归档只收录 `blog` 与 `dev`。

---

## 首页配置

`content/_index.md` 的 `hero` 字段：

| 字段 | 用途 |
| --- | --- |
| `title` | 封面标题 |
| `sub` | 封面副标题 |
| `image` | 背景图路径，图片放 `static/images/` |
| `tone` | 浅色图片设为 `light`，文字用深色 |

---

## 样式与资源

只列改动入口，具体参数在文件内调整。

| 想改什么 | 改哪个文件 |
| --- | --- |
| 配色、字体、光标、圆角 | `assets/css/main.css` 顶部变量 |
| 代码高亮 | `assets/css/chroma-*.css`（`hugo gen chromastyles` 生成） |
| 主题切换、代码复制、目录高亮、光斑 | `assets/js/main.js` |
| 页面结构 | `layouts/` |
| 站点标题、URL、GitHub、评论 | `hugo.toml` |

主题自建，不引入外部主题或 npm 依赖。

---

## 评论

用 giscus，配置写在 `hugo.toml` 的 `[params.giscus]`：

1. 仓库开启 Discussions，安装 giscus app
2. 到 <https://giscus.app> 获取 `repoID` 与 `categoryID`
3. 填入 `[params.giscus]`

---

## 发布

```bash
git add -A
git commit -m "post: 标题"
git push origin main
```

推送后 Actions 自动构建发布，约 1 分钟。上线前确认：

1. 仓库名为 `Thyme-13.github.io`，与 `baseURL` 一致
2. Settings → Pages → Source 选 **GitHub Actions**
3. 仓库为 Public

站点地址：<https://thyme-13.github.io/>
