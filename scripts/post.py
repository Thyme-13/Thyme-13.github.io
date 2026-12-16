#!/usr/bin/env python3
"""文章辅助脚本：新建文章 / 批量把草稿设为可发布。

用法：
    python scripts/post.py new <栏目路径>/<文章名> ["标题"]   新建文章，draft: false
    python scripts/post.py publish                          把所有 draft: true 改成 false
    python scripts/post.py                                  同 publish

- 带 new 参数：在 content/ 下建 leaf bundle（目录 + index.md），front matter 用项目字段，draft 直接为 false。
- 不带参数 / publish：扫描 content/ 下所有 .md，仅改 front matter 中的 draft: true，正文与其余字段不动。
"""

from __future__ import annotations

import re
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"

FRONT_MATTER = """---
title: "{title}"
date: {date}
draft: false
description: ""
categories: []
tags: []
series: []
---

## 背景

## 过程

## 结论
"""

DRAFT_RE = re.compile(r"(?m)^([ \t]*draft:[ \t]*)true([ \t]*)$")


def new_post(parts: list[str], title: str | None) -> None:
    if len(parts) < 2:
        raise SystemExit("路径至少两级：<栏目>/<子栏目>/<文章名>，例如 blog/binary-security/pwn/my-first")
    if not title:
        title = parts[-1].replace("-", " ").replace("_", " ").title()
    path = CONTENT.joinpath(*parts, "index.md")
    if path.exists():
        raise SystemExit(f"已存在，未覆盖：{path.relative_to(ROOT)}")
    path.parent.mkdir(parents=True, exist_ok=True)
    body = FRONT_MATTER.format(title=title.replace('"', "'"), date=date.today().isoformat())
    path.write_text(body, encoding="utf-8")
    print(f"已新建：{path.relative_to(ROOT)}  draft: false")


def publish_drafts() -> None:
    changed: list[str] = []
    for path in sorted(CONTENT.rglob("*.md")):
        text = path.read_text(encoding="utf-8")
        if not text.startswith("---"):
            continue
        end = text.find("\n---", 3)
        if end == -1:
            continue
        front, rest = text[:end], text[end:]
        new_front, n = DRAFT_RE.subn(r"\1false\2", front)
        if n == 0:
            continue
        path.write_text(new_front + rest, encoding="utf-8")
        changed.append(str(path.relative_to(ROOT)))
    if changed:
        print(f"已设为可发布（draft: false），共 {len(changed)} 篇：")
        for name in changed:
            print(f"  {name}")
    else:
        print("没有 draft: true 的文章。")


def main() -> None:
    args = sys.argv[1:]
    if not args or args[0] == "publish":
        publish_drafts()
    elif args[0] == "new":
        if len(args) < 2:
            raise SystemExit('用法：python scripts/post.py new <栏目路径>/<文章名> ["标题"]')
        parts = [p for p in args[1].strip("/").split("/") if p]
        new_post(parts, args[2] if len(args) > 2 else None)
    else:
        raise SystemExit(f"未知参数：{args[0]}\n用法见脚本顶部注释。")


if __name__ == "__main__":
    main()
