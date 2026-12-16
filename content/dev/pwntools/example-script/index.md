---
title: "示例 · 把一次利用写成可复跑的脚本"
date: 2026-12-05
description: "示例文章：pwntools 模板的分层写法，让 exploit 能本地跑、也能打远程。"
categories: ["Dev"]
tags: ["pwntools", "Python"]
---

> 示例文章，用于预览代码块与目录的排版，可以直接删掉。

## 为什么要模板

手工打通一次就写散的脚本，过一周连自己都要重读一遍。把「取地址 / 造 payload / 收发」三层拆开，换题目时只改中间一层。

## 分层结构

```python
from pwn import *

context(os="linux", arch="amd64", log_level="debug")

BIN = "./chall"

def start():
    if args.REMOTE:
        return remote("127.0.0.1", 1337)
    return process(BIN)

def build(elf):
    offset = 40
    return flat({offset: elf.symbols["win"]})

def main():
    elf = ELF(BIN)
    io = start()
    io.sendlineafter(b"> ", build(elf))
    io.interactive()

if __name__ == "__main__":
    main()
```

## 几个习惯

- `args.REMOTE` 切换本地与远程，不用改代码
- `flat({offset: value})` 比手数 `b"A"*40` 更不容易错
- 地址一律从 `elf.symbols` / `elf.got` 取，不写死

## 结论

脚本可复跑，才有继续迭代的可能。这一步做扎实，后面换成更复杂的利用链时省下的时间远超当下的开销。
