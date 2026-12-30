---
title: "Python基础 · 文件操作"
date: 2026-12-30
weight: 5
description: "open 模式与编码、with 上下文管理、文本/二进制读写、路径处理与 JSON/CSV 的常规做法。"
tags:
  - "Python"
---

## 一、打开与关闭：open + with

```python
f = open("data.txt", "r", encoding="utf-8")   # 返回文件对象
content = f.read()
f.close()                                     # 必须手动关闭
```

惯用写法是 **with 上下文管理**——离开代码块自动关闭，即使中途抛异常：

```python
with open("data.txt", "r", encoding="utf-8") as f:
    print(f.read())
# 此处文件已自动关闭
```

### 1.1 访问模式

| 模式 | 含义 | 文件不存在 | 原内容 |
| ---- | ---- | ---- | ---- |
| `r`（默认） | 只读 | 抛 `FileNotFoundError` | 保留 |
| `w` | 只写 | 创建 | **清空** |
| `a` | 追加 | 创建 | 保留，只写末尾 |
| `x` | 独占创建 | 创建 | 已存在则抛 `FileExistsError` |
| `r+` / `w+` / `a+` | 读写 | 同对应单模式 | 同对应单模式 |

- 加 `b` 为二进制模式（`rb`/`wb`）：读写 **bytes**，不做任何转换；不加则为文本模式：读写 **str**，按 encoding 编解码并统一换行符。
- 读 UTF-8 文件务必显式写 `encoding="utf-8"`——不写时依赖系统默认编码，换台机器可能解码失败或出乱码。

---

## 二、文本文件读写

### 2.1 读：三种粒度

```python
with open("notes.txt", encoding="utf-8") as f:
    text = f.read()        # 一次性读入全部剩余内容 → 一个大字符串

with open("notes.txt", encoding="utf-8") as f:
    line = f.readline()    # 读一行（含行尾 \n），读完返回 ""

with open("notes.txt", encoding="utf-8") as f:
    lines = f.readlines()  # 全部行 → 列表，每行末尾保留 \n

with open("notes.txt", encoding="utf-8") as f:
    for line in f:         # ★ 逐行迭代：处理大文件的标准姿势，内存友好
        process(line.strip())
```

`strip()` 去掉行尾换行符是逐行处理的固定搭配。

### 2.2 写

```python
with open("out.txt", "w", encoding="utf-8") as f:
    f.write("第一行\n")            # write 不会自动加换行！
    f.writelines([f"{n}\n" for n in range(3)])   # 写字符串序列（同样要自带 \n）

with open("out.txt", "a", encoding="utf-8") as f:
    print("追加也用 print", file=f)   # print 的 file= 参数直接写文件，自动换行
```

### 2.3 完整示例：按行统计

```python
counts = {}
with open("access.log", encoding="utf-8") as f:
    for line in f:
        ip = line.split()[0]           # 每行第一个字段
        counts[ip] = counts.get(ip, 0) + 1

top = sorted(counts.items(), key=lambda kv: kv[1], reverse=True)[:3]
```

---

## 三、二进制文件

读写 bytes，用于图片、音频或任何非文本数据；编解码交给程序自己：

```python
with open("pic.png", "rb") as src, open("copy.png", "wb") as dst:
    while chunk := src.read(1024 * 1024):   # 每次 1MB，海象表达式控制循环
        dst.write(chunk)
# 分块复制：大文件不会撑爆内存
```

文本与二进制的选择：给人看/跨语言交换 → 文本；程序保存自身数据、非文本资源 → 二进制。

---

## 四、结构化文本：JSON 与 CSV

### 4.1 json 模块

```python
import json

data = {"name": "小林", "scores": [90, 85]}
s = json.dumps(data, ensure_ascii=False)   # 对象 → JSON 字符串
obj = json.loads('{"count": 2}')           # JSON 字符串 → dict
obj["count"]                               # 2

with open("data.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)   # 直接写文件
with open("data.json", encoding="utf-8") as f:
    data = json.load(f)                                # 直接读文件
```

对应关系：dict↔对象、list↔数组、str↔字符串、int/float↔数字、True/False/None↔true/false/null。`ensure_ascii=False` 让中文原样输出。

### 4.2 csv 模块

```python
import csv

with open("scores.csv", newline="", encoding="utf-8") as f:
    for row in csv.reader(f):          # 每行是字符串列表
        print(row[0], row[1])

with open("out.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["姓名", "分数"])        # 自动处理逗号/引号转义
    w.writerows([["小林", 90], ["小周", 85]])
```

读写一律带 `newline=""`，避免 Windows 下出现空行。

---

## 五、路径与常见文件操作

```python
from pathlib import Path

p = Path("data") / "notes.txt"    # 用 / 拼路径，跨平台安全
p.exists()                        # 是否存在
p.is_file() / p.is_dir()
p.name / p.stem / p.suffix        # 'notes.txt' / 'notes' / '.txt'
p.parent                          # 上级目录
p.read_text(encoding="utf-8")     # 一行读完文本（小文件方便）
p.write_text("hi", encoding="utf-8")

import os
os.remove("a.txt")                # 删除文件
os.rename("a.txt", "b.txt")       # 重命名
list(Path("dir").glob("*.py"))    # 按模式列文件
```

现代代码优先用 `pathlib.Path` 处理路径，字符串拼接路径（`"dir\\file"`）易踩分隔符坑。
